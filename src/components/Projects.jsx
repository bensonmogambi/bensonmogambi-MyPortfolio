import { featured, projects, contact } from "../data/content";
import Section from "./Section";
import { TagList } from "./Tag";
import { ArrowUpRight, ArrowRight, GitHubIcon } from "./Icons";

function ExternalLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Step({ n, title, children }) {
  return (
    <li className="relative sm:pl-12">
      <h4 className="flex items-center gap-3 font-display text-base font-semibold">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line font-mono text-[11px] text-accent sm:absolute sm:left-0 sm:top-0"
        >
          {n}
        </span>
        {title}
      </h4>
      <div className="mt-3">{children}</div>
    </li>
  );
}

function CaseStudy() {
  const f = featured;
  return (
    <article aria-labelledby="featured-title" className="card reveal p-6 sm:p-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Featured case study
      </p>
      <h3 id="featured-title" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
        {f.name}
        {f.aka && (
          <span className="mt-1 block font-sans text-sm font-normal tracking-normal text-subtle sm:ml-2 sm:mt-0 sm:inline sm:align-middle">
            also called {f.aka}
          </span>
        )}
      </h3>
      <p className="mt-3 leading-relaxed text-muted">{f.tagline}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <ExternalLink
          href={f.demo}
          className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-sm font-semibold text-on-mint transition-transform hover:-translate-y-0.5"
        >
          Live demo
          <ArrowUpRight />
        </ExternalLink>
        {f.repo && (
          <ExternalLink
            href={f.repo}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <GitHubIcon className="size-4" />
            Source
          </ExternalLink>
        )}
        <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-mint" />
          In daily production
        </span>
      </div>

      {/* Problem → What I built → Result */}
      <p
        aria-hidden="true"
        className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-subtle"
      >
        <span>Problem</span>
        <ArrowRight className="size-3.5 text-accent" />
        <span>What I built</span>
        <ArrowRight className="size-3.5 text-accent" />
        <span>Result</span>
      </p>

      <ol className="mt-6 space-y-10">
        <Step n="01" title="Problem">
          <p className="leading-relaxed text-muted">{f.problem}</p>
        </Step>

        <Step n="02" title="What I built">
          <figure className="rounded-xl border border-dashed border-line p-4">
            <figcaption className="font-mono text-[11px] uppercase tracking-[0.15em] text-subtle">
              How a sale travels
            </figcaption>
            <ol className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-xs">
              {f.flow.map((stage, i) => (
                <li key={stage} className="flex items-center gap-1.5">
                  <span className="rounded-md border border-line bg-bg px-2 py-1 font-medium text-fg">
                    {stage}
                  </span>
                  {i < f.flow.length - 1 && <ArrowRight className="size-3.5 shrink-0 text-accent" />}
                </li>
              ))}
            </ol>
          </figure>

          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {f.built.map((b) => (
              <li key={b.title} className="rounded-xl border border-line p-4">
                <p className="text-sm font-semibold text-fg">{b.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.text}</p>
              </li>
            ))}
          </ul>
        </Step>

        <Step n="03" title="Result">
          <p className="border-l-2 border-mint pl-4 leading-relaxed text-fg">{f.result}</p>
        </Step>
      </ol>

      <TagList items={f.stack} className="mt-10 border-t border-line pt-6" />
    </article>
  );
}

function ProjectCard({ p }) {
  const primary = p.live || p.repo;
  return (
    <li className="card reveal p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h4 className="text-base font-semibold sm:text-lg">
          {primary ? (
            <ExternalLink href={primary} className="stretched-link inline-flex items-center gap-1.5 hover:text-accent">
              {p.name}
              {p.live ? (
                <ArrowUpRight />
              ) : (
                <>
                  <GitHubIcon className="size-4 text-subtle" />
                  <span className="sr-only"> source code on GitHub</span>
                </>
              )}
            </ExternalLink>
          ) : (
            p.name
          )}
        </h4>
        {p.status && (
          <span className="rounded-full border border-accent/40 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            {p.status}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
      <TagList items={p.tags} className="mt-4" />
      {p.live && p.repo && (
        <p className="relative z-10 mt-4 text-sm">
          <ExternalLink href={p.repo} className="link inline-flex items-center gap-1.5">
            <GitHubIcon className="size-4" /> Source
          </ExternalLink>
        </p>
      )}
    </li>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <CaseStudy />

      <h3 className="reveal mt-16 text-lg font-semibold tracking-tight">More client work</h3>
      <ul className="mt-6 space-y-5">
        {projects.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </ul>

      {contact.github && (
        <p className="mt-10">
          <ExternalLink href={contact.github} className="link inline-flex items-center gap-1.5">
            More on GitHub
            <ArrowUpRight />
          </ExternalLink>
        </p>
      )}
    </Section>
  );
}
