import { Resume } from "@/components/sections/Resume";
import { site } from "@/data/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Résumé — Full Stack Developer",
  description:
    "Résumé of Sadanand Konapur, Full Stack Developer in Hyderabad. Experience at BBetter, HireDesk, AI Voice Assistant, skills, and education. Download the PDF.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `Résumé · ${site.name}`,
    description:
      "Full Stack Developer résumé covering experience, projects, technical skills, and education.",
    url: "/resume",
  },
};

export default function ResumePage() {
  return <Resume />;
}
