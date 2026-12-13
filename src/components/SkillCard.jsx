import {
  Bot,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  'generative-ai': Bot,
  tools: Wrench,
};

/**
 * Elevated skill category card with category icon, summary, and clean technology chips.
 */
export default function SkillCard({ skill, index = 0 }) {
  const Icon = CATEGORY_ICONS[skill.id] || Code2;

  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
          <Icon size={18} />
        </div>
        <span className="font-mono text-xs text-muted">
          0{index + 1} · {skill.items.length} tools
        </span>
      </div>

      <h3 className="mt-5 font-display text-2xl text-ink">{skill.category}</h3>
      {skill.description && (
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {skill.description}
        </p>
      )}

      <ul
        className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4"
        aria-label={`${skill.category} technologies`}
      >
        {skill.items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors group-hover:border-orange-200 group-hover:bg-white"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
