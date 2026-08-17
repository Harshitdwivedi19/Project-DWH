"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { services } from "./ContactData";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: services[0] || "Web Architecture",
    details: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.message || "Failed to send message.");
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        return;
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        service: services[0] || "Web Architecture",
        details: "",
      });
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="
        rounded-[32px]
        border
        border-border
        bg-white
        dark:bg-[#0D0D0D]
        p-8
        sm:p-10
        lg:p-12
        shadow-sm
      "
    >
      <h2 className="text-3xl font-bold text-foreground">
        Tell us about your project
      </h2>

      <p className="mt-3 text-muted-foreground leading-relaxed">
        Fill out the form below to connect directly with our founding engineering team. We guarantee a response within 24 hours.
      </p>

      {/* Success Notification Banner */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-start gap-3.5 text-sm"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Message Received!</p>
              <p className="mt-1 text-xs text-emerald-600/90 dark:text-emerald-400/90 leading-relaxed">
                Thank you for reaching out. We have logged your project details and will email you back within 24 hours.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Alert Banner */}
      <AnimatePresence>
        {status === "error" && errorMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 p-5 rounded-2xl bg-destructive/10 border border-destructive/30 text-destructive flex items-start gap-3.5 text-sm"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Submission Issue</p>
              <p className="mt-1 text-xs leading-relaxed">{errorMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {/* Full Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Full Name <span className="text-destructive">*</span>
          </label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
            className={`h-12 rounded-xl px-4 ${fieldErrors.name ? "border-destructive focus-visible:ring-destructive/40" : ""}`}
          />
          {fieldErrors.name && (
            <p className="text-xs text-destructive mt-1">{fieldErrors.name}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email Address <span className="text-destructive">*</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
            className={`h-12 rounded-xl px-4 ${fieldErrors.email ? "border-destructive focus-visible:ring-destructive/40" : ""}`}
          />
          {fieldErrors.email && (
            <p className="text-xs text-destructive mt-1">{fieldErrors.email}</p>
          )}
        </div>

        {/* Company */}
        <div className="space-y-2">
          <label htmlFor="company" className="text-sm font-medium text-foreground">
            Company <span className="ml-1 text-muted-foreground font-normal">(Optional)</span>
          </label>
          <Input
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company or Project Name"
            className="h-12 rounded-xl px-4"
          />
        </div>

        {/* Service */}
        <div className="space-y-2">
          <label htmlFor="service" className="text-sm font-medium text-foreground">
            Service Interested In
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="
              h-12
              w-full
              rounded-xl
              border
              border-input
              bg-transparent
              px-4
              text-sm
              outline-none
              transition
              focus-visible:border-ring
              focus-visible:ring-3
              focus-visible:ring-ring/50
              dark:bg-input/30
              text-foreground
            "
          >
            {services.map((service) => (
              <option
                key={service}
                value={service}
                className="bg-background text-foreground"
              >
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Details */}
        <div className="space-y-2">
          <label htmlFor="details" className="text-sm font-medium text-foreground">
            Project Details <span className="text-destructive">*</span>
          </label>
          <Textarea
            id="details"
            name="details"
            rows={5}
            value={formData.details}
            onChange={handleChange}
            placeholder="Describe your project goals, timelines, or questions..."
            required
            className={`rounded-xl p-4 leading-relaxed ${fieldErrors.details ? "border-destructive focus-visible:ring-destructive/40" : ""}`}
          />
          {fieldErrors.details && (
            <p className="text-xs text-destructive mt-1">{fieldErrors.details}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={status === "submitting"}
          size="lg"
          className="w-full h-13 font-semibold mt-4 rounded-full"
        >
          {status === "submitting" ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting Inquiry...
            </span>
          ) : (
            "Send Inquiry to Founding Team"
          )}
        </Button>
      </form>
    </motion.div>
  );
}