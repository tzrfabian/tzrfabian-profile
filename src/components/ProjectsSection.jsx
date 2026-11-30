"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ProjectsList = dynamic(() => import("./ProjectsList"), {
  loading: () => (
    <p className="mx-auto max-w-2xl py-8 text-center text-gray-400" role="status">
      Loading projects…
    </p>
  ),
});

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      const timeoutId = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-slate-700/70 px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 max-w-2xl">
          <h2
            id="projects-heading"
            className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl"
          >
            Projects
          </h2>
          <p className="mt-3 text-gray-400">
            A selection of things I’ve built, from learning tools to mobile apps.
          </p>
        </header>
        {shouldLoad && <ProjectsList />}
      </div>
    </section>
  );
}
