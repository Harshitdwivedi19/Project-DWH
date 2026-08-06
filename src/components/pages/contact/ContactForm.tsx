"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { services } from "./ContactData";

export default function ContactForm() {
  return (
    <motion.div
    initial={{
    opacity: 0,
    x: -40,
    }}

    whileInView={{
    opacity: 1,
    x: 0,
    }}

    viewport={{
    once: true,
    }}

    transition={{
    duration: 0.6,
    }}
      className="
        rounded-[32px]
        border
        border-border
        bg-white
        dark:bg-[#0D0D0D]
        p-8
        lg:p-10
      "
    >
      <h2 className="text-3xl font-bold text-foreground">
        Tell us about your project
      </h2>

      <p className="mt-3 text-muted-foreground">
        Fill out the form below and we'll get back to you within one
        business day.
      </p>

      <form className="mt-10 space-y-6">

        {/* Full Name */}

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Full Name
          </label>

          <Input
            placeholder="John Doe"
            className="h-12 rounded-xl"
          />

        </div>

        {/* Email */}

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Email Address
          </label>

          <Input
            type="email"
            placeholder="john@example.com"
            className="h-12 rounded-xl"
          />

        </div>

        {/* Company */}

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Company
            <span className="ml-1 text-muted-foreground">
              (Optional)
            </span>
          </label>

          <Input
            placeholder="Company Name"
            className="h-12 rounded-xl"
          />

        </div>

        {/* Service */}

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Service Interested In
          </label>

          <select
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
            "
          >
            {services.map((service) => (
              <option
                key={service}
                value={service}
              >
                {service}
              </option>
            ))}
          </select>

        </div>

        {/* Message */}

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Project Details
          </label>

          <Textarea
            rows={6}
            placeholder="Tell us about your project..."
            className="rounded-xl py-3"
          />

        </div>

        <Button
          size="lg"
          className="w-full"
        >
          Send Message
        </Button>

      </form>

    </motion.div>
  );
}