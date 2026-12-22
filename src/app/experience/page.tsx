import { Experience } from "@/components/sections/Experience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Sadanand Konapur’s experience as a Full Stack Developer Intern at BBetter, Core Member of AWS Cloud Club at MLRITM, and Logistics Team Member at the GeeksforGeeks Campus Chapter.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <Experience />;
}
