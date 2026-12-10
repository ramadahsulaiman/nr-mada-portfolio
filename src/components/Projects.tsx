import { ArrowUpRight, Lock } from "lucide-react";
import { clientProjects, personalProjects, type Project } from "@/data/profile";

function ProjectCard({ project, nda }: { project: Project; nda?: boolean }) {
  return (
    /*
      Full-width row card. On md+ the content sits side by side
      (identity on the left, details on the right) so each card stays short.
    */
    <article className="rounded-2xl border border-line-soft bg-white/60 px-6 py-[18px] transition-colors hover:border-primary md:grid md:grid-cols-[260px_1fr] md:gap-8">
      {/* Left: identity */}
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary">
            {project.period}
          </p>

          {nda && (
            <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-sm font-semibold text-muted">
              <Lock aria-hidden="true" className="h-3 w-3" />
              NDA
            </span>
          )}
        </div>

        <h3 className="mt-2 text-xl font-bold leading-snug text-foreground">
          {project.name}
        </h3>
        <p className="mt-1 text-base text-muted">{project.sector}</p>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-primary px-5 py-2.5 text-base font-bold text-white transition-colors hover:bg-primary-dark"
          >
            {project.linkLabel ?? "View project"}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>

      {/* Right: details */}
      <div className="mt-4 flex flex-col md:mt-0 md:border-l md:border-line-soft md:pl-8">
        <p className="text-base leading-relaxed text-muted-strong">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-soft-green px-3 py-1 text-sm font-semibold text-primary-dark"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function GroupHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="max-w-3xl">
      <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
        {title}
      </h3>
      <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>
    </div>
  );
}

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
          Systems I have built and supported for clients, and projects I
          create on my own.
        </p>

        {/* Client work (NDA) */}
        <div className="mt-12">
          <GroupHeading
            title="Client Work"
            intro="Web-based systems developed, maintained and supported for government and public sector clients. Details are kept general under confidentiality agreements."
          />
          <div className="mt-6 flex flex-col gap-4">
            {clientProjects.map((project) => (
              <ProjectCard key={project.name} project={project} nda />
            ))}
          </div>
        </div>

        {/* Personal projects */}
        {personalProjects.length > 0 && (
          <div className="mt-8">
            <GroupHeading
              title="Personal Projects"
              intro="Things I build on my own, including no-code tools. Open them to see how they work."
            />
            <div className="mt-6 flex flex-col gap-4">
              {personalProjects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
