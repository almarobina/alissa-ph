import type { Metadata } from "next";
import Profile from "@/components/Profile";

export const metadata: Metadata = {
  title: "Profile · Alissa PH",
  description: "Ang progress mo sa Alissa PH: kana, bokabularyo, grammar at mock test.",
};

export default function Page() {
  return <Profile />;
}
