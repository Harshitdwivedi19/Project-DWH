"use client";

import { motion } from "framer-motion";

import { contactInfo } from "./ContactData";

export default function ContactInfo() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 40,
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
      className="space-y-6"
    >
      {/* Contact Information */}

      <div
        className="
          rounded-[32px]
          border
          border-border
          bg-white
          p-8
          dark:bg-[#0D0D0D]
        "
      >
        <h2 className="text-3xl font-bold text-foreground">
          Contact Information
        </h2>

        <p className="mt-3 text-muted-foreground">
          Reach out through any of the following channels.
        </p>

        <div className="mt-10 space-y-8">
          {contactInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-4"
              >
                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-primary/10
                  "
                >
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-muted-foreground">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Response Time */}

      <div
        className="
          rounded-[32px]
          border
          border-primary/20
          bg-primary/5
          p-8
        "
      >
        <h3 className="text-xl font-semibold text-foreground">
          Quick Response
        </h3>

        <p className="mt-3 leading-7 text-muted-foreground">
          We usually respond within <strong>24 business hours</strong>.
          For urgent inquiries, please mention it in your message.
        </p>
      </div>
    </motion.div>
  );
}