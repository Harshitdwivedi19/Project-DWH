import fs from "fs";
import path from "path";

export interface LeadInquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  details: string;
  status: "New" | "Contacted" | "Proposal Sent" | "Converted Founding Partner" | "Archived";
  notes?: string;
  createdAt: string;
  ip?: string;
}

export interface FoundingSpot {
  id: string;
  name: string;
  status: "Available" | "Reserved" | "Claimed";
  perks: string;
  claimedBy?: string | null;
  updatedAt: string;
}

const INQUIRIES_FILE = path.join(process.cwd(), "data", "inquiries.json");
const SPOTS_FILE = path.join(process.cwd(), "data", "founding-spots.json");

// Ensure data directory exists
function ensureDataDir() {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Get all lead inquiries
 */
export function getInquiries(): LeadInquiry[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(INQUIRIES_FILE)) {
      return [];
    }
    const data = fs.readFileSync(INQUIRIES_FILE, "utf8");
    return JSON.parse(data) as LeadInquiry[];
  } catch (error) {
    console.error("[Inquiry Store Error]: Failed to read inquiries:", error);
    return [];
  }
}

/**
 * Save new lead inquiry
 */
export function saveInquiry(data: Omit<LeadInquiry, "id" | "status" | "createdAt">): LeadInquiry {
  ensureDataDir();
  const inquiries = getInquiries();

  const newInquiry: LeadInquiry = {
    id: `inq-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    ...data,
    status: "New",
    createdAt: new Date().toISOString(),
  };

  inquiries.unshift(newInquiry);

  try {
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2), "utf8");
  } catch (error) {
    console.error("[Inquiry Store Error]: Failed to save inquiry:", error);
  }

  return newInquiry;
}

/**
 * Update lead inquiry status
 */
export function updateInquiryStatus(
  id: string,
  status: LeadInquiry["status"],
  notes?: string
): LeadInquiry | null {
  ensureDataDir();
  const inquiries = getInquiries();
  const index = inquiries.findIndex((inq) => inq.id === id);

  if (index === -1) return null;

  inquiries[index].status = status;
  if (notes !== undefined) {
    inquiries[index].notes = notes;
  }

  try {
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2), "utf8");
  } catch (error) {
    console.error("[Inquiry Store Error]: Failed to update inquiry:", error);
  }

  return inquiries[index];
}

/**
 * Get all founding launch spots
 */
export function getFoundingSpots(): FoundingSpot[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(SPOTS_FILE)) {
      return [
        { id: "spot-01", name: "Spot 01", status: "Available", perks: "35% Discount + 6 Months Free Maintenance", updatedAt: new Date().toISOString() },
        { id: "spot-02", name: "Spot 02", status: "Available", perks: "35% Discount + 6 Months Free Maintenance", updatedAt: new Date().toISOString() },
        { id: "spot-03", name: "Spot 03", status: "Available", perks: "35% Discount + 6 Months Free Maintenance", updatedAt: new Date().toISOString() },
      ];
    }
    const data = fs.readFileSync(SPOTS_FILE, "utf8");
    return JSON.parse(data) as FoundingSpot[];
  } catch (error) {
    console.error("[Spot Store Error]: Failed to read spots:", error);
    return [];
  }
}

/**
 * Update founding launch spot status
 */
export function updateFoundingSpot(
  id: string,
  status: FoundingSpot["status"],
  claimedBy?: string | null
): FoundingSpot | null {
  ensureDataDir();
  const spots = getFoundingSpots();
  const index = spots.findIndex((s) => s.id === id);

  if (index === -1) return null;

  spots[index].status = status;
  spots[index].claimedBy = claimedBy !== undefined ? claimedBy : spots[index].claimedBy;
  spots[index].updatedAt = new Date().toISOString();

  try {
    fs.writeFileSync(SPOTS_FILE, JSON.stringify(spots, null, 2), "utf8");
  } catch (error) {
    console.error("[Spot Store Error]: Failed to update spot:", error);
  }

  return spots[index];
}
