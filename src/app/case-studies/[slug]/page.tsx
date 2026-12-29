import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CASE_STUDIES } from "@/constants/site";
import CaseStudyDetail from "@/components/sections/CaseStudyDetail";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = CASE_STUDIES.find((c) => c.slug === params.slug);
  if (!cs) return { title: "Not Found | Minar" };
  return {
    title: `${cs.industry} Case Study | Minar`,
    description: `How we solved ${cs.problem.toLowerCase()} and achieved ${cs.result}.`,
  };
}

export default function CaseStudyPage({ params }: Props) {
  const cs = CASE_STUDIES.find((c) => c.slug === params.slug);
  if (!cs) notFound();
  return <CaseStudyDetail cs={cs} />;
}
