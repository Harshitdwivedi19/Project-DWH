import { NextResponse } from "next/server";
import { verifyExecutiveRequest } from "@/lib/admin-auth";
import {
  changeEmployeePassword,
  resetEmployeePasswordByAdmin,
} from "@/lib/employee-store";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    // Rate Limit: Max 5 password change requests per minute per IP
    const rateCheck = checkRateLimit(`pwd_change_${clientIp}`, 5, 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many requests. Please wait ${rateCheck.resetSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { email, oldPassword, newPassword, targetEmployeeId } = body;

    if (!newPassword || typeof newPassword !== "string" || newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: "New password must be at least 6 characters." },
        { status: 400 }
      );
    }

    // Admin reset employee password directly (Requires active admin session)
    if (targetEmployeeId && typeof targetEmployeeId === "string") {
      const isAuth = await verifyExecutiveRequest(request);
      if (!isAuth) {
        return NextResponse.json(
          { success: false, message: "Unauthorized executive session." },
          { status: 401 }
        );
      }

      const resetResult = resetEmployeePasswordByAdmin(targetEmployeeId, newPassword);
      return NextResponse.json(
        { success: resetResult.success, message: resetResult.message },
        { status: resetResult.success ? 200 : 400 }
      );
    }

    // Employee or Admin changing own password with oldPassword
    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, message: "Enterprise Email is required to change password." },
        { status: 400 }
      );
    }

    if (!oldPassword || typeof oldPassword !== "string") {
      return NextResponse.json(
        { success: false, message: "Current password is required." },
        { status: 400 }
      );
    }

    const changeResult = changeEmployeePassword(email.trim(), oldPassword, newPassword);
    return NextResponse.json(
      { success: changeResult.success, message: changeResult.message },
      { status: changeResult.success ? 200 : 400 }
    );
  } catch (error) {
    console.error("[Change Password Error]:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred while processing password change." },
      { status: 500 }
    );
  }
}
