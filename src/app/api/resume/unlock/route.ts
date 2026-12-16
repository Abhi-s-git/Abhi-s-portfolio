import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  verifyResumePassword,
  createResumeToken,
  RESUME_COOKIE_NAME,
  SESSION_DURATION,
} from "../../../../lib/resume_auth";

// Rate limiting for local development
const MAX_ATTEMPTS = 5;

const LOCKOUT_DURATION = 15 * 60 * 1000;

let attempts = 0;
let resetAt = 0;

export async function POST(request: NextRequest) {
  try {
    const now = Date.now();

    // Reset attempts after the lockout period
    if (now >= resetAt) {
      attempts = 0;
      resetAt = now + LOCKOUT_DURATION;
    }

    // Check rate limit
    if (attempts >= MAX_ATTEMPTS) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many attempts. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(
              Math.max(
                1,
                Math.ceil((resetAt - now) / 1000)
              )
            ),
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // Read request body
    const body = await request
      .json()
      .catch(() => null);

    const password = body?.password;

    // Validate password input
    if (
      typeof password !== "string" ||
      password.length === 0 ||
      password.length > 256
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid password input.",
        },
        {
          status: 400,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    attempts++;

    // Verify password
    const valid = await verifyResumePassword(password);

    if (!valid) {
      return NextResponse.json(
        {
          success: false,
          message: "Incorrect password.",
        },
        {
          status: 401,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // Generate temporary access token
    const token = createResumeToken();

    const response = NextResponse.json(
      {
        success: true,
        message: "Resume access granted.",
        expiresIn: SESSION_DURATION,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

    // Store authentication token in a secure cookie
    response.cookies.set(
      RESUME_COOKIE_NAME,
      token,
      {
        httpOnly: true,

        secure:
          process.env.NODE_ENV === "production",

        sameSite: "strict",

        maxAge: SESSION_DURATION,

        path: "/api/resume",
      }
    );

    return response;

  } catch (error) {
    console.error(
      "Resume authentication failed:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process request.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}