import { about, now, skills } from "../data/content";
import Section from "./Section";
import Receipt from "./Receipt";

export default function About() {
  return (
    <Section id="about" title="About">
      {/* Text and receipt sit side by side wherever the column is wide enough;
          on 1024–1279px screens the two-column page layout leaves too little room, so they stack. */}
      <div className="grid items-start gap-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10 lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto]">
        <div className="reveal">
          {about.map((p) => (
            <p key={p} className="mb-4 leading-relaxed text-muted [&:first-child]:text-fg">
              {p}
            </p>
          ))}

          <dl className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
            {now.map(({ label, text }) => (
              <div key={label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3">
                <dt className="font-mono text-xs uppercase leading-6 tracking-[0.15em] text-subtle">
                  {label}
                </dt>
                <dd className="leading-6 text-fg">{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal sm:w-[260px] lg:w-auto xl:w-[260px]">
          <Receipt />
        </div>
      </div>

      <div className="reveal mt-16">
        <h3 className="text-lg font-semibold tracking-tight">Skills</h3>
        <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                {group}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-line px-2.5 py-1 text-[13px] leading-5 text-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
