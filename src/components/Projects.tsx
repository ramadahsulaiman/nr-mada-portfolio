import { projects } from "@/data/profile";

export default function Projects() {
  return (
    <section>
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-primary">
          Selected work
        </p>

        <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
          Projects<span className="text-primary">.</span>
        </h2>

        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-muted">
          Web-based systems I have developed, maintained and supported for
          government and public sector clients.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col rounded-2xl border border-line-soft bg-white/60 p-6 transition-colors hover:border-primary"
            >
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                {project.period}
              </p>

              <h3 className="mt-3 text-xl font-bold leading-snug text-foreground">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{project.sector}</p>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-strong">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-soft-green px-3 py-1 text-xs font-semibold text-primary-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
