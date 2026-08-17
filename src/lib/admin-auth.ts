import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "dwh_admin_session";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "dwh-admin-2026";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "dwh-super-secret-key-2026";

/**
 * Generate SHA-256 HMAC style session token for master admin or approved employee
 */
export async function createSessionToken(identity: string): Promise<string | null> {
  if (!identity) return null;

  const encoder = new TextEncoder();
  const data = encoder.encode(`${identity}:${SESSION_SECRET}:admin_session`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const tokenHash = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

  // Payload format: base64(identity).tokenHash
  const encodedIdentity = Buffer.from(identity).toString("base64url");
  return `${encodedIdentity}.${tokenHash}`;
}

/**
 * Verify session token against expected signature
 */
export async function verifySessionToken(token: string): Promise<boolean> {
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 2) {
    // Backward compatibility check for plain hash master token
    const masterToken = await createMasterSessionToken(ADMIN_PASSWORD);
    return token === masterToken;
  }

  const [encodedIdentity, signature] = parts;
  try {
    const identity = Buffer.from(encodedIdentity, "base64url").toString("utf8");
    if (!identity) return false;

    // Check master password match
    if (identity === ADMIN_PASSWORD) {
      const expectedMaster = await createSessionToken(ADMIN_PASSWORD);
      return token === expectedMaster;
    }

    // Compute expected signature for identity
    const expected = await createSessionToken(identity);
    return token === expected;
  } catch {
    return false;
  }
}

/**
 * Create master admin token helper
 */
async function createMasterSessionToken(password: string): Promise<string | null> {
  if (password !== ADMIN_PASSWORD) return null;
  const encoder = new TextEncoder();
  const data = encoder.encode(`${password}:${SESSION_SECRET}:admin_session`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Check if incoming HTTP request has valid admin or employee session cookie
 */
export async function verifyAdminRequest(request: Request): Promise<boolean> {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(new RegExp(`${ADMIN_COOKIE_NAME}=([^;]+)`));
  const token = match ? match[1] : null;

  if (!token) return false;
  return await verifySessionToken(token);
}

/**
 * Server component helper to check if admin or employee is logged in via next/headers
 */
export async function getAdminServerSession(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return false;
    return await verifySessionToken(token);
  } catch {
    return false;
  }
}

