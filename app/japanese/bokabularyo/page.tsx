import type { Metadata } from "next";
import Bokabularyo from "@/components/Bokabularyo";

export const metadata: Metadata = {
  title: "Bokabularyo · Alissa PH",
  description: "125 na salitang N5 ayon sa paksa: may tunog, flashcards at pagbigkas gamit ang mic.",
};

export default function Page() {
  return <Bokabularyo />;
}
