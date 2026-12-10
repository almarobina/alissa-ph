import type { Metadata } from "next";
import Leaderboard from "@/components/Leaderboard";

export const metadata: Metadata = {
  title: "Leaderboard · Alissa PH",
  description: "Sino ang pinakamagaling magsalita ng Japanese? Lingguhan at all-time na ranking.",
};

export default function Page() {
  return <Leaderboard />;
}
