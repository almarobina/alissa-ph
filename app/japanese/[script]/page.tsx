import { notFound } from "next/navigation";
import Lesson from "@/components/Lesson";
import { SCRIPTS, type Script } from "@/data/kana";

export function generateStaticParams() {
  return SCRIPTS.map((script) => ({ script }));
}

export default async function Page({ params }: { params: Promise<{ script: string }> }) {
  const { script } = await params;
  if (!SCRIPTS.includes(script as Script)) notFound();
  return <Lesson script={script as Script} />;
}
