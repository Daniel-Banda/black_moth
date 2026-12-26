import { NextResponse } from "next/server";
import { google } from "googleapis";
import { Resend } from "resend";
import { z } from "zod";
import { randomUUID, createHash } from "node:crypto";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// ==========================================
// BLACKMOTH — CONTACT VALIDATION
// ==========================================

const contactSchema = z.object({
  name: z.string().trim().min(2).max(150),

  email: z.string().trim().email().max(254),

  phone: z.string().trim().max(40).optional().default(""),

  project: z.string().trim().min(10).max(5000),

  website: z.string().max(200).optional().default(""),

  turnstileToken: z.string().min(1).max(2048),
});

// ==========================================
// ENVIRONMENT VARIABLES
// ==========================================

function getEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing environment variable: ${name}`
    );
  }

  return value;
}

// ==========================================
// UPSTASH REDIS — RATE LIMITING
// ==========================================

let rateLimiter: Ratelimit | undefined;

function getRateLimiter(): Ratelimit {
  if (!rateLimiter) {
    const redis = new Redis({
      url: getEnv("UPSTASH_REDIS_REST_URL"),
      token: getEnv("UPSTASH_REDIS_REST_TOKEN"),
    });

    rateLimiter = new Ratelimit({
      redis,

      limiter: Ratelimit.slidingWindow(
        5,
        "15 m"
      ),

      analytics: false,

      timeout: 5000,

      prefix:
        process.env.NODE_ENV === "production"
          ? "blackmoth:contact:production"
          : "blackmoth:contact:development",
    });
  }

  return rateLimiter;
}

function getClientIdentifier(
  request: Request
): string {
  // Use Vercel's platform-controlled IP header.
  const ip =
    process.env.VERCEL === "1"
      ? request.headers
          .get("x-vercel-forwarded-for")
          ?.split(",")[0]
          ?.trim() || "unknown"
      : "local-development";

  // Avoid storing the raw IP address in Redis.
  return createHash("sha256")
    .update(ip)
    .digest("hex");
}

// ==========================================
// CLOUDFLARE TURNSTILE
// ==========================================

interface TurnstileResponse {
  success: boolean;
  hostname?: string;
  action?: string;
  challenge_ts?: string;
  "error-codes"?: string[];
}

async function verifyTurnstile(
  token: string
): Promise<boolean> {
  const secretKey = getEnv(
    "TURNSTILE_SECRET_KEY"
  );

  const testSecret =
    "1x0000000000000000000000000000000AA";

  // Never allow test credentials in production.
  if (
    process.env.NODE_ENV === "production" &&
    secretKey === testSecret
  ) {
    console.error(
      "BLACKMOTH: Test Turnstile key used in production."
    );

    return false;
  }

  const verificationData = new URLSearchParams();

  verificationData.append("secret", secretKey);
  verificationData.append("response", token);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },

      body: verificationData.toString(),

      cache: "no-store",

      signal: AbortSignal.timeout(10000),
    }
  );

  if (!response.ok) {
    throw new Error(
      "Cloudflare verification service unavailable."
    );
  }

  const result: TurnstileResponse =
    await response.json();

  if (!result.success) {
    console.warn(
      "BLACKMOTH: Turnstile rejected request",
      result["error-codes"] || []
    );

    return false;
  }

  // Production security checks.
  if (process.env.NODE_ENV === "production") {
    const allowedHostnames = [
      "blackmoth.com.mx",
      "www.blackmoth.com.mx",
    ];

    if (
      !result.hostname ||
      !allowedHostnames.includes(result.hostname)
    ) {
      console.warn(
        "BLACKMOTH: Invalid Turnstile hostname",
        result.hostname
      );

      return false;
    }

    if (result.action !== "contact") {
      console.warn(
        "BLACKMOTH: Invalid Turnstile action"
      );

      return false;
    }
  }

  return true;
}

// ==========================================
// CONTACT API
// ==========================================

export async function POST(request: Request) {
  let body: unknown;

  // ----------------------------------------
  // 1. Parse and validate request
  // ----------------------------------------

  try {
    const raw = await request.text();

    if (raw.length > 30000) {
      return NextResponse.json(
        {
          code: "requestTooLarge",
          message: "Request is too large.",
        },
        {
          status: 413,
        }
      );
    }

    body = JSON.parse(raw);

  } catch {
    return NextResponse.json(
      {
        code: "invalidRequest",
        message: "Invalid request.",
      },
      {
        status: 400,
      }
    );
  }

  const validation =
    contactSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        code: "invalidData",
        message:
          "Please check your information and try again.",
      },
      {
        status: 400,
      }
    );
  }

  const {
    name,
    email,
    phone,
    project,
    website,
    turnstileToken,
  } = validation.data;

  // ----------------------------------------
  // 2. Honeypot protection
  // ----------------------------------------

  if (website) {
    return NextResponse.json({
      success: true,
    });
  }

  // ----------------------------------------
  // 3. Rate limiting
  // ----------------------------------------

  try {
    const identifier =
      getClientIdentifier(request);

    const result =
      await getRateLimiter().limit(identifier);

    // Upstash can allow requests when its timeout
    // is reached. Treat that as unavailable instead.
    if (result.reason === "timeout") {
      throw new Error(
        "Rate limiting service timed out."
      );
    }

    if (!result.success) {
      const retryAfter = Math.max(
        1,
        Math.ceil(
          (result.reset - Date.now()) / 1000
        )
      );

      console.warn(
        "BLACKMOTH: Rate limit exceeded"
      );

      return NextResponse.json(
        {
          code: "rateLimited",
          message:
            "Too many requests. Please wait a few minutes before trying again.",
        },
        {
          status: 429,

          headers: {
            "Retry-After": String(retryAfter),

            "X-RateLimit-Limit":
              String(result.limit),

            "X-RateLimit-Remaining": "0",

            "X-RateLimit-Reset":
              String(
                Math.ceil(result.reset / 1000)
              ),

            "Cache-Control": "no-store",
          },
        }
      );
    }

    console.log(
      "BLACKMOTH: Rate limit passed",
      {
        remaining: result.remaining,
      }
    );

  } catch (error) {
    console.error(
      "BLACKMOTH: Rate limiting error",
      error instanceof Error
        ? error.message
        : "Unknown error"
    );

    return NextResponse.json(
      {
        code: "serviceUnavailable",
        message:
          "Our contact form is temporarily unavailable. Please try again or contact us directly by email.",
      },
      {
        status: 503,
      }
    );
  }

  // ----------------------------------------
  // 4. Verify Cloudflare Turnstile
  // ----------------------------------------

  try {
    const isHuman = await verifyTurnstile(
      turnstileToken
    );

    if (!isHuman) {
      return NextResponse.json(
        {
          code: "verificationFailed",
          message:
            "Security verification failed. Please try again.",
        },
        {
          status: 403,
        }
      );
    }

  } catch (error) {
    console.error(
      "BLACKMOTH: Turnstile verification error",
      error instanceof Error
        ? error.message
        : "Unknown error"
    );

    return NextResponse.json(
      {
        code: "verificationUnavailable",
        message:
          "Security verification is temporarily unavailable. Please try again.",
      },
      {
        status: 503,
      }
    );
  }

  // ----------------------------------------
  // 5. Generate inquiry information
  // ----------------------------------------

  const id = randomUUID();
  const date = new Date().toISOString();

  try {
    const resend = new Resend(
      getEnv("RESEND_API_KEY")
    );

    const fromEmail = getEnv(
      "CONTACT_FROM_EMAIL"
    );

    const toEmail = getEnv(
      "CONTACT_TO_EMAIL"
    );

    const spreadsheetId = getEnv(
      "GOOGLE_SHEET_ID"
    );

    // --------------------------------------
    // 6. Google Sheets authentication
    // --------------------------------------

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: getEnv(
          "GOOGLE_SERVICE_ACCOUNT_EMAIL"
        ),

        private_key: getEnv(
          "GOOGLE_PRIVATE_KEY"
        ).replace(/\\n/g, "\n"),
      },

      scopes: [
        "https://www.googleapis.com/auth/spreadsheets",
      ],
    });

    const sheets = google.sheets({
      version: "v4",
      auth,
    });

    // --------------------------------------
    // 7. Save inquiry in Google Sheets
    // --------------------------------------

    const saved =
      await sheets.spreadsheets.values.append({
        spreadsheetId,

        range: "Inquiries!A:J",

        valueInputOption: "RAW",

        insertDataOption: "INSERT_ROWS",

        requestBody: {
          values: [
            [
              id,
              date,
              name,
              email,
              phone,
              project,
              "New",
              "Website",
              "Pending",
              "BLACK MOTH",
            ],
          ],
        },
      });

    console.log(
      "BLACKMOTH: Inquiry saved",
      id
    );

    const updatedRange =
      saved.data.updates?.updatedRange || "";

    const rowNumber =
      updatedRange.match(/![A-Z]+(\d+)/)?.[1];

    // --------------------------------------
    // 8. Send email with Resend
    // --------------------------------------

    let emailStatus = "Pending";

    try {
      const result = await resend.emails.send({
        from: fromEmail,

        to: [toEmail],

        replyTo: email,

        subject:
          "[BLACK MOTH] Nueva solicitud",

        text: `
