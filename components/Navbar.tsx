"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[padding,background-color,border-color] duration-300 ${
        compact || open
          ? "border-white/10 bg-navy/95 py-2 backdrop-blur-sm"
          : "border-transparent bg-navy/70 py-4"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-white" onClick={() => setOpen(false)}>
          <span
            className="flex h-9 w-9 items-center justify-center border border-teal/50 font-mono text-xs tracking-wider text-teal-soft"
            aria-hidden="true"
          >
            SP
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-wide">
              {SITE.name}
            </span>
            <span className="hidden text-[11px] text-white/60 sm:block">
              {SITE.title}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={SITE.resumePath}
            download={SITE.resumeDownloadName}
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3 py-2 text-sm text-white transition-colors hover:border-white/40 hover:bg-white/10"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-navy px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block px-2 py-3 text-base text-white/85"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE.resumePath}
                download={SITE.resumeDownloadName}
                className="mt-2 inline-flex items-center gap-2 border border-white/20 px-3 py-2 text-sm text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
