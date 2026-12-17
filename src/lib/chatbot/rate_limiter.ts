import "server-only";

import {
  createHmac,
  randomUUID,
} from "node:crypto";

import type { NextRequest } from "next/server";

import { CHATBOT_LIMITS } from "./guardrails";

/* ========================================
   CONFIGURATION
======================================== */

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

const LEASE_DURATION_MS = 60_000;

const MAX_TRACKED_VISITORS = 10_000;

/* ========================================
   TYPES
======================================== */

type RateLimitReason =
  | "VISITOR_LIMIT"
  | "VISITOR_BUSY"
  | "GLOBAL_LIMIT"
  | "GLOBAL_BUSY"
  | "UNAVAILABLE";

interface RateLimitLease {
  id: string;
  visitorKey: string;
}

interface VisitorRecord {
  requests: number[];

  activeLease: {
    id: string;
    expiresAt: number;
  } | null;

  lastSeen: number;
}

interface RateLimiterState {
  visitors: Map<string, VisitorRecord>;

  activeRequests: Map<string, number>;

  dailyRequests: number;

  dailyBucket: number;

  lastCleanup: number;
}

export type RateLimitResult =
  | {
      allowed: true;
      lease: RateLimitLease;
    }
  | {
      allowed: false;
      reason: RateLimitReason;
      retryAfter: number;
    };

/* ========================================
   SHARED PROCESS STATE
======================================== */

const globalRateLimiter = globalThis as
  typeof globalThis & {
    portfolioChatRateLimiter?: RateLimiterState;
  };

const state: RateLimiterState =
  globalRateLimiter.portfolioChatRateLimiter ??
  {
    visitors: new Map(),

    activeRequests: new Map(),

    dailyRequests: 0,

    dailyBucket: Math.floor(
      Date.now() / DAY_MS
    ),

    lastCleanup: 0,
  };

globalRateLimiter.portfolioChatRateLimiter =
  state;

/* ========================================
   CONFIGURATION VALIDATION
======================================== */

function readPositiveInteger(
  value: string | undefined,
  fallback: number
): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);

  if (
    !Number.isSafeInteger(parsed) ||
    parsed <= 0
  ) {
    throw new Error(
      "Invalid rate limit configuration."
    );
  }

  return parsed;
}

/* ========================================
   VISITOR IDENTIFICATION
======================================== */

function getVisitorIdentifier(
  request: NextRequest
): string {
  const secret =
    process.env.PORTFOLIO_AI_RATE_LIMIT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "Rate limiter secret unavailable."
    );
  }

  let address: string;

  if (
    process.env.NODE_ENV === "development"
  ) {
    address = "local-development";

  } else if (
    process.env.VERCEL === "1"
  ) {
    const forwarded =
      request.headers.get(
        "x-vercel-forwarded-for"
      );

    if (!forwarded) {
      throw new Error(
        "Trusted visitor address unavailable."
      );
    }

    address = forwarded
      .split(",")[0]
      .trim();

    if (!address) {
      throw new Error(
        "Invalid visitor address."
      );
    }

  } else {
    /*
     * Conservative shared bucket until
     * trusted proxy configuration exists.
     */

    address = "shared-production";
  }

  return createHmac("sha256", secret)
    .update(address)
    .digest("hex");
}

/* ========================================
   AUTOMATIC MEMORY CLEANUP
======================================== */

function cleanupExpiredRecords(
  now: number
): void {
  /* Remove expired global leases */

  for (
    const [id, expiresAt]
    of state.activeRequests
  ) {
    if (expiresAt <= now) {
      state.activeRequests.delete(id);
    }
  }

  /* Avoid scanning every visitor per request */

  if (
    now - state.lastCleanup < MINUTE_MS
  ) {
    return;
  }

  state.lastCleanup = now;

  for (
    const [key, visitor]
    of state.visitors
  ) {
    visitor.requests =
      visitor.requests.filter(
        (timestamp) =>
          now - timestamp < HOUR_MS
      );

    if (
      visitor.activeLease &&
      visitor.activeLease.expiresAt <= now
    ) {
      visitor.activeLease = null;
    }

    const inactive =
      now - visitor.lastSeen >= HOUR_MS;

    if (
      inactive &&
      visitor.requests.length === 0 &&
      !visitor.activeLease
    ) {
      state.visitors.delete(key);
    }
  }
}

/* ========================================
   RESET DAILY COUNTER
======================================== */

