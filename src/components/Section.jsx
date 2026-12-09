/**
 * A page section. On mobile the heading sticks to the top while you read;
 * on desktop it sits inline as a small label.
 */
export default function Section({ id, title, children, className = "" }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`mb-24 scroll-mt-16 md:mb-32 lg:mb-36 lg:scroll-mt-24 ${className}`}
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-bg/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2
          id={`${id}-heading`}
          className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fg"
        >
          <span aria-hidden="true" className="h-px w-6 bg-accent" />
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
