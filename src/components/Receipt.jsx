import { useEffect, useState } from "react";
import { receipt } from "../data/content";
import { useInView, usePrefersReducedMotion } from "../hooks";
import { ReplayIcon } from "./Icons";

const PRINT_MS = 3150; // feed (2.6s) + stamp (delay 2.75s + 0.32s)

function today() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/**
 * A thermal receipt that "prints" the tech stack when it scrolls into view.
 * The paper has a fixed size and only moves with transform, so it never
 * shifts the layout around it.
 */
export default function Receipt() {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.35 });
  const [state, setState] = useState("idle"); // idle | printing | printed
  const [run, setRun] = useState(0);
  const [date, setDate] = useState("--/--/----");
  useEffect(() => setDate(today()), []);

  useEffect(() => {
    if (reduced) {
      setState("printed");
      return;
    }
    if (!inView) return;
    setState("printing");
    const t = setTimeout(() => setState("printed"), PRINT_MS);
    return () => clearTimeout(t);
  }, [inView, reduced, run]);

  const reprint = () => {
    setState("idle");
    // restart on the next frame so the CSS animation runs again
    requestAnimationFrame(() => setRun((r) => r + 1));
  };

  const stateClass = state === "printing" ? "is-printing" : state === "printed" ? "is-printed" : "";

  return (
    <figure ref={ref} className={`relative mx-auto w-full max-w-[272px] ${stateClass}`}>
      <figcaption className="sr-only">
        A receipt listing my tech stack, ending with the total: shipped.
      </figcaption>

      {/* Printer */}
      <div className="printer relative z-10 flex h-9 items-center gap-2 rounded-xl px-3.5" aria-hidden="true">
        <span className="printer-led size-1.5 rounded-full" />
        <span className="font-mono text-[9px] tracking-[0.25em] text-[#8a8a8a]">POS-80</span>
        <span className="printer-slot absolute inset-x-4 -bottom-[3px] h-1.5 rounded-full" />
      </div>

      {/* Paper, clipped by the printer slot */}
      <div className="-mt-px overflow-hidden px-5">
        <div key={run} className="receipt-paper px-4 pt-5 font-mono text-[11.5px] leading-[1.6]">
          <div className="text-center">
            <p className="text-[13px] font-bold tracking-[0.12em]">{receipt.header}</p>
            <p className="tracking-[0.1em] opacity-70">{receipt.subheader}</p>
            <p className="mt-1 opacity-70">
              <span>DATE {date}</span>
              <span aria-hidden="true"> · </span>
              <span>NO. 0001</span>
            </p>
          </div>

          <div className="my-3 border-t border-dashed border-ink/40" />

          <ul>
            {receipt.items.map((item) => (
              <li key={item.name} className="flex items-baseline gap-1.5">
                <span className="shrink-0">{item.name}</span>
                <span aria-hidden="true" className="min-w-2 flex-1 translate-y-[-3px] border-b border-dotted border-ink/35" />
                <span className="shrink-0 opacity-70">{item.code}</span>
              </li>
            ))}
          </ul>

          <div className="my-3 border-t border-dashed border-ink/40" />

          <p className="flex items-center justify-between text-[13px] font-bold">
            <span>TOTAL:</span>
            <span className="stamp inline-block rounded-[3px] border-2 border-ink bg-mint px-2 py-0.5 tracking-[0.14em]">
              {receipt.total}
            </span>
          </p>

          <div className="my-3 border-t border-dashed border-ink/40" />

          <div className="barcode mx-auto h-9 w-[85%]" aria-hidden="true" />
          <p className="mt-2 text-center text-[11px] tracking-[0.16em] opacity-70">{receipt.footer}</p>
        </div>
      </div>

      {!reduced && (
        <button
          type="button"
          onClick={reprint}
          disabled={state === "printing"}
          className="mx-auto mt-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-subtle transition-colors hover:text-accent disabled:opacity-40"
        >
          <ReplayIcon />
          Reprint
        </button>
      )}
    </figure>
  );
}
