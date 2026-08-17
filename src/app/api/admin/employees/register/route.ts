import { NextResponse } from "next/server";
import { registerEmployee } from "@/lib/employee-store";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    // Rate Limit: Max 5 registration attempts per minute per IP
    const rateCheck = checkRateLimit(`emp_reg_${clientIp}`, 5, 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many registration requests. Please try again in ${rateCheck.resetSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, password, department } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Full Name is required (minimum 2 characters)." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { success: false, message: "Valid Enterprise Email is required." },
        { status: 400 }
      );
    }

    if (!password || typeof password !== "string" || password.length < 6) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 6 characters in length." },
        { status: 400 }
      );
    }

    if (!department || typeof department !== "string") {
      return NextResponse.json(
        { success: false, message: "Department or Role designation is required." },
        { status: 400 }
      );
    }

    const result = registerEmployee({
      name: name.trim(),
      email: email.trim(),
      password,
      department: department.trim(),
    });

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.message }, { status: 400 });
    }

    return NextResponse.json(
      {
        success: true,
        message: result.message,
        employee: result.employee,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Employee Registration Error]:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred during account registration." },
      { status: 500 }
    );
  }
}
