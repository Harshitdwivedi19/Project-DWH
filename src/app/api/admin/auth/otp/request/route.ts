import { NextResponse } from "next/server";
import { requestTelegramOTP } from "@/lib/employee-store";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    // Rate limit: Max 1 request per 60 seconds per IP to throttle Telegram message dispatch
    const rateCheck = checkRateLimit(`telegram_otp_${clientIp}`, 3, 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many OTP requests. Please wait ${rateCheck.resetSeconds} seconds before requesting a new code.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { identifier } = body;

    if (!identifier || typeof identifier !== "string" || identifier.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: "Enterprise Email or Telegram Identifier is required." },
        { status: 400 }
      );
    }

    const result = await requestTelegramOTP(identifier.trim());

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: result.message,
      otpCode: result.otpCode, // Returned for testing / verification banner display
      expiresAt: result.expiresAt,
    });
  } catch (error) {
    console.error("[Telegram OTP Request Error]:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred while generating Telegram OTP." },
      { status: 500 }
    );
  }
}
