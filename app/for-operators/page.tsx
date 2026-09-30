import type { Metadata } from "next";
import { OperatorsMarketingPage } from "../marketing-pages";

export const metadata: Metadata = {
  title: "For Short-let and Hospitality Operators",
  description: "Explore Salvete's operational workflows, guest-service insights, analytics and tailored property experience.",
  alternates: { canonical: "/for-operators" },
};

export default function OperatorsPage() {
  return <OperatorsMarketingPage />;
}
