import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message about an AI feature, automation idea or full-stack project.",
};

export default function ContactPage() {
  return <ContactSection headingAs="h1" />;
}
