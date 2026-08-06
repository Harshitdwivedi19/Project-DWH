"use client";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import { faqs } from "./ContactFaqData";

export default function ContactFAQ() {
  return (
    <Section>

      <Container>

        <div className="mx-auto max-w-4xl">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              FAQ
            </p>

            <h2 className="mt-6 text-5xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>

            <p className="mt-6 text-lg text-muted-foreground">
              Answers to some of the most common questions about working
              with DWH Tech Solutions.
            </p>

          </div>

          <Accordion
            className="mt-16 space-y-4"
            defaultValue={["0"]}
          >
            {faqs.map((faq, index) => (

              <AccordionItem
                key={faq.question}
                value={index.toString()}
              >

                <AccordionHeader>

                  <AccordionTrigger>

                    {faq.question}

                  </AccordionTrigger>

                </AccordionHeader>

                <AccordionContent>

                  {faq.answer}

                </AccordionContent>

              </AccordionItem>

            ))}
          </Accordion>

        </div>

      </Container>

    </Section>
  );
}