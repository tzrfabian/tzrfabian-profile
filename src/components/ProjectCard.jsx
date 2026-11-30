import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <article className="my-5 overflow-hidden rounded-xl border border-slate-700 bg-slate-800/80 p-4 transition-colors duration-200 hover:border-emerald-400/70 sm:p-5">
      <div className="relative mb-4 aspect-video overflow-hidden rounded-lg bg-slate-700">
        {project.thumbnail && project.thumbnail.trim() !== "" ? (
          <Image
            src={project.thumbnail}
            alt={`${project.name} thumbnail`}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
            loading="lazy"
            decoding="async"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-sm text-gray-300">Project image coming soon</span>
          </div>
        )}
      </div>
      <h3 className="text-xl font-semibold text-slate-100 sm:text-2xl">
        {project.name}
      </h3>
      <p className="mt-2 leading-relaxed text-gray-300">
        {project.description || "No description available"}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-gray-400">
        <span className="font-medium text-gray-300">Tech stack: </span>
        {project.techStack.join(', ')}
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href={project.repository}
          className="inline-flex min-h-11 items-center rounded-md border border-slate-600 px-3 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-300 hover:text-emerald-200"
        >
          Repository
        </Link>
        {project.deployLink ? (
          <Link
            href={project.deployLink}
            className="inline-flex min-h-11 items-center rounded-md border border-slate-600 px-3 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-300 hover:text-emerald-200"
          >
            Live version
          </Link>
        ) : (
          <p className="flex min-h-11 items-center text-sm text-gray-500">
            No live version yet
          </p>
        )}
      </div>
    </article>
  );
}
