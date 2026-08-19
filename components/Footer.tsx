import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-navy-soft bg-navy text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-teal-soft">
            {SITE.nameDisplay}
          </p>
          <p className="mt-2 text-sm font-medium">{SITE.title}</p>
          <p className="mt-1 text-sm text-white/65">{SITE.positioningDot}</p>
        </div>
        <div className="text-sm">
          <p className="font-medium">Contact</p>
          <a
            href={SITE.linkedinUrl}
            className="mt-2 block text-white/75 hover:text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href={SITE.emailMailto} className="mt-1 block break-all text-white/75 hover:text-white">
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {SITE.emailDisplay}
            </span>
          </a>
          <a href={SITE.phoneHref} className="mt-1 block text-white/75 hover:text-white">
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE.phoneDisplay}
            </span>
          </a>
        </div>
        <div className="text-sm text-white/65 md:text-right">
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>
          <p className="mt-1">Control Systems • Industrial Automation</p>
          <Link href="/contact" className="mt-2 inline-block text-white/80 hover:text-white">
            Get in touch
          </Link>
        </div>
      </div>
    </footer>
  );
}
