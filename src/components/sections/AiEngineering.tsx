import { AI_PRACTICE, AI_PROJECTS } from "@/lib/data";

export function AiEngineering() {
  return (
    <section
      id="ai"
      className="py-24 sm:py-32 relative bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] transition-colors duration-300"
      aria-labelledby="ai-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="section-tag">
            <span>02</span>
            <span>—</span>
            <span>AI Engineering</span>
          </div>
          <h2 id="ai-heading" className="section-title mb-6">
            Putting language models to work,{" "}
            <span className="section-serif-accent">with limits.</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
            I build the software around the model: typed outputs, permission checks, spending caps
            and a person who approves the result.
          </p>
        </div>

        {AI_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-10 border-t border-[var(--border-medium)]"
          >
            <div className="lg:col-span-5">
              <p className="font-telemetry text-xs text-[var(--text-secondary)] mb-3">
                {project.kicker}
              </p>
              <h3 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
                {project.description}
              </p>
              <p className="font-telemetry text-xs text-[var(--text-primary)] leading-relaxed mb-4">
                {project.techStack.join(" / ")}
              </p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--text-primary)]">Status:</strong> {project.status}
              </p>
            </div>

            <ol className="lg:col-span-7">
              {project.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.5rem_1fr] py-4 first:pt-0 border-b border-[var(--border-subtle)] last:border-b-0"
                >
                  <span
                    className="font-telemetry text-xs font-bold text-[var(--accent)] pt-1"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-base text-[var(--text-primary)] mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        ))}

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pt-10 border-t border-[var(--border-medium)]">
          {AI_PRACTICE.map((item) => (
            <div key={item.title}>
              <dt className="font-bold text-base text-[var(--text-primary)] mb-2">{item.title}</dt>
              <dd className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
