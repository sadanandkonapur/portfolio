import { Skills } from "@/components/sections/Skills";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Sadanand Konapur’s technical skills: Python, JavaScript, TypeScript, Next.js, React, REST APIs, LangChain, LLM integration, SQL, MongoDB, Supabase, Git, and AWS Fundamentals.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return <Skills />;
}
