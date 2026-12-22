"use client";

import { footer, site } from "@/data/content";
import { ArrowUpRight, PawPrint } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";

// Only downloaded when someone turns the dog cursor on.
const DogCursor = dynamic(() => import("./DogCursor").then((m) => m.DogCursor), {
  ssr: false,
});

export function Footer() {
  const [dog, setDog] = useState(false);
  return (
    <footer className="wrap footer">
      <div className="flex flex-wrap items-center gap-3">
        <span>
          © {footer.year} {site.name}
        </span>
        <button
          className="pet-toggle motion-reduce:hidden"
          aria-label="Dog cursor"
          title="Toggle dog cursor"
          aria-pressed={dog}
          onClick={() => setDog(!dog)}
        >
          <PawPrint size={16} />
        </button>
      </div>
      <div className="flex flex-wrap gap-6">
        <Link href="/contact">Contact</Link>
        <a href={site.socials.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} />
        </a>
        <a href={site.socials.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={14} />
        </a>
        <Link href={site.resumePage}>
          Résumé <ArrowUpRight size={14} />
        </Link>
        <a
          href={site.resumeDownloadPath}
          download="Sadanand-Konapur-Resume.pdf"
        >
          Download PDF <ArrowUpRight size={14} />
        </a>
      </div>
      {dog && <DogCursor />}
    </footer>
  );
}
