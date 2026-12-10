import type { Metadata } from "next";
import UsapanList from "@/components/UsapanList";

export const metadata: Metadata = {
  title: "Usapan · Alissa PH",
  description: "Conversation practice sa Japanese: trabaho, konbini, caregiving, ospital, tren, city hall, bangko, apartment at restawran.",
};

export default function Page() {
  return <UsapanList />;
}
