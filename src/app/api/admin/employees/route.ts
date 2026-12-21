import { NextResponse } from "next/server";
import { verifyExecutiveRequest } from "@/lib/admin-auth";
import {
  getEmployees,
  updateEmployeeStatus,
  deleteEmployee,
  EmployeeAccount,
} from "@/lib/employee-store";

// GET: Retrieve sanitized employee roster for executive admin
export async function GET(request: Request) {
  const isAuth = await verifyExecutiveRequest(request);
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Unauthorized executive session." }, { status: 401 });
  }

  const employees = getEmployees();
  return NextResponse.json({ success: true, employees });
}

// PATCH: Executive Admin action to Permit, Deny, Suspend, or modify employee role
export async function PATCH(request: Request) {
  const isAuth = await verifyExecutiveRequest(request);
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Unauthorized executive session." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, status, role } = body;

    if (!id || typeof id !== "string") {
      return NextResponse.json({ success: false, message: "Employee ID is required." }, { status: 400 });
    }

    if ((status !== undefined && !["Pending", "Approved", "Rejected", "Suspended"].includes(status)) ||\n        (role !== undefined && !["Employee", "Admin"].includes(role)) ||\n        (status === undefined && role === undefined)) {\n      return NextResponse.json({ success: false, message: "Invalid employee update." }, { status: 400 });\n    }\n\n    const updated = updateEmployeeStatus(id, {
      status: status as EmployeeAccount["status"],
      role: role as EmployeeAccount["role"],
    });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Employee record not found." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: `Employee account status updated to ${updated.status}.`,
      employee: updated,
    });
  } catch (error) {
    console.error("[Employee Patch Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to update employee record." }, { status: 500 });
  }
}

// DELETE: Remove employee record
export async function DELETE(request: Request) {
  const isAuth = await verifyExecutiveRequest(request);
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Unauthorized executive session." }, { status: 401 });
  }

  try {
    const { id } = await request.json();
    if (!id || typeof id !== "string") {
      return NextResponse.json({ success: false, message: "Employee ID is required." }, { status: 400 });
    }

    const deleted = deleteEmployee(id);
    if (!deleted) {
      return NextResponse.json({ success: false, message: "Employee record not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Employee record deleted successfully." });
  } catch (error) {
    console.error("[Employee Delete Error]:", error);
    return NextResponse.json({ success: false, message: "Failed to delete employee record." }, { status: 500 });
  }
}
