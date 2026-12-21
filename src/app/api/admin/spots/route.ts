import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { getFoundingSpots, updateFoundingSpot } from "@/lib/inquiry-store";

// GET: Retrieve founding spots status
export async function GET() {
  const spots = getFoundingSpots();
  return NextResponse.json({ success: true, spots });
}

// PATCH: Toggle or update founding spot status (Protected by Admin Auth)
export async function PATCH(request: Request) {
  const isAuthenticated = await verifyAdminRequest(request);

  if (!isAuthenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const { id, status, claimedBy } = await request.json();

    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: "Spot ID and target status are required." },
        { status: 400 }
      );
    }

    if (typeof id !== "string" || !["Available", "Reserved", "Claimed"].includes(status) || (claimedBy !== undefined && claimedBy !== null && (typeof claimedBy !== "string" || claimedBy.length > 200))) {\n      return NextResponse.json({ success: false, message: "Invalid founding spot update." }, { status: 400 });\n    }\n\n    const updated = updateFoundingSpot(id, status, claimedBy);

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Founding spot record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, spot: updated });
  } catch (error) {
    console.error("[Admin Spots PATCH Error]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update founding spot status." },
      { status: 500 }
    );
  }
}
