import {
  NextRequest,
  NextResponse,
} from "next/server";

import { readFile } from "node:fs/promises";

import path from "node:path";

import {
  RESUME_COOKIE_NAME,
  verifyResumeToken,
} from "../../../../lib/resume_auth";

export async function GET(request: NextRequest) {
  try {
    // Retrieve authentication cookie
    const token = request.cookies.get(
      RESUME_COOKIE_NAME
    )?.value;

    // Verify authentication and session expiration
    if (
      !token ||
      !verifyResumeToken(token)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized resume access.",
        },
        {
          status: 401,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // Locate resume in private storage
    const resumePath = path.join(
      process.cwd(),
      "private",
      "resume.pdf"
    );

    // Read resume only after successful authentication
    const resume = await readFile(resumePath);

    // Return protected PDF
    return new NextResponse(
      new Uint8Array(resume),
      {
        status: 200,

        headers: {
          "Content-Type": "application/pdf",

          "Content-Disposition":
            'inline; filename="Abhi_S_Resume.pdf"',

          "Content-Length":
            String(resume.length),

          "Cache-Control":
            "private, no-store, max-age=0",

          "X-Content-Type-Options":
            "nosniff",

          "X-Robots-Tag":
            "noindex, nofollow, noarchive",
        },
      }
    );

  } catch (error) {
    console.error(
      "Resume retrieval failed:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Resume is unavailable.",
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