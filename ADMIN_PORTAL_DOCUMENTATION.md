# Executive Admin Portal & Authentication Architecture Documentation

This document provides a comprehensive technical reference for the DWH Tech Solutions Executive Admin Portal, authentication subsystem, data storage layer, and operational features.

---

## 1. Directory Structure & Key File Mapping

| Directory Location | File Name | Primary Purpose & Functional Role |
| :--- | :--- | :--- |
| [`src/lib/`](file:///d:/dwh-tech/src/lib/employee-store.ts) | [`employee-store.ts`](file:///d:/dwh-tech/src/lib/employee-store.ts) | Core server-side employee data store with PBKDF2/SHA-512 password hashing, salt generation, Telegram OTP dispatch, and account lifecycle management. |
| [`src/lib/`](file:///d:/dwh-tech/src/lib/admin-auth.ts) | [`admin-auth.ts`](file:///d:/dwh-tech/src/lib/admin-auth.ts) | Session token generation, HMAC SHA-256 signature verification, and HttpOnly cookie inspection. |
| [`src/lib/`](file:///d:/dwh-tech/src/lib/inquiry-store.ts) | [`inquiry-store.ts`](file:///d:/dwh-tech/src/lib/inquiry-store.ts) | File-backed JSON store for client lead inquiries and founding launch spots. |
| [`src/lib/`](file:///d:/dwh-tech/src/lib/rate-limit.ts) | [`rate-limit.ts`](file:///d:/dwh-tech/src/lib/rate-limit.ts) | In-memory sliding window rate limiter protecting login, registration, and OTP endpoints. |
| [`src/app/admin/`](file:///d:/dwh-tech/src/app/admin/layout.tsx) | [`layout.tsx`](file:///d:/dwh-tech/src/app/admin/layout.tsx) | Strict dark mode layout encapsulation enforcing `#050505` background and disabling light theme leaks across all admin routes. |
| [`src/app/admin/`](file:///d:/dwh-tech/src/app/admin/page.tsx) | [`page.tsx`](file:///d:/dwh-tech/src/app/admin/page.tsx) | Server Component route handler verifying session tokens before rendering the Admin Dashboard. |
| [`src/app/admin/login/`](file:///d:/dwh-tech/src/app/admin/login/page.tsx) | [`page.tsx`](file:///d:/dwh-tech/src/app/admin/login/page.tsx) | Client interface offering 3 tabbed modes: **Portal Sign In**, **Request Access**, and **Telegram OTP Reset**. |
| [`src/components/pages/admin/`](file:///d:/dwh-tech/src/components/pages/admin/AdminDashboard.tsx) | [`AdminDashboard.tsx`](file:///d:/dwh-tech/src/components/pages/admin/AdminDashboard.tsx) | Executive portal UI featuring vertical left sidebar navigation, real-time telemetry HUD, Access Control module, and CMS managers. |
| [`src/app/api/admin/auth/`](file:///d:/dwh-tech/src/app/api/admin/auth/route.ts) | [`route.ts`](file:///d:/dwh-tech/src/app/api/admin/auth/route.ts) | API route handling Master Admin password and Employee Email/Password authentication. |
| [`src/app/api/admin/auth/change-password/`](file:///d:/dwh-tech/src/app/api/admin/auth/change-password/route.ts) | [`route.ts`](file:///d:/dwh-tech/src/app/api/admin/auth/change-password/route.ts) | API route for verifying old credentials and updating account passwords or performing admin resets. |
| [`src/app/api/admin/auth/otp/request/`](file:///d:/dwh-tech/src/app/api/admin/auth/otp/request/route.ts) | [`route.ts`](file:///d:/dwh-tech/src/app/api/admin/auth/otp/request/route.ts) | API route for requesting 6-digit Telegram OTP codes with 10-minute expiry windows. |
| [`src/app/api/admin/auth/otp/verify/`](file:///d:/dwh-tech/src/app/api/admin/auth/otp/verify/route.ts) | [`route.ts`](file:///d:/dwh-tech/src/app/api/admin/auth/otp/verify/route.ts) | API route for verifying 6-digit OTP codes within the active 10-minute window and executing password resets. |
| [`src/app/api/admin/employees/`](file:///d:/dwh-tech/src/app/api/admin/employees/route.ts) | [`route.ts`](file:///d:/dwh-tech/src/app/api/admin/employees/route.ts) | Admin-only API route (`GET`, `PATCH`, `DELETE`) for listing, approving, suspending, or removing employee accounts. |
| [`src/app/api/admin/employees/register/`](file:///d:/dwh-tech/src/app/api/admin/employees/register/route.ts) | [`route.ts`](file:///d:/dwh-tech/src/app/api/admin/employees/register/route.ts) | Public API route for employee account self-registration with input validation and `Pending` status assignment. |
| [`data/`](file:///d:/dwh-tech/data/employees.json) | `employees.json` | JSON data persistence store for employee accounts, salted password hashes, and OTP timestamps (Server-Side Only). |

---

## 2. Important Environment Variables & Configuration Keys

| Variable Name | Default / Example Value | Required | Security & Functional Description |
| :--- | :--- | :--- | :--- |
| `ADMIN_PASSWORD` | `dwh-admin-2026` | No (Fallback configured) | Master Admin root credential password for emergency system access. |
| `ADMIN_SESSION_SECRET` | `dwh-super-secret-key-2026` | No (Fallback configured) | Cryptographic secret key used to HMAC-sign session cookies and prevent session forgery. |
| `TELEGRAM_BOT_TOKEN` | `123456789:ABCdefGHIjklMNOpqrsTUVwxyz` | No (Simulation mode if omitted) | Telegram Bot API authorization token for dispatching instant 6-digit OTP codes to Telegram users. |
| `NODE_ENV` | `development` / `production` | Standard Node.js variable | Controls `Secure` flag on HttpOnly cookies (enforced in production builds). |

---

## 3. Feature Breakdown & Operational Logic

### Feature 1: Executive Left Sidebar Navigation & Orientation
- **Location**: [`src/components/pages/admin/AdminDashboard.tsx`](file:///d:/dwh-tech/src/components/pages/admin/AdminDashboard.tsx)
- **Functionality**: Replaces top-level tab buttons with a fixed desktop left sidebar (`w-64`) and a responsive mobile drawer menu.
- **Modules**:
  1. **Executive Telemetry (Overview)**: Real-time telemetry HUD displaying active inquiries, available launch spots, team roster size, and pending approval alerts.
  2. **Lead Inquiries**: Interactive client inquiry table with live search, status filtering, and detailed requirements drawer.
  3. **Launch Spots**: Founding partner program allocation manager.
  4. **Access Control & Approvals**: Employee registration review, authorization toggles, role management, and access revocation.
  5. **Portfolio CMS**: Case study creation and deletion console.
  6. **Blog CMS**: Technical article publisher console.

---

### Feature 2: Employee Self-Registration & Executive Approval
- **Location**: [`src/app/admin/login/page.tsx`](file:///d:/dwh-tech/src/app/admin/login/page.tsx) & [`src/lib/employee-store.ts`](file:///d:/dwh-tech/src/lib/employee-store.ts)
- **Functionality**:
  - Employees register with Full Name, Enterprise Email, Department, and Password.
  - Accounts are saved with status `Pending`.
  - The login handler ([`auth/route.ts`](file:///d:/dwh-tech/src/app/api/admin/auth/route.ts)) blocks sign-in attempts for `Pending`, `Rejected`, or `Suspended` accounts with formal security notices.
  - The Super Admin accesses **Access Control & Approvals** in the Admin Dashboard to click **Permit Account** or **Deny Request**.

---

### Feature 3: Telegram 6-Digit OTP Password Reset with 10-Minute Expiration
- **Location**: [`src/app/api/admin/auth/otp/`](file:///d:/dwh-tech/src/app/api/admin/auth/otp/request/route.ts) & [`src/lib/employee-store.ts`](file:///d:/dwh-tech/src/lib/employee-store.ts)
- **Functionality**:
  - Employee enters Enterprise Email or Telegram Handle (`@username`) under the **Telegram OTP** tab on `/admin/login`.
  - System generates a 6-digit numeric code and sets `otpExpiresAt` to **strictly 10 minutes** from generation (`Date.now() + 10 * 60 * 1000`).
  - Dispatches message via Telegram Bot HTTP API (`https://api.telegram.org/bot<TOKEN>/sendMessage`).
  - Frontend renders a **live 10-minute countdown timer** (`09:59` -> `00:00`).
  - Attempting to verify after 10 minutes yields: *"The 6-digit OTP code has expired after 10 minutes. Please request a new OTP code."*
  - A 60-second resend cooldown timer throttles duplicate requests.

---

### Feature 4: Password Management & Recovery
- **Location**: [`src/app/api/admin/auth/change-password/route.ts`](file:///d:/dwh-tech/src/app/api/admin/auth/change-password/route.ts)
- **Functionality**:
  - **Employee Password Change**: Allows logged-in users or login tab users to update passwords by verifying their old password.
  - **Admin Password Reset**: Allows Super Admin in **Access Control** to click **Reset Key** and issue a new password directly for any employee who forgot theirs.

---

### Feature 5: Strict Dark Theme Encapsulation
- **Location**: [`src/app/admin/layout.tsx`](file:///d:/dwh-tech/src/app/admin/layout.tsx)
- **Functionality**: Enforces `className="dark bg-[#050505] text-slate-100 min-h-screen"` for all routes under `/admin`. Completely isolates the portal from global light theme overrides.

---

## 4. Complete API Endpoint Registry

| HTTP Method | Endpoint URL | Authentication Level | Request Payload Schema | Success Response Schema |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/admin/auth` | Public / Session Check | None | `{ authenticated: boolean }` |
| **POST** | `/api/admin/auth` | Public (Rate-Limited) | `{ email?: string, password: string }` | `{ success: boolean, message: string, user: object }` |
| **DELETE** | `/api/admin/auth` | Active Session | None | `{ success: boolean, message: string }` |
| **POST** | `/api/admin/auth/change-password` | Rate-Limited / Admin | `{ email?: string, oldPassword?: string, newPassword: string, targetEmployeeId?: string }` | `{ success: boolean, message: string }` |
| **POST** | `/api/admin/auth/otp/request` | Public (60s Rate-Limit) | `{ identifier: string }` | `{ success: boolean, message: string, expiresAt: string }` |
| **POST** | `/api/admin/auth/otp/verify` | Public (Rate-Limited) | `{ identifier: string, otp: string, newPassword: string }` | `{ success: boolean, message: string }` |
| **POST** | `/api/admin/employees/register` | Public (Rate-Limited) | `{ name: string, email: string, password: string, department: string }` | `{ success: boolean, message: string, employee: object }` |
| **GET** | `/api/admin/employees` | Executive Admin Cookie | None | `{ success: boolean, employees: Array<PublicEmployeeAccount> }` |
| **PATCH** | `/api/admin/employees` | Executive Admin Cookie | `{ id: string, status?: string, role?: string }` | `{ success: boolean, message: string, employee: object }` |
| **DELETE** | `/api/admin/employees` | Executive Admin Cookie | `{ id: string }` | `{ success: boolean, message: string }` |

---

## 5. Security & Cryptographic Standards

1. **PBKDF2 Password Hashing**: Passwords are hashed using Node.js `crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512')` with unique 16-byte random salts per account.
2. **API Data Sanitization**: `PublicEmployeeAccount` type explicitly omits `passwordHash`, `salt`, and `otpCode`. Password fields are stripped prior to API response transmission.
3. **Session Cookie Isolation**: Session tokens are stored strictly inside `HttpOnly`, `SameSite=Strict`, and `Secure` cookies.
