import { ChatLazy } from "@/components/chat/ChatLazy";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  education,
  experience,
  faqs,
  projects,
  site,
  skills,
  summary,
} from "@/data/content";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Full Stack Developer in Hyderabad`,
    template: `%s · ${site.name}`,
  },
  description:
    "Sadanand Konapur is a Full Stack Developer in Hyderabad building web applications, REST API integrations, analytics dashboards, and AI-powered solutions with Python, JavaScript, Next.js, and React. Open to internships and entry-level roles.",
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  category: "portfolio",
  keywords: [
    "Sadanand Konapur",
    "Full Stack Developer",
    "Full Stack Developer Hyderabad",
    "Next.js Developer",
    "React Developer",
    "Python Developer",
    "TypeScript",
    "Supabase",
    "LangChain",
    "AI Voice Assistant",
    "HireDesk",
    "REST API",
    "BBetter",
    "Hyderabad",
    "portfolio",
  ],
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — Full Stack Developer in Hyderabad`,
    description:
      "Web applications, REST API integrations, analytics dashboards, and AI-powered solutions. Open to internships and entry-level roles.",
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Full Stack Developer in Hyderabad`,
    description:
      "Web applications, REST API integrations, analytics dashboards, and AI-powered solutions. Open to internships and entry-level roles.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg?v=sk2", type: "image/svg+xml" },
      { url: "/icon.png?v=sk2", type: "image/png", sizes: "192x192" },
      { url: "/sk-logo.png?v=sk2", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico?v=sk2", sizes: "any" },
    ],
    shortcut: [{ url: "/icon.png?v=sk2", type: "image/png" }],
    apple: [{ url: "/apple-icon.png?v=sk2", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const personId = `${site.url}/#person`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      jobTitle: site.role,
      description: summary,
      url: site.url,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
      sameAs: [
        site.socials.github,
        site.socials.linkedin,
        site.resumeWebsite,
      ],
      worksFor: {
        "@type": "Organization",
        name: experience[0].org,
      },
      hasOccupation: {
        "@type": "Occupation",
        name: site.role,
        occupationLocation: {
          "@type": "City",
          name: "Hyderabad",
        },
        skills: skills.flatMap((group) => [...group.items]).join(", "),
      },
      knowsAbout: skills.flatMap((group) => [...group.items]),
      alumniOf: education.map((item) => ({
        "@type": "CollegeOrUniversity",
        name: item.school.replace(", Hyderabad, India", ""),
      })),
      subjectOf: {
        "@type": "DigitalDocument",
        name: `${site.name} résumé`,
        url: `${site.url}${site.resumePath}`,
        encodingFormat: "application/pdf",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} Portfolio`,
      description: summary,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: `${site.name} — Full Stack Developer`,
      mainEntity: { "@id": personId },
      isPartOf: { "@id": `${site.url}/#website` },
    },
    {
      "@type": "ItemList",
      name: `Projects by ${site.name}`,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: `${site.url}/projects#${project.id}`,
          keywords: project.tags.join(", "),
          creator: { "@id": personId },
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ChatLazy enabled />
        {process.env.VERCEL === "1" && <Analytics />}
        {process.env.VERCEL === "1" && (
          // Microsoft Clarity (heatmaps & session recordings). It loads on the
          // visitor's first scroll, tap, key press or mouse move, not during page
          // load, so it doesn't slow the first paint or set cookies before anyone
          // interacts.
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(){
  var events=["pointerdown","pointermove","keydown","scroll","touchstart","wheel"],loaded=false;
  function load(){
    if(loaded)return;loaded=true;
    events.forEach(function(e){removeEventListener(e,load,{passive:true})});
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zwzez4toza");
  }
  events.forEach(function(e){addEventListener(e,load,{passive:true})});
})();`}
          </Script>
        )}
      </body>
    </html>
  );
}
