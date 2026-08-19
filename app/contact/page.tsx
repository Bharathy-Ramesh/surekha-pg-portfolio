import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE.name} in ${SITE.location} via email or LinkedIn.`,
};

export default function ContactPage() {
  return <ContactSection offsetNav />;
}
