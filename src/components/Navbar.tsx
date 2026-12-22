"use client";

import { nav, site } from "@/data/content";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ThemeToggle } from "./ui/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="masthead"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <nav className="wrap navigation" aria-label="Primary">
        <Link
          href="/"
          aria-label={site.name + " home"}
          className="brand"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/sk-logo.png"
            alt=""
            width={48}
            height={48}
            className="brand-logo"
            priority
          />
        </Link>
        <button
          ref={trigger}
          type="button"
          className="menu-trigger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="main-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul id="main-links" className={open ? "nav-links expanded" : "nav-links"}>
          {nav
            .filter((item) => item.href !== "/contact")
            .map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href + "/"))
                      ? "page"
                      : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
        </ul>
        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/contact" className="action ink" onClick={() => setOpen(false)}>
            Get in touch <ArrowUpRight size={16} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
