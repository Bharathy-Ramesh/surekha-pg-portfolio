import { FadeIn } from "@/components/FadeIn";
import { skillCategories } from "@/data/skills";

export function SkillsGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {skillCategories.map((category, index) => (
        <FadeIn key={category.title} delay={index * 0.05}>
          <section className="h-full border border-line bg-paper-raised p-6">
            <h3 className="text-lg font-semibold text-navy">{category.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="border border-line bg-paper px-3 py-1.5 text-sm text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>
      ))}
    </div>
  );
}
