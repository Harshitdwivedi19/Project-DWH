import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { getInquiries, updateInquiryStatus } from "@/lib/inquiry-store";

// GET: Retrieve list of lead inquiries (Protected by Admin Auth)
export async function GET(request: Request) {
  const isAuthenticated = await verifyAdminRequest(request);

  if (!isAuthenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  const inquiries = getInquiries();
  return NextResponse.json({ success: true, inquiries });
}

// PATCH: Update lead inquiry status or notes (Protected by Admin Auth)
export async function PATCH(request: Request) {
  const isAuthenticated = await verifyAdminRequest(request);

  if (!isAuthenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const { id, status, notes } = await request.json();

    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: "Inquiry ID and target status are required." },
        { status: 400 }
      );
    }

    if (typeof id !== "string" || !["New", "Contacted", "Proposal Sent", "Converted Founding Partner", "Archived"].includes(status) || (notes !== undefined && (typeof notes !== "string" || notes.length > 5000))) {\n      return NextResponse.json({ success: false, message: "Invalid inquiry update." }, { status: 400 });\n    }\n\n    const updated = updateInquiryStatus(id, status, notes);

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Inquiry record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, inquiry: updated });
  } catch (error) {
    console.error("[Admin Inquiries PATCH Error]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update inquiry status." },
      { status: 500 }
    );
  }
}
