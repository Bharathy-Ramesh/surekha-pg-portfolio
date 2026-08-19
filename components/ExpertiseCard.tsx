import { Activity, ClipboardCheck, Cpu, Monitor } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { FadeIn } from "@/components/FadeIn";
import { expertiseAreas } from "@/data/expertise";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const icons: Record<(typeof expertiseAreas)[number]["icon"], IconComponent> = {
  cpu: Cpu,
  monitor: Monitor,
  activity: Activity,
  clipboard: ClipboardCheck,
};

export function ExpertiseCard({
  title,
  icon,
  items,
  index,
}: {
  title: string;
  icon: (typeof expertiseAreas)[number]["icon"];
  items: readonly string[];
  index: number;
}) {
  const Icon = icons[icon];

  return (
    <FadeIn delay={index * 0.06}>
      <article className="h-full border border-line bg-paper-raised p-6 transition-colors hover:border-blue/40">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-line bg-paper text-blue">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-semibold text-navy">{title}</h3>
        </div>
        <ul className="mt-5 space-y-2">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 bg-teal" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </FadeIn>
  );
}
