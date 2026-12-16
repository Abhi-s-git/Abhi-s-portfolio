import {
  createHmac,
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";

import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);

export const RESUME_COOKIE_NAME =
  "resume_access";

export const SESSION_DURATION =
  10 * 60; // 10 minutes

function getSessionSecret(): string {
  const secret = process.env.RESUME_SESSION_SECRET;

  if (!secret || !/^[a-f0-9]{64}$/i.test(secret)) {
    throw new Error(
      "Resume session secret is missing or invalid."
    );
  }

  return secret;
}

// Verify the submitted password against the stored hash.

export async function verifyResumePassword(
  password: string
): Promise<boolean> {
  const salt = process.env.RESUME_PASSWORD_SALT;

  const storedHash =
    process.env.RESUME_PASSWORD_HASH;

  if (
    !salt ||
    !storedHash ||
    !/^[a-f0-9]{128}$/i.test(storedHash)
  ) {
    throw new Error(
      "Resume authentication is not configured."
    );
  }

  if (
    typeof password !== "string" ||
    password.length === 0 ||
    password.length > 256
  ) {
    return false;
  }

  const derivedKey = (await scryptAsync(
    password,
    salt,
    64
  )) as Buffer;

  const expectedKey = Buffer.from(
    storedHash,
    "hex"
  );

  return timingSafeEqual(
    derivedKey,
    expectedKey
  );
}

// Generate a signed temporary access token.

export function createResumeToken(): string {
  const secret = getSessionSecret();

  const expiresAt =
    Date.now() + SESSION_DURATION * 1000;

  const nonce = randomBytes(16).toString("hex");

  const payload = `${expiresAt}.${nonce}`;

  const signature = createHmac(
    "sha256",
    secret
  )
    .update(payload)
    .digest("hex");

  return `${payload}.${signature}`;
}

// Validate the access token.

export function verifyResumeToken(
  token: string
): boolean {
  if (!token || token.length > 256) {
    return false;
  }

  const parts = token.split(".");

  if (parts.length !== 3) {
    return false;
  }

  const [expiresAt, nonce, signature] = parts;

  if (
    !/^\d+$/.test(expiresAt) ||
    !/^[a-f0-9]{32}$/i.test(nonce) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return false;
  }

  const expiration = Number(expiresAt);

  if (
    !Number.isSafeInteger(expiration) ||
    expiration <= Date.now()
  ) {
    return false;
  }

  const secret = getSessionSecret();

  const expectedSignature = createHmac(
    "sha256",
    secret
  )
    .update(`${expiresAt}.${nonce}`)
    .digest("hex");

  return timingSafeEqual(
    Buffer.from(signature, "hex"),
    Buffer.from(expectedSignature, "hex")
  );
}