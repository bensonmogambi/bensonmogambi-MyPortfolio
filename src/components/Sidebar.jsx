import { profile, contact, nav } from "../data/content";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "./Icons";

export function SocialLinks({ className = "" }) {
  const links = [
    contact.github && { href: contact.github, label: "GitHub", Icon: GitHubIcon },
    contact.linkedin && { href: contact.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    contact.whatsapp && { href: `https://wa.me/${contact.whatsapp}`, label: "WhatsApp", Icon: WhatsAppIcon },
    contact.email && { href: `mailto:${contact.email}`, label: "Email", Icon: MailIcon },
  ].filter(Boolean);

  return (
    <ul className={`flex items-center gap-5 ${className}`} aria-label="Social links">
      {links.map(({ href, label, Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              className="block rounded-md p-1 text-muted transition-colors hover:text-accent"
              {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            >
              <span className="sr-only">
                {label}
                {external ? " (opens in a new tab)" : ""}
              </span>
              <Icon className="size-6" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function Sidebar({ active }) {
  return (
    <header className="relative z-10 pt-14 md:pt-20 lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:min-h-dvh lg:w-[46%] lg:flex-col lg:justify-between lg:gap-6 lg:py-24 short:py-12 tiny:py-8">
      <div>
        <img
          src={profile.photo}
          alt={profile.photoAlt}
          width="72"
          height="72"
          decoding="async"
          fetchPriority="high"
          className="size-[72px] rounded-full object-cover ring-1 ring-line ring-offset-4 ring-offset-bg short:size-14 tiny:hidden"
        />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-fg sm:text-5xl short:mt-4 short:text-[2.75rem] tiny:mt-0">
          <a href="/" className="rounded-md">
            {profile.name}
          </a>
        </h1>
        <p className="mt-3 font-display text-lg font-medium tracking-tight text-fg sm:text-xl short:mt-2">
          {profile.title}
        </p>
        <p className="mt-4 max-w-xs leading-relaxed text-muted short:mt-3">{profile.pitch}</p>

        <p className="mt-6 inline-flex items-center short:mt-4 gap-2.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-mint" />
          </span>
          Open to work · {profile.location}
        </p>

        <nav aria-label="Sections" className="mt-14 hidden lg:block short:mt-8 tiny:mt-5">
          <ul className="w-max space-y-1">
            {nav.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className="group flex items-center gap-4 rounded-md py-2.5 short:py-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-px transition-all duration-300 group-hover:w-16 group-hover:bg-accent ${
                        isActive ? "w-16 bg-accent" : "w-8 bg-subtle"
                      }`}
                    />
                    <span
                      className={`font-mono text-xs font-semibold uppercase tracking-[0.2em] transition-colors group-hover:text-accent ${
                        isActive ? "text-accent" : "text-subtle"
                      }`}
                    >
                      {label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <SocialLinks className="mt-8 lg:mt-0" />
    </header>
  );
}
