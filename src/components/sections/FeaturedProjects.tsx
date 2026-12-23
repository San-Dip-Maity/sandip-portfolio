"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { ExternalLink, Github, Plus } from "lucide-react";

export function FeaturedProjects() {
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 relative bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] transition-colors duration-300"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="section-tag">
            <span>03</span>
            <span>—</span>
            <span>Selected work</span>
          </div>
          <h2 id="projects-heading" className="section-title">
            Three products I built,{" "}
            <span className="section-serif-accent">and the work I do for clients.</span>
          </h2>
        </div>

        {/* Folding gallery: a row on desktop, a stack on smaller screens */}
        <div className="flex flex-col lg:flex-row gap-3.5 lg:min-h-[640px]">
          {PROJECTS.map((project) =>
            project.id === activeProjectId ? (
              <OpenProject key={project.id} project={project} />
            ) : (
              <button
                key={project.id}
                type="button"
                aria-expanded={false}
                onClick={() => setActiveProjectId(project.id)}
                className="group rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer flex items-center justify-between gap-4 p-5 text-left lg:w-16 lg:shrink-0 lg:flex-col lg:px-2 lg:py-8"
              >
                <span className="font-telemetry text-xs font-semibold text-[var(--text-secondary)]">
                  {project.index}
                </span>
                <span className="flex-1 lg:flex-none font-bold text-base lg:text-sm tracking-tight text-[var(--text-primary)] lg:[writing-mode:vertical-rl] lg:rotate-180">
                  {project.title}
                </span>
                <Plus className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              </button>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function OpenProject({ project }: { project: ProjectItem }) {
  return (
    <article className="lg:flex-1 min-w-0 rounded-3xl border border-[var(--border-accent)] bg-[var(--bg-card)] p-5 sm:p-8">
      <p className="font-telemetry text-xs text-[var(--text-secondary)] mb-2">
        <span className="text-[var(--accent)] font-bold">{project.index}</span> {project.kicker},{" "}
        {project.period}
      </p>
      <h3 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-3 leading-tight">
        {project.title}
      </h3>

      <div className={project.image ? "grid grid-cols-1 xl:grid-cols-2 gap-x-8 mb-6" : "max-w-3xl"}>
        <div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
            {project.description}
          </p>

          <dl className="space-y-4 mb-6">
            {project.decisions.map((decision) => (
              <div key={decision.title} className="border-t border-[var(--border-subtle)] pt-3">
                <dt className="font-bold text-sm text-[var(--text-primary)] mb-1">{decision.title}</dt>
                <dd className="text-sm text-[var(--text-secondary)] leading-relaxed">{decision.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        {project.image && (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1440}
            height={900}
            className="w-full h-auto rounded-xl border border-[var(--border-subtle)]"
          />
        )}
      </div>

      <p className="font-telemetry text-xs text-[var(--text-primary)] leading-relaxed">
        {project.techStack.join(" / ")}
      </p>
      {project.status && (
        <p className="mt-3 text-xs text-[var(--text-secondary)] leading-relaxed">
          <strong className="text-[var(--text-primary)]">Status:</strong> {project.status}
        </p>
      )}

      {(project.liveUrl || project.githubUrl) && (
        <div className="flex flex-wrap gap-3 mt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--accent)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              {project.liveLabel ?? "Open live app"}
              <span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border-medium)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              View code
              <span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
