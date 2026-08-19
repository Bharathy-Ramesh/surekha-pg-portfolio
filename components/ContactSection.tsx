import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export function ContactSection({ offsetNav = false }: { offsetNav?: boolean }) {
  return (
    <section
      id="contact"
      className={`flex-1 bg-navy py-16 text-white sm:py-20 ${offsetNav ? "pt-28 sm:pt-32" : ""}`}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-[0.22em] text-teal-soft uppercase">
          Contact
        </p>
        {offsetNav ? (
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Get in touch
          </h1>
        ) : (
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Get in touch
          </h2>
        )}
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
          For roles in control systems, DCS, HMI, industrial automation, or process
          simulation, reach out by email, phone, or LinkedIn.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          <li className="border border-white/15 bg-white/5 p-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-teal-soft uppercase">
              Location
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-soft" aria-hidden="true" />
              {SITE.location}
            </p>
          </li>
          <li className="border border-white/15 bg-white/5 p-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-teal-soft uppercase">
              Phone
            </p>
            <a
              href={SITE.phoneHref}
              className="mt-2 flex items-start gap-2 text-sm hover:underline"
            >
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-soft" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </li>
          <li className="border border-white/15 bg-white/5 p-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-teal-soft uppercase">
              Email
            </p>
            <a
              href={SITE.emailMailto}
              className="mt-2 flex items-start gap-2 break-all text-sm hover:underline"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-soft" aria-hidden="true" />
              {SITE.emailDisplay}
            </a>
          </li>
          <li className="border border-white/15 bg-white/5 p-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-teal-soft uppercase">
              LinkedIn
            </p>
            <a
              href={SITE.linkedinUrl}
              className="mt-2 flex items-start gap-2 break-all text-sm hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-teal-soft"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.48h4.56V23H.22zM8.34 8.48h4.37v1.98h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.47 3.04 5.47 7v7.92h-4.56v-7.02c0-1.68-.03-3.84-2.34-3.84-2.34 0-2.7 1.83-2.7 3.72V23H8.34z" />
              </svg>
              {SITE.linkedinLabel}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
