import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sadanand Konapur, a Full Stack Developer and B.Tech Computer Science Engineering (AI & ML) student at MLRITM in Hyderabad.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <About />
      <Education />
    </>
  );
}
