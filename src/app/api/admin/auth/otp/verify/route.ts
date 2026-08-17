import { NextResponse } from "next/server";
import { verifyTelegramOTPAndReset } from "@/lib/employee-store";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    // Rate limit: Max 5 verification attempts per minute per IP
    const rateCheck = checkRateLimit(`otp_verify_${clientIp}`, 5, 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many verification attempts. Please wait ${rateCheck.resetSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { identifier, otp, newPassword } = body;

    if (!identifier || typeof identifier !== "string") {
      return NextResponse.json(
        { success: false, message: "Account identifier is required." },
        { status: 400 }
      );
    }

    if (!otp || typeof otp !== "string" || otp.trim().length !== 6) {
      return NextResponse.json(
        { success: false, message: "Valid 6-digit OTP code is required." },
        { status: 400 }
      );
    }

    if (!newPassword || typeof newPassword !== "string" || newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: "New password must be at least 6 characters in length." },
        { status: 400 }
      );
    }

    const result = verifyTelegramOTPAndReset(identifier.trim(), otp.trim(), newPassword);

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: result.message });
  } catch (error) {
    console.error("[Telegram OTP Verify Error]:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred during OTP verification." },
      { status: 500 }
    );
  }
}
