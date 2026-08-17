import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { sanitizeString, verifySameOrigin, isPayloadSizeValid } from "@/lib/security";
import { saveInquiry } from "@/lib/inquiry-store";

interface ContactRequestBody {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  details?: string;
}

export async function POST(request: Request) {
  try {
    // 1. Enforce Maximum 10KB Payload Boundary
    if (!isPayloadSizeValid(request, 10 * 1024)) {
      return NextResponse.json(
        { success: false, message: "Payload size exceeds 10KB security boundary." },
        { status: 413 }
      );
    }

    // 2. CSRF & Origin Verification
    if (!verifySameOrigin(request)) {
      return NextResponse.json(
        { success: false, message: "Cross-origin request rejected." },
        { status: 403 }
      );
    }

    // 3. IP Rate Limiting (5 requests per minute)
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    const rateCheck = checkRateLimit(`contact_${clientIp}`, 5, 60 * 1000);

    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many contact requests. Please wait ${rateCheck.resetSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": rateCheck.resetSeconds.toString(),
            "X-RateLimit-Limit": rateCheck.limit.toString(),
            "X-RateLimit-Remaining": rateCheck.remaining.toString(),
          },
        }
      );
    }

    const body: ContactRequestBody = await request.json();

    // 4. Input Sanitization against XSS
    const name = sanitizeString(body.name || "");
    const email = sanitizeString(body.email || "");
    const company = sanitizeString(body.company || "");
    const service = sanitizeString(body.service || "Web Architecture");
    const details = sanitizeString(body.details || "");

    // 5. Field Validations
    const errors: Record<string, string> = {};

    if (!name || name.length < 2) {
      errors.name = "Please enter your full name (minimum 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!details || details.length < 10) {
      errors.details = "Please describe your project details (minimum 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Please correct the highlighted fields.",
          errors,
        },
        { status: 400 }
      );
    }

    // 6. Save Inquiry to Store / Database
    const savedRecord = saveInquiry({
      name,
      email,
      company,
      service,
      details,
      ip: clientIp,
    });

    console.log("[Secure Contact Submission Persisted]:", {
      id: savedRecord.id,
      name,
      email,
      service,
      timestamp: savedRecord.createdAt,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Our founding engineering team will respond to your inquiry within 24 hours.",
        receivedData: {
          id: savedRecord.id,
          name,
          email,
          service,
        },
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Limit": rateCheck.limit.toString(),
          "X-RateLimit-Remaining": rateCheck.remaining.toString(),
        },
      }
    );
  } catch (error) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while processing your message. Please try again or email us directly.",
      },
      { status: 500 }
    );
  }
}
