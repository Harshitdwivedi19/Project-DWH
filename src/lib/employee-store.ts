import fs from "fs";
import path from "path";
import crypto from "crypto";

export interface EmployeeAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  department: string;
  status: "Pending" | "Approved" | "Rejected" | "Suspended";
  role: "Employee" | "Admin";
  telegramId?: string;
  telegramChatId?: string;
  phone?: string;
  otpCode?: string;
  otpExpiresAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type PublicEmployeeAccount = Omit<EmployeeAccount, "passwordHash" | "salt" | "otpCode">;

const EMPLOYEES_FILE = path.join(process.cwd(), "data", "employees.json");

function ensureDataDir() {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Generate PBKDF2 password hash with a random 16-byte salt
 */
export function hashPassword(password: string, existingSalt?: string): { passwordHash: string; salt: string } {
  const salt = existingSalt || crypto.randomBytes(16).toString("hex");
  const passwordHash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return { passwordHash, salt };
}

/**
 * Read raw employees from data storage
 */
function getRawEmployees(): EmployeeAccount[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(EMPLOYEES_FILE)) {
      // Seed initial Master Admin account
      const initialSeed: EmployeeAccount[] = [
        {
          id: "admin-harshit",
          name: "Harshit Dwivedi",
          email: "dharshit1909@gmail.com",
          ...hashPassword("AdminPass2026!"),
          department: "Executive Administration",
          status: "Approved",
          role: "Admin",
          telegramId: "@harshit_dwivedi409",
          telegramChatId: "1049254156",
          phone: "+91 7404028626",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      fs.writeFileSync(EMPLOYEES_FILE, JSON.stringify(initialSeed, null, 2));
      return initialSeed;
    }
    const fileContent = fs.readFileSync(EMPLOYEES_FILE, "utf-8");
    return JSON.parse(fileContent);
  } catch (error) {
    console.error("Error reading employees file:", error);
    return [];
  }
}

/**
 * Save raw employees list to disk
 */
function saveRawEmployees(employees: EmployeeAccount[]): boolean {
  try {
    ensureDataDir();
    fs.writeFileSync(EMPLOYEES_FILE, JSON.stringify(employees, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("[Employee Store Error]: Failed to write employee records:", error);
    return false;
  }
}

/**
 * Get all employee accounts (Sanitized: Strips passwordHash and salt)
 */
export function getEmployees(): PublicEmployeeAccount[] {
  const raw = getRawEmployees();
  return raw.map(({ passwordHash, salt, ...sanitized }) => sanitized);
}

/**
 * Register a new employee account (Default status: Pending)
 */
export function registerEmployee(data: {
  name: string;
  email: string;
  password: string;
  department: string;
}): { success: boolean; message: string; employee?: PublicEmployeeAccount } {
  const employees = getRawEmployees();
  const normalizedEmail = data.email.trim().toLowerCase();

  const existing = employees.find((e) => e.email.toLowerCase() === normalizedEmail);
  if (existing) {
    return {
      success: false,
      message: "An account with this enterprise email address already exists.",
    };
  }

  const { passwordHash, salt } = hashPassword(data.password);
  const newEmployee: EmployeeAccount = {
    id: `emp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: data.name.trim(),
    email: normalizedEmail,
    passwordHash,
    salt,
    department: data.department.trim(),
    status: "Pending",
    role: "Employee",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  employees.unshift(newEmployee);
  saveRawEmployees(employees);

  const { passwordHash: _h, salt: _s, ...sanitized } = newEmployee;

  return {
    success: true,
    message: "Employee registration submitted successfully. Account status is Pending Executive Admin approval.",
    employee: sanitized,
  };
}

/**
 * Verify employee login credentials
 */
export function verifyEmployeeCredentials(
  email: string,
  password: string
): {
  success: boolean;
  message: string;
  employee?: PublicEmployeeAccount;
  statusCode?: number;
} {
  const employees = getRawEmployees();
  const normalizedEmail = email.trim().toLowerCase();
  const employee = employees.find((e) => e.email.toLowerCase() === normalizedEmail);

  if (!employee) {
    return {
      success: false,
      message: "Invalid email address or credential password.",
      statusCode: 401,
    };
  }

  const { passwordHash } = hashPassword(password, employee.salt);
  if (passwordHash !== employee.passwordHash) {
    return {
      success: false,
      message: "Invalid email address or credential password.",
      statusCode: 401,
    };
  }

  if (employee.status === "Pending") {
    return {
      success: false,
      message: "Account registration is currently Pending executive admin approval. Access will be permitted upon admin authorization.",
      statusCode: 403,
    };
  }

  if (employee.status === "Rejected" || employee.status === "Suspended") {
    return {
      success: false,
      message: "Account access has been suspended or denied by executive administration.",
      statusCode: 403,
    };
  }

  const { passwordHash: _h, salt: _s, ...sanitized } = employee;

  return {
    success: true,
    message: "Employee authentication successful.",
    employee: sanitized,
  };
}

/**
 * Update employee status or role (Admin Operation)
 */
export function updateEmployeeStatus(
  id: string,
  updates: { status?: EmployeeAccount["status"]; role?: EmployeeAccount["role"] }
): PublicEmployeeAccount | null {
  const employees = getRawEmployees();
  const index = employees.findIndex((e) => e.id === id);

  if (index === -1) return null;

  if (updates.status) employees[index].status = updates.status;
  if (updates.role) employees[index].role = updates.role;
  employees[index].updatedAt = new Date().toISOString();

  saveRawEmployees(employees);

  const { passwordHash: _h, salt: _s, ...sanitized } = employees[index];
  return sanitized;
}

/**
 * Delete an employee account (Admin Operation)
 */
export function deleteEmployee(id: string): boolean {
  const employees = getRawEmployees();
  const filtered = employees.filter((e) => e.id !== id);

  if (filtered.length === employees.length) return false;

  return saveRawEmployees(filtered);
}

/**
 * Change employee password with verification of old password
 */
export function changeEmployeePassword(
  email: string,
  oldPassword: string,
  newPassword: string
): { success: boolean; message: string } {
  const employees = getRawEmployees();
  const normalizedEmail = email.trim().toLowerCase();
  const index = employees.findIndex((e) => e.email.toLowerCase() === normalizedEmail);

  if (index === -1) {
    return { success: false, message: "Account record not found." };
  }

  const { passwordHash: currentCalculated } = hashPassword(oldPassword, employees[index].salt);
  if (currentCalculated !== employees[index].passwordHash) {
    return { success: false, message: "Current password credential is incorrect." };
  }

  const { passwordHash: newHash, salt: newSalt } = hashPassword(newPassword);
  employees[index].passwordHash = newHash;
  employees[index].salt = newSalt;
  employees[index].updatedAt = new Date().toISOString();

  saveRawEmployees(employees);

  return { success: true, message: "Account password updated successfully." };
}

/**
 * Reset employee password directly by Executive Admin (For forgotten passwords)
 */
export function resetEmployeePasswordByAdmin(
  id: string,
  newPassword: string
): { success: boolean; message: string } {
  const employees = getRawEmployees();
  const index = employees.findIndex((e) => e.id === id);

  if (index === -1) {
    return { success: false, message: "Employee record not found." };
  }

  const { passwordHash: newHash, salt: newSalt } = hashPassword(newPassword);
  employees[index].passwordHash = newHash;
  employees[index].salt = newSalt;
  employees[index].updatedAt = new Date().toISOString();

  saveRawEmployees(employees);

  return {
    success: true,
    message: `Password for ${employees[index].name} has been reset successfully.`,
  };
}

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

/**
 * Dispatch Telegram message via Telegram Bot HTTP API
 */
async function sendTelegramMessage(target: string, text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.log(`[Telegram OTP Dispatch Simulation] Target: ${target} | Message: ${text}`);
    return true;
  }

  try {
    let chatId = target.trim();

    // 1. Attempt direct sendMessage dispatch
    let res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" }),
    });

    if (res.ok) return true;

    // 2. If target is a handle (@username), resolve numeric chat_id via getUpdates
    if (chatId.startsWith("@")) {
      const handleClean = chatId.replace(/^@/, "").toLowerCase();
      const updatesRes = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
      if (updatesRes.ok) {
        const updatesData = await updatesRes.json();
        if (updatesData.ok && Array.isArray(updatesData.result)) {
          const match = updatesData.result.reverse().find(
            (u: { message?: { from?: { username?: string }; chat?: { id: number } } }) =>
              u.message?.from?.username?.toLowerCase() === handleClean
          );
          if (match?.message?.chat?.id) {
            const numericChatId = match.message.chat.id;
            const retryRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ chat_id: numericChatId, text, parse_mode: "Markdown" }),
            });
            return retryRes.ok;
          }
        }
      }
    }
    return false;
  } catch (err) {
    console.error("[Telegram API Dispatch Error]:", err);
    return false;
  }
}

/**
 * Generate 6-Digit Telegram OTP with a strict 10-minute expiration window
 */
export async function requestTelegramOTP(
  identifier: string
): Promise<{ success: boolean; message: string; otpCode?: string; expiresAt?: string }> {
  const employees = getRawEmployees();
  const normalized = identifier.trim().toLowerCase();
  const cleanHandle = normalized.replace(/^@/, "");
  const cleanPhone = normalized.replace(/\D/g, "");

  const employeeIndex = employees.findIndex((e) => {
    const eEmail = e.email.toLowerCase();
    const eHandle = e.telegramId ? e.telegramId.toLowerCase().replace(/^@/, "") : "";
    const eChatId = e.telegramChatId ? e.telegramChatId.trim() : "";
    const ePhone = e.phone ? e.phone.replace(/\D/g, "") : "";

    return (
      eEmail === normalized ||
      eHandle === cleanHandle ||
      (eChatId && eChatId === normalized) ||
      (cleanPhone.length >= 7 && ePhone.includes(cleanPhone))
    );
  });

  if (employeeIndex === -1) {
    return {
      success: false,
      message: "No account found matching the provided enterprise email or Telegram identifier.",
    };
  }

  const employee = employees[employeeIndex];

  // Generate 6-Digit Numeric OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 Minutes Expiry

  employees[employeeIndex].otpCode = otpCode;
  employees[employeeIndex].otpExpiresAt = expiresAt;
  employees[employeeIndex].updatedAt = new Date().toISOString();

  saveRawEmployees(employees);

  const telegramTarget = employee.telegramChatId || employee.telegramId || employee.email;
  const messageText = `*DWH Tech Executive Security*\n\nYour 6-digit authorization code is: \`${otpCode}\`\n\nThis code is valid for *10 minutes* (Expires: ${new Date(expiresAt).toLocaleTimeString()}). Do not share this code.`;

  await sendTelegramMessage(telegramTarget, messageText);

  return {
    success: true,
    message: "6-digit OTP code dispatched successfully! Check your Telegram app. Valid for 10 minutes.",
    otpCode,
    expiresAt,
  };
}

/**
 * Verify 6-Digit Telegram OTP code within 10-minute window and reset password
 */
export function verifyTelegramOTPAndReset(
  identifier: string,
  otp: string,
  newPassword: string
): { success: boolean; message: string } {
  const employees = getRawEmployees();
  const normalized = identifier.trim().toLowerCase();
  const cleanHandle = normalized.replace(/^@/, "");
  const cleanPhone = normalized.replace(/\D/g, "");

  const index = employees.findIndex((e) => {
    const eEmail = e.email.toLowerCase();
    const eHandle = e.telegramId ? e.telegramId.toLowerCase().replace(/^@/, "") : "";
    const eChatId = e.telegramChatId ? e.telegramChatId.trim() : "";
    const ePhone = e.phone ? e.phone.replace(/\D/g, "") : "";

    return (
      eEmail === normalized ||
      eHandle === cleanHandle ||
      (eChatId && eChatId === normalized) ||
      (cleanPhone.length >= 7 && ePhone.includes(cleanPhone))
    );
  });

  if (index === -1) {
    return { success: false, message: "Account record not found." };
  }

  const employee = employees[index];

  if (!employee.otpCode || !employee.otpExpiresAt) {
    return { success: false, message: "No active OTP request found. Please request a new 6-digit OTP." };
  }

  // Verify 10-Minute Expiration Window
  const nowMs = Date.now();
  const expireMs = new Date(employee.otpExpiresAt).getTime();

  if (nowMs > expireMs) {
    return {
      success: false,
      message: "The 6-digit OTP code has expired after 10 minutes. Please request a new OTP code.",
    };
  }

  // Verify OTP Match
  if (employee.otpCode.trim() !== otp.trim()) {
    return { success: false, message: "Invalid 6-digit OTP code entered." };
  }

  // OTP Verified - Reset Password with fresh PBKDF2 hash & salt
  const { passwordHash: newHash, salt: newSalt } = hashPassword(newPassword);
  employees[index].passwordHash = newHash;
  employees[index].salt = newSalt;
  delete employees[index].otpCode;
  delete employees[index].otpExpiresAt;
  employees[index].updatedAt = new Date().toISOString();

  saveRawEmployees(employees);

  return {
    success: true,
    message: "OTP code verified successfully! Account password has been updated. You can now sign in.",
  };
}


