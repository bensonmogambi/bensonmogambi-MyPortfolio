import { nav } from "./data/content";
import { useActiveSection, useRevealOnScroll } from "./hooks";
import Spotlight from "./components/Spotlight";
import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const sectionIds = nav.map((n) => n.id);

export default function App() {
  const active = useActiveSection(sectionIds);
  useRevealOnScroll();

  return (
    <>
      <a
        href="#content"
        className="sr-only z-50 rounded-md bg-mint px-4 py-2 font-semibold text-on-mint focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Spotlight />
      <div className="relative z-10 mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-20">
        <div className="lg:flex lg:justify-between lg:gap-12">
          <Sidebar active={active} />
          <main id="content" tabIndex={-1} className="pt-20 outline-none lg:w-[54%] lg:py-24">
            <About />
            <Experience />
            <Projects />
            <Contact />
          </main>
        </div>
      </div>
    </>
  );
}
