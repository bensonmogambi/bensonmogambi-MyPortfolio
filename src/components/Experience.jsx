import { useId, useState } from "react";
import { experience, education, contact } from "../data/content";
import Section from "./Section";
import { TagList } from "./Tag";
import { ChevronDown, ArrowUpRight } from "./Icons";

function ExperienceCard({ job, current, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const uid = useId();
  const btnId = `${uid}-btn`;
  const panelId = `${uid}-panel`;

  return (
    <li className="relative pl-8 sm:pl-10">
      {/* timeline dot */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-7 size-[15px] rounded-full border-[3px] border-bg ${
          current ? "bg-mint shadow-[0_0_0_4px_color-mix(in_srgb,var(--mint)_22%,transparent)]" : "bg-line"
        }`}
      />

      <div className="card p-5 sm:p-6">
        {job.period && (
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">{job.period}</p>
        )}
        <h3 className="mt-1 pr-8 text-base font-semibold leading-snug sm:text-lg">
          <button
            id={btnId}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
            className="stretched text-left"
          >
            {job.role} <span className="text-subtle">·</span>{" "}
            <span className="text-accent">{job.org}</span>
          </button>
        </h3>
        <span
          aria-hidden="true"
          className={`absolute right-5 top-6 text-subtle transition-transform duration-300 sm:right-6 ${
            open ? "rotate-180 text-accent" : ""
          }`}
        >
          <ChevronDown className="size-5" />
        </span>

        <p className="mt-2 text-sm leading-relaxed text-muted">{job.summary}</p>

        <div
          id={panelId}
          role="region"
          aria-labelledby={btnId}
          className="expander"
          data-open={open}
          inert={!open}
        >
          <div>
            <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm leading-relaxed text-muted">
              {job.details.map((d) => (
                <li key={d} className="relative pl-5">
                  <span aria-hidden="true" className="absolute left-0 top-[0.6em] h-px w-2.5 bg-accent" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <TagList items={job.tags} className="mt-4" />
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-5">
        <span aria-hidden="true" className="absolute bottom-6 left-[7px] top-8 w-px bg-line" />
        {experience.map((job, i) => (
          <ExperienceCard
            key={`${job.role}-${job.org}`}
            job={job}
            current={/present/i.test(job.period)}
            defaultOpen={i === 0}
          />
        ))}
      </ol>

      {contact.cv && (
        <p className="mt-10">
          <a href={contact.cv} className="link inline-flex items-center gap-1.5" target="_blank" rel="noreferrer noopener">
            View full CV
            <ArrowUpRight />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>
      )}

      <div className="reveal mt-16">
        <h3 className="text-lg font-semibold tracking-tight">Education</h3>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {education.map((e) => (
            <li key={e.course} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
              <div className="min-w-0 flex-1 basis-64">
                <p className="font-medium text-fg">{e.course}</p>
                <p className="text-sm text-muted">
                  {e.school}
                  {e.period && <span className="text-subtle"> · {e.period}</span>}
                </p>
                {e.note && <p className="mt-2 text-sm leading-relaxed text-muted">{e.note}</p>}
              </div>
              {e.status && (
                <span className="rounded-full border border-accent/40 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  {e.status}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
