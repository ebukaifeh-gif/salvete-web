import type { Metadata } from "next";
import { ProductMarketingPage } from "../marketing-pages";

export const metadata: Metadata = {
  title: "Digital Concierge Product",
  description: "See how Salvete organises the guest journey before arrival, throughout the stay and after checkout.",
  alternates: { canonical: "/product" },
};

export default function ProductPage() {
  return <ProductMarketingPage />;
}
