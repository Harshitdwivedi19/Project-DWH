import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactSection() {
  return (
    <Section>

      <Container>

        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">

          <ContactForm />

          <ContactInfo />

        </div>

      </Container>

    </Section>
  );
}