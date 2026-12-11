import type { Metadata } from "next";
import Grammar from "@/components/Grammar";

export const metadata: Metadata = {
  title: "Grammar · Alissa PH",
  description: "11 maiikling aralin sa Japanese grammar na Tagalog ang paliwanag, may halimbawa at quiz.",
};

export default function Page() {
  return <Grammar />;
}
