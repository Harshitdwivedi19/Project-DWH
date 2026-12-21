import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getEmployees } from "@/lib/employee-store";

export const ADMIN_COOKIE_NAME = "dwh_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;
const encoder = new TextEncoder();

type SessionRole = "Admin" | "Employee";
type SessionIdentity = { email: string; role: SessionRole };

function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : null;
}

function signature(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export async function createSessionToken(identity: string): Promise<string | null> {
  const secret = getSecret();
  if (!secret || !identity) return null;

  const adminPassword = process.env.ADMIN_PASSWORD;
  let session: SessionIdentity | null = null;
  if (adminPassword && identity === adminPassword) {
    session = { email: "master-admin", role: "Admin" };
  } else {
    const employee = getEmployees().find(
      (account) => account.email.toLowerCase() === identity.toLowerCase()
    );
    if (!employee || employee.status !== "Approved") return null;
    session = { email: employee.email, role: employee.role };
  }

  const payload = Buffer.from(JSON.stringify({
    ...session,
    exp: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
  })).toString("base64url");
  return `${payload}.${signature(payload, secret)}`;
}

export async function getSessionIdentity(token: string): Promise<SessionIdentity | null> {
  const secret = getSecret();
  if (!secret || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, mac] = parts;
  const expected = signature(payload, secret);
  const a = encoder.encode(mac);
  const b = encoder.encode(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email?: unknown;
      role?: unknown;
      exp?: unknown;
    };
    if (typeof decoded.email !== "string" ||
        (decoded.role !== "Admin" && decoded.role !== "Employee") ||
        typeof decoded.exp !== "number" ||
        !Number.isSafeInteger(decoded.exp) ||
        decoded.exp <= Math.floor(Date.now() / 1000)) return null;

    if (decoded.email === "master-admin") {
      return process.env.ADMIN_PASSWORD && decoded.role === "Admin"
        ? { email: decoded.email, role: "Admin" }
        : null;
    }

    const employee = getEmployees().find((account) => account.email === decoded.email);
    if (!employee || employee.status !== "Approved" || employee.role !== decoded.role) return null;
    return { email: employee.email, role: employee.role };
  } catch {
    return null;
  }
}

export async function verifySessionToken(token: string): Promise<boolean> {
  return (await getSessionIdentity(token)) !== null;
}

export async function getRequestSession(request: Request): Promise<SessionIdentity | null> {
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE_NAME}=([^;]+)`));
  return match ? getSessionIdentity(decodeURIComponent(match[1])) : null;
}

export async function verifyAdminRequest(request: Request): Promise<boolean> {
  return (await getRequestSession(request)) !== null;
}

export async function verifyExecutiveRequest(request: Request): Promise<boolean> {
  return (await getRequestSession(request))?.role === "Admin";
}

export async function getAdminServerSession(): Promise<boolean> {
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  return token ? verifySessionToken(token) : false;
}
