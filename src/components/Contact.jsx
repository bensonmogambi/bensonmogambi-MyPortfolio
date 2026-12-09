import { useState } from "react";
import { contact, profile } from "../data/content";
import Section from "./Section";
import { MailIcon, DownloadIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon, ArrowUpRight } from "./Icons";

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-subtle transition-colors hover:text-accent"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}

export default function Contact() {
  const links = [
    contact.linkedin && { href: contact.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    contact.github && { href: contact.github, label: "GitHub", Icon: GitHubIcon },
    contact.whatsapp && { href: `https://wa.me/${contact.whatsapp}`, label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter(Boolean);
  // A file in /public downloads directly; an external link (e.g. Google Docs) opens in a new tab.
  const cvIsLocal = contact.cv?.startsWith("/");

  return (
    <Section id="contact" title="Contact" className="lg:mb-24">
      <div className="reveal">
        <p className="max-w-lg font-display text-2xl font-medium leading-snug tracking-tight text-fg sm:text-3xl">
          {contact.blurb}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 text-sm font-semibold text-on-mint transition-transform hover:-translate-y-0.5"
            >
              <MailIcon className="size-4" />
              Email me
            </a>
          )}
          {contact.cv && (
            <a
              href={contact.cv}
              download={cvIsLocal ? "" : undefined}
              target={cvIsLocal ? undefined : "_blank"}
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {cvIsLocal ? <DownloadIcon /> : <ArrowUpRight />}
              {cvIsLocal ? "Download CV" : "View CV"}
              {!cvIsLocal && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          )}
          {contact.email && <CopyEmail email={contact.email} />}
        </div>

        {contact.email && (
          <p className="mt-6 text-sm text-muted">
            Or write to{" "}
            <a href={`mailto:${contact.email}`} className="link">
              {contact.email}
            </a>
          </p>
        )}

        {links.length > 0 && (
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {links.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="card group flex items-center gap-3 px-4 py-3.5"
                >
                  <Icon className="size-5 text-muted transition-colors group-hover:text-accent" />
                  <span className="font-medium">{label}</span>
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight className="ml-auto size-4 text-subtle transition-colors group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="mt-24 border-t border-line pt-6 text-xs leading-relaxed text-subtle">
        <p>
          Designed and built by {profile.name} in {profile.location}. React, Vite and Tailwind CSS,
          set in Space Grotesk and Inter.
        </p>
        <p className="mt-1" suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </Section>
  );
}
