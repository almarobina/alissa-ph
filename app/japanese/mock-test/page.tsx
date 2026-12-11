import type { Metadata } from "next";
import MockTest from "@/components/MockTest";

export const metadata: Metadata = {
  title: "Mock Test · Alissa PH",
  description: "Ensayong exam para sa JFT-Basic / JLPT N5: bokabularyo, usapan, pakikinig at pagbasa, may timer at paliwanag sa Tagalog.",
};

export default function Page() {
  return <MockTest />;
}