NEW PROJECT INQUIRY
BLACKMOTH

--------------------------------

Name / Company:
${name}

Email:
${email}

Phone:
${phone || "Not provided"}

Project:
${project}

--------------------------------

Inquiry ID: ${id}
Received: ${date}

Source: BLACKMOTH Website
        `.trim(),
      });

      if (result.error) {
        throw new Error(
          result.error.message
        );
      }

      emailStatus = "Sent";

      console.log(
        "BLACKMOTH: Email accepted",
        id
      );

    } catch (emailError) {
      emailStatus = "Failed";

      console.error(
        "BLACKMOTH: Email failed",
        id,
        emailError instanceof Error
          ? emailError.message
          : "Unknown error"
      );
    }

    // --------------------------------------
    // 9. Update email status in Google Sheets
    // --------------------------------------

    if (rowNumber) {
      try {
        await sheets.spreadsheets.values.update({
          spreadsheetId,

          range: `Inquiries!I${rowNumber}`,

          valueInputOption: "RAW",

          requestBody: {
            values: [[emailStatus]],
          },
        });

      } catch {
        console.error(
          "BLACKMOTH: Email status update failed",
          id
        );
      }
    }

    // --------------------------------------
    // 10. Successful inquiry
    // --------------------------------------

    return NextResponse.json(
      {
        success: true,
      },
      {
        status: 200,
      }
    );

  } catch (error) {
    console.error(
      "BLACKMOTH Contact API:",
      error instanceof Error
        ? error.message
        : "Unknown error"
    );

    return NextResponse.json(
      {
        code: "submission",
        message:
          "We couldn't send your inquiry. Please try again or contact us directly by email.",
      },
      {
        status: 500,
      }
    );
  }
}
