"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { experience } from "@/data/experience";

export function Timeline() {
  const reduce = useReducedMotion();

  return (
    <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
      <li>
        <span className="absolute -left-[5px] mt-1.5 h-2.5 w-2.5 bg-blue" aria-hidden="true" />
        <p className="font-mono text-xs tracking-[0.16em] text-blue uppercase">
          {experience.period}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-navy">{experience.role}</h3>
        <p className="text-sm text-muted">
          {experience.company} — {experience.location}
        </p>
      </li>
      {experience.groups.map((group, index) => (
        <motion.li
          key={group.title}
          initial={reduce ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          className="relative"
        >
          <span
            className="absolute -left-[29px] mt-2 h-2 w-2 border border-teal bg-paper sm:-left-[37px]"
            aria-hidden="true"
          />
          <h4 className="text-base font-semibold text-navy">{group.title}</h4>
          <ul className="mt-2 space-y-1">
            {group.items.map((item) => (
              <li key={item} className="text-sm text-muted">
                {group.projectSlug ? (
                  <Link
                    href={`/projects/${group.projectSlug}`}
                    className="text-blue hover:text-blue-bright"
                  >
                    {item}
                  </Link>
                ) : (
                  item
                )}
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </ol>
  );
}
