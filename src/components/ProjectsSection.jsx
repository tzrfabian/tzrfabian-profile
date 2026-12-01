"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

function ProjectsLoading() {
  return (
    <div
      className="max-w-3xl space-y-5"
      role="status"
      aria-label="Loading projects"
      aria-busy="true"
    >
      <span className="sr-only">Loading projects…</span>
      {[1, 2, 3, 4].map((project) => (
        <div
          key={project}
          aria-hidden="true"
          className="animate-pulse rounded-xl border border-slate-700 bg-slate-800/80 p-4 motion-reduce:animate-none sm:p-5"
        >
          <div className="aspect-video rounded-lg bg-slate-700" />
          <div className="mt-5 h-6 w-2/5 rounded bg-slate-700" />
          <div className="mt-3 h-4 w-full rounded bg-slate-700/80" />
          <div className="mt-2 h-4 w-4/5 rounded bg-slate-700/80" />
          <div className="mt-4 h-4 w-3/5 rounded bg-slate-700/60" />
          <div className="mt-5 flex gap-3">
            <div className="h-11 w-28 rounded-md border border-slate-700 bg-slate-700/70" />
            <div className="h-11 w-28 rounded-md border border-slate-700 bg-slate-700/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

const ProjectsList = dynamic(() => import("./ProjectsList"), {
  loading: () => <ProjectsLoading />,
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
            A collection of my personal projects, for trying out new technologies, learning new skills, and building things I find interesting.
          </p>
        </header>
        {shouldLoad && <ProjectsList />}
      </div>
    </section>
  );
}
