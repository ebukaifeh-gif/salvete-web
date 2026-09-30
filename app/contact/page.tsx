import type { Metadata } from "next";
import { ContactMarketingPage } from "../marketing-pages";

export const metadata: Metadata = {
  title: "Discuss Your Property",
  description: "Talk to Salvete about a tailored digital concierge for your short-let, serviced residence or boutique stay.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactMarketingPage />;
}
