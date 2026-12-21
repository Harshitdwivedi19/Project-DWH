import { NextResponse } from "next/server";
import {
  createSessionToken,
  ADMIN_COOKIE_NAME,
  verifyAdminRequest,
} from "@/lib/admin-auth";
import { verifyEmployeeCredentials } from "@/lib/employee-store";
import { checkRateLimit } from "@/lib/rate-limit";

// GET: Check current admin or employee session authentication status
export async function GET(request: Request) {
  const isAuthenticated = await verifyAdminRequest(request);
  return NextResponse.json({ authenticated: isAuthenticated });
}

// POST: Admin & Employee Login Handler
export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous-admin";

    // Rate Limit: Max 5 login attempts per minute per IP
    const rateCheck = checkRateLimit(`login_${clientIp}`, 5, 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many login attempts. Please wait ${rateCheck.resetSeconds} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    if (!process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET.length < 32) {\n      return NextResponse.json({ success: false, message: "Authentication is not configured." }, { status: 503 });\n    }\n\n    const body = await request.json();
    const { email, password } = body;

    if (!password || typeof password !== "string") {
      return NextResponse.json(
        { success: false, message: "Credential password is required." },
        { status: 400 }
      );
    }

    let sessionToken: string | null = null;
    let userRole = "Executive Admin";
    let userName = "Master Admin";

    // Case 1: Employee Email Sign In
    if (email && typeof email === "string" && email.trim().length > 0) {
      const empResult = verifyEmployeeCredentials(email, password);

      if (!empResult.success) {
        return NextResponse.json(
          { success: false, message: empResult.message },
          { status: empResult.statusCode || 401 }
        );
      }

      sessionToken = await createSessionToken(empResult.employee!.email);
      userRole = empResult.employee!.role;
      userName = empResult.employee!.name;
    } else {
      // Case 2: Master Admin Password Sign In
      if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {\n        return NextResponse.json({ success: false, message: "Invalid master admin password credential." }, { status: 401 });\n      }\n      sessionToken = await createSessionToken(process.env.ADMIN_PASSWORD);
      if (!sessionToken) {
        return NextResponse.json(
          { success: false, message: "Invalid master admin password credential." },
          { status: 401 }
        );
      }
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "Authentication successful.",
        user: { name: userName, role: userRole },
      },
      { status: 200 }
    );

    // Set Secure HttpOnly Cookie
    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: sessionToken!,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 Days
    });

    return response;
  } catch (error) {
    console.error("[Auth Route Error]:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred during authentication." },
      { status: 500 }
    );
  }
}

// DELETE: Admin / Employee Logout Handler
export async function DELETE() {
  const response = NextResponse.json(
    { success: true, message: "Session logged out successfully." },
    { status: 200 }
  );

  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
