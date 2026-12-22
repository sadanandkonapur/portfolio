import { Hero } from "@/components/sections/Hero";
import { HomePreview } from "@/components/sections/HomePreview";
import { Faq, RecruiterOverview } from "@/components/sections/Recruiter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomePreview />
      <div className="wrap">
        <RecruiterOverview />
        <Faq />
      </div>
    </>
  );
}