function resetDailyCounter(
  now: number
): void {
  const currentBucket =
    Math.floor(now / DAY_MS);

  if (
    currentBucket !== state.dailyBucket
  ) {
    state.dailyBucket = currentBucket;

    state.dailyRequests = 0;
  }
}

/* ========================================
   DENY REQUEST
======================================== */

function deny(
  reason: RateLimitReason,
  retryAfter: number
): RateLimitResult {
  return {
    allowed: false,

    reason,

    retryAfter: Math.max(
      1,
      Math.ceil(retryAfter)
    ),
  };
}

/* ========================================
   ACQUIRE RATE LIMIT PERMISSION
======================================== */

export async function acquireChatRateLimit(
  request: NextRequest
): Promise<RateLimitResult> {
  try {
    const now = Date.now();

    cleanupExpiredRecords(now);

    resetDailyCounter(now);

    const visitorKey =
      getVisitorIdentifier(request);

    const dailyLimit =
      readPositiveInteger(
        process.env.PORTFOLIO_AI_DAILY_LIMIT,
        100
      );

    const globalConcurrency =
      readPositiveInteger(
        process.env
          .PORTFOLIO_AI_GLOBAL_CONCURRENCY,
        5
      );

    /* Check daily request budget */

    if (
      state.dailyRequests >= dailyLimit
    ) {
      const nextDay =
        (state.dailyBucket + 1) * DAY_MS;

      return deny(
        "GLOBAL_LIMIT",

        (nextDay - now) / 1000
      );
    }

    /* Check global concurrency */

    if (
      state.activeRequests.size >=
      globalConcurrency
    ) {
      return deny("GLOBAL_BUSY", 20);
    }

    /* Retrieve visitor */

    let visitor =
      state.visitors.get(visitorKey);

    if (!visitor) {
      if (
        state.visitors.size >=
        MAX_TRACKED_VISITORS
      ) {
        return deny("UNAVAILABLE", 60);
      }

      visitor = {
        requests: [],

        activeLease: null,

        lastSeen: now,
      };

      state.visitors.set(
        visitorKey,
        visitor
      );
    }

    visitor.lastSeen = now;

    /* Remove expired request timestamps */

    visitor.requests =
      visitor.requests.filter(
        (timestamp) =>
          now - timestamp < HOUR_MS
      );

    /* Remove expired visitor lease */

    if (
      visitor.activeLease &&
      visitor.activeLease.expiresAt <= now
    ) {
      visitor.activeLease = null;
    }

    /* Check hourly limit */

    if (
      visitor.requests.length >=
      CHATBOT_LIMITS.MAX_REQUESTS_PER_HOUR
    ) {
      const oldestRequest =
        visitor.requests[0];

      return deny(
        "VISITOR_LIMIT",

        (
          oldestRequest +
          HOUR_MS -
          now
        ) / 1000
      );
    }

    /* Check rolling minute limit */

    const minuteRequests =
      visitor.requests.filter(
        (timestamp) =>
          now - timestamp < MINUTE_MS
      );

    if (
      minuteRequests.length >=
      CHATBOT_LIMITS.MAX_REQUESTS_PER_MINUTE
    ) {
      return deny(
        "VISITOR_LIMIT",

        (
          minuteRequests[0] +
          MINUTE_MS -
          now
        ) / 1000
      );
    }

    /* Prevent simultaneous visitor requests */

    if (visitor.activeLease) {
      return deny("VISITOR_BUSY", 20);
    }

    /* Acquire concurrency lease */

    const leaseId = randomUUID();

    const expiresAt =
      now + LEASE_DURATION_MS;

    visitor.activeLease = {
      id: leaseId,
      expiresAt,
    };

    state.activeRequests.set(
      leaseId,
      expiresAt
    );

    /* Record request usage */

    visitor.requests.push(now);

    state.dailyRequests += 1;

    return {
      allowed: true,

      lease: {
        id: leaseId,
        visitorKey,
      },
    };

  } catch {
    console.warn("[Portfolio AI]", {
      event: "RATE_LIMITER_UNAVAILABLE",
    });

    return deny("UNAVAILABLE", 60);
  }
}

/* ========================================
   RELEASE CONCURRENCY LEASE
======================================== */

export async function releaseChatRateLimit(
  lease: RateLimitLease
): Promise<void> {
  state.activeRequests.delete(
    lease.id
  );

  const visitor =
    state.visitors.get(
      lease.visitorKey
    );

  if (
    visitor?.activeLease?.id === lease.id
  ) {
    visitor.activeLease = null;
  }
}