"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  KeyRound,
  UserPlus,
  Mail,
  User,
  Briefcase,
  CheckCircle2,
  LogIn,
  RotateCcw,
  Send,
  Clock,
  Smartphone,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LiquidGlass } from "@/components/ui/liquid-glass";

export default function AdminLoginPage() {
  const router = useRouter();
  const [authMode, setAuthMode] = useState<"signin" | "register" | "telegram_otp">("signin");

  // Sign In Form State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Registration Form State
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regDepartment, setRegDepartment] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Telegram OTP Form State
  const [otpStep, setOtpStep] = useState<"request" | "verify">("request");
  const [otpIdentifier, setOtpIdentifier] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpNewPassword, setOtpNewPassword] = useState("");
  const [otpConfirmPassword, setOtpConfirmPassword] = useState("");
  const [showOtpPassword, setShowOtpPassword] = useState(false);

  // OTP Timer State
  const [dispatchedOtp, setDispatchedOtp] = useState<string | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const [otpVerified, setOtpVerified] = useState<boolean>(false);

  // Status & Feedback State
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // 10-Minute Live OTP Expiration Timer
  useEffect(() => {
    if (secondsRemaining <= 0) return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsRemaining]);

  // 60-Second Resend Cooldown Timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [resendCooldown]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const payload = loginEmail.trim()
        ? { email: loginEmail.trim(), password: loginPassword }
        : { password: loginPassword };

      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.message || "Invalid credentials provided.");
        return;
      }

      setStatus("success");
      setSuccessMessage("Authentication successful. Redirecting to Executive Portal...");
      setTimeout(() => {
        router.push("/admin");
        router.refresh();
      }, 800);
    } catch (err) {
      console.error("Login error:", err);
      setStatus("error");
      setErrorMessage("Network connectivity error. Please try again.");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setSuccessMessage("");

    if (regPassword !== regConfirmPassword) {
      setStatus("error");
      setErrorMessage("Password confirmation does not match.");
      return;
    }

    try {
      const res = await fetch("/api/admin/employees/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName.trim(),
          email: regEmail.trim(),
          department: regDepartment.trim(),
          password: regPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.message || "Account registration failed.");
        return;
      }

      setStatus("success");
      setSuccessMessage(data.message);
      setRegName("");
      setRegEmail("");
      setRegDepartment("");
      setRegPassword("");
      setRegConfirmPassword("");
    } catch (err) {
      console.error("Registration error:", err);
      setStatus("error");
      setErrorMessage("Network error during registration.");
    }
  };

  const handleRequestTelegramOTP = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const res = await fetch("/api/admin/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: otpIdentifier.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.message || "Failed to dispatch Telegram OTP.");
        return;
      }

      setStatus("success");
      setSuccessMessage(data.message);
      setOtpStep("verify");
      setOtpVerified(false);
      setDispatchedOtp(data.otpCode || null);
      setSecondsRemaining(600); // 10 Minutes (600 Seconds)
      setResendCooldown(60); // 60 Seconds Cooldown
    } catch (err) {
      console.error("Telegram OTP Request Error:", err);
      setStatus("error");
      setErrorMessage("Network error requesting Telegram OTP.");
    }
  };

  const handleVerifyTelegramOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setSuccessMessage("");

    if (otpNewPassword !== otpConfirmPassword) {
      setStatus("error");
      setErrorMessage("New password confirmation does not match.");
      return;
    }

    if (secondsRemaining <= 0 && !otpVerified) {
      setStatus("error");
      setErrorMessage("The 6-digit OTP code has expired after 10 minutes. Please request a new OTP.");
      return;
    }

    try {
      const res = await fetch("/api/admin/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: otpIdentifier.trim(),
          otp: otpCode.trim(),
          newPassword: otpNewPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.message || "OTP verification failed.");
        return;
      }

      setStatus("success");
      setSuccessMessage("OTP verified! Password updated. Switch to Sign In to log in.");
      setOtpVerified(true);
      setOtpCode("");
      setOtpNewPassword("");
      setOtpConfirmPassword("");
      setDispatchedOtp(null);
      setSecondsRemaining(0);
    } catch (err) {
      console.error("Telegram OTP Verify Error:", err);
      setStatus("error");
      setErrorMessage("Network error verifying Telegram OTP.");
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-slate-100 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 h-[450px] w-[450px] rounded-full bg-cyan-600/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-[450px] w-[450px] rounded-full bg-slate-600/10 blur-[140px] pointer-events-none" />

      <div className="w-full max-w-lg relative z-10">
        {/* Header Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-500/40 bg-cyan-950/60 px-4 py-1.5 text-xs font-semibold text-cyan-300 shadow-md">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <span>EXECUTIVE ACCESS PORTAL</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            DWH Tech Solutions
          </h1>

          <p className="mt-2 text-xs text-slate-400">
            Internal Operations, Lead Management & Employee Authentication Console
          </p>
        </div>

        {/* Form Card */}
        <LiquidGlass className="p-8 sm:p-10 rounded-3xl border-slate-800 bg-slate-950/90 shadow-2xl backdrop-blur-2xl">
          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-3 p-1 rounded-2xl bg-slate-900 border border-slate-800 mb-8">
            <button
              type="button"
              onClick={() => {
                setAuthMode("signin");
                setStatus("idle");
                setErrorMessage("");
                setSuccessMessage("");
              }}
              className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                authMode === "signin"
                  ? "bg-cyan-400 text-slate-950 shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode("register");
                setStatus("idle");
                setErrorMessage("");
                setSuccessMessage("");
              }}
              className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                authMode === "register"
                  ? "bg-cyan-400 text-slate-950 shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Register</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode("telegram_otp");
                setStatus("idle");
                setErrorMessage("");
                setSuccessMessage("");
              }}
              className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                authMode === "telegram_otp"
                  ? "bg-cyan-400 text-slate-950 shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Telegram OTP</span>
            </button>
          </div>

          {/* Feedback Banners */}
          <AnimatePresence mode="wait">
            {status === "error" && errorMessage && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 rounded-2xl bg-rose-950/50 border border-rose-500/30 text-rose-300 flex items-start gap-3 text-xs"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </motion.div>
            )}

            {status === "success" && successMessage && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 flex items-start gap-3 text-xs"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{successMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MODE 1: SIGN IN */}
          {authMode === "signin" && (
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="login-email"
                  className="text-xs font-semibold text-slate-300 flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Enterprise Email (Optional for Master Admin)</span>
                </label>

                <Input
                  id="login-email"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@dwhtech.com"
                  className="h-11 rounded-xl bg-slate-900 border-slate-800 text-white text-xs placeholder:text-slate-500 focus-visible:ring-cyan-400/40"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="login-password"
                  className="text-xs font-semibold text-slate-300 flex items-center gap-2"
                >
                  <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Account Password or Master Key</span>
                </label>

                <div className="relative">
                  <Input
                    id="login-password"
                    type={showLoginPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password..."
                    required
                    className="h-11 rounded-xl bg-slate-900 border-slate-800 text-white text-xs placeholder:text-slate-500 pr-12 focus-visible:ring-cyan-400/40"
                  />

                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    aria-label={showLoginPassword ? "Hide password" : "Show password"}
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 font-mono pt-1">
                  Master Password: dwh-admin-2026 (or permitted employee credentials)
                </p>
              </div>

              <Button
                type="submit"
                disabled={status === "submitting"}
                size="lg"
                className="w-full h-11 font-bold rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)] text-xs"
              >
                {status === "submitting" ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Authenticating Session...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Lock className="w-4 h-4" />
                    Authenticate Executive Session
                  </span>
                )}
              </Button>
            </form>
          )}

          {/* MODE 2: REQUEST EMPLOYEE ACCESS */}
          {authMode === "register" && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-[11px] text-cyan-300 leading-relaxed">
                <span className="font-semibold block mb-0.5">Corporate Access Notice:</span>
                Employee registration creates an account in a Pending status. Authorization and portal permissions must be explicitly permitted by Executive Administration.
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Full Name</span>
                </label>
                <Input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Marcus Vance"
                  required
                  className="h-10 rounded-xl bg-slate-900 border-slate-800 text-white text-xs placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Enterprise Email</span>
                </label>
                <Input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="m.vance@dwhtech.com"
                  required
                  className="h-10 rounded-xl bg-slate-900 border-slate-800 text-white text-xs placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Department / Role</span>
                </label>
                <Input
                  type="text"
                  value={regDepartment}
                  onChange={(e) => setRegDepartment(e.target.value)}
                  placeholder="e.g. Frontend Engineering"
                  required
                  className="h-10 rounded-xl bg-slate-900 border-slate-800 text-white text-xs placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Password
                  </label>
                  <Input
                    type={showRegPassword ? "text" : "password"}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Min 6 chars"
                    required
                    className="h-10 rounded-xl bg-slate-900 border-slate-800 text-white text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Confirm Password
                  </label>
                  <Input
                    type={showRegPassword ? "text" : "password"}
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    required
                    className="h-10 rounded-xl bg-slate-900 border-slate-800 text-white text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="show-reg-pass"
                  checked={showRegPassword}
                  onChange={(e) => setShowRegPassword(e.target.checked)}
                  className="rounded border-slate-800 text-cyan-400"
                />
                <label htmlFor="show-reg-pass" className="text-[11px] text-slate-400 cursor-pointer">
                  Display password characters
                </label>
              </div>

              <Button
                type="submit"
                disabled={status === "submitting"}
                size="lg"
                className="w-full h-11 font-bold rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)] text-xs mt-2"
              >
                {status === "submitting" ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting Registration Request...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    Submit Access Request
                  </span>
                )}
              </Button>
            </form>
          )}

          {/* MODE 3: TELEGRAM 6-DIGIT OTP RESET */}
          {authMode === "telegram_otp" && (
            <div className="space-y-5">
              <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-[11px] text-cyan-300 leading-relaxed">
                <span className="font-semibold block mb-0.5">Telegram Messenger Authorization:</span>
                Dispatches a 6-digit OTP code directly to your Telegram app. The code is strictly valid for **10 minutes** from dispatch.
              </div>

              {/* STEP 1: REQUEST TELEGRAM OTP */}
              {otpStep === "request" && (
                <form onSubmit={handleRequestTelegramOTP} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                      <Send className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Enterprise Email or Telegram Handle</span>
                    </label>
                    <Input
                      type="text"
                      value={otpIdentifier}
                      onChange={(e) => setOtpIdentifier(e.target.value)}
                      placeholder="m.vance@dwhtech.com or @marcus_vance"
                      required
                      className="h-11 rounded-xl bg-slate-900 border-slate-800 text-white text-xs placeholder:text-slate-500"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "submitting"}
                    size="lg"
                    className="w-full h-11 font-bold rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)] text-xs mt-2"
                  >
                    {status === "submitting" ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Dispatching 6-Digit Telegram OTP...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" />
                        Send 6-Digit Telegram OTP
                      </span>
                    )}
                  </Button>
                </form>
              )}

              {/* STEP 2: VERIFY OTP AND RESET PASSWORD */}
              {otpStep === "verify" && (
                <form onSubmit={handleVerifyTelegramOTP} className="space-y-4">
                  {/* Live Expiration Countdown Banner */}
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                      <Clock className="w-4 h-4 text-amber-400" />
                      <span>OTP Expiration Window:</span>
                    </div>

                    <span
                      className={`font-mono text-sm font-extrabold px-3 py-1 rounded-lg border ${
                        otpVerified
                          ? "bg-emerald-950 text-emerald-300 border-emerald-500/40"
                          : secondsRemaining > 60
                          ? "bg-cyan-950 text-cyan-300 border-cyan-500/40"
                          : "bg-rose-950 text-rose-300 border-rose-500/40 animate-pulse"
                      }`}
                    >
                      {otpVerified
                        ? "VERIFIED"
                        : secondsRemaining > 0
                        ? formatTimer(secondsRemaining)
                        : "EXPIRED"}
                    </span>
                  </div>

                  {/* Dispatched OTP Verification Banner */}
                  {dispatchedOtp && (
                    <div className="p-3.5 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 text-xs text-cyan-200 font-mono">
                      <div className="text-[10px] text-cyan-400 uppercase tracking-wider font-sans mb-1">
                        Telegram Dispatched Code (Demonstration):
                      </div>
                      <div className="text-lg font-extrabold text-white tracking-widest">
                        {dispatchedOtp}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                      <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Enter 6-Digit Telegram OTP</span>
                    </label>
                    <Input
                      type="text"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="e.g. 592014"
                      required
                      className="h-11 rounded-xl bg-slate-900 border-slate-800 text-white font-mono text-center text-lg tracking-widest"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">New Password</label>
                      <Input
                        type={showOtpPassword ? "text" : "password"}
                        value={otpNewPassword}
                        onChange={(e) => setOtpNewPassword(e.target.value)}
                        placeholder="Min 6 chars"
                        required
                        className="h-10 rounded-xl bg-slate-900 border-slate-800 text-white text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">Confirm Password</label>
                      <Input
                        type={showOtpPassword ? "text" : "password"}
                        value={otpConfirmPassword}
                        onChange={(e) => setOtpConfirmPassword(e.target.value)}
                        placeholder="Repeat password"
                        required
                        className="h-10 rounded-xl bg-slate-900 border-slate-800 text-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="show-otp-pass"
                        checked={showOtpPassword}
                        onChange={(e) => setShowOtpPassword(e.target.checked)}
                        className="rounded border-slate-800 text-cyan-400"
                      />
                      <label htmlFor="show-otp-pass" className="text-[11px] text-slate-400 cursor-pointer">
                        Display password
                      </label>
                    </div>

                    <button
                      type="button"
                      disabled={resendCooldown > 0 || status === "submitting"}
                      onClick={() => handleRequestTelegramOTP()}
                      className="text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 disabled:text-slate-600 cursor-pointer"
                    >
                      {resendCooldown > 0 ? `Resend OTP (${resendCooldown}s)` : "Resend New OTP"}
                    </button>
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "submitting" || secondsRemaining <= 0}
                    size="lg"
                    className="w-full h-11 font-bold rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)] text-xs mt-2"
                  >
                    {status === "submitting" ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying OTP & Updating Password...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <ShieldCheck className="w-4 h-4" />
                        Verify OTP & Update Password
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          )}
        </LiquidGlass>
      </div>
    </main>
  );
}
