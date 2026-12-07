
export default function About() {
  return (
    <section>
      <div className="mx-auto max-w-5xl">

        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-primary">
          Get to know me
        </p>

        <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
          About <span className="text-primary">Me.</span>
        </h2>

        <div className="mt-10 max-w-4xl">
          <p className="text-xl leading-relaxed text-muted-strong md:text-2xl">
            I enjoy turning ideas and business requirements into
            practical digital solutions. My interests include
            system analysis, application development and exploring
            technology to solve real-world problems.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-muted">
            I value clear communication, thoughtful problem-solving
            and continuous learning throughout the development process.
          </p>
        </div>

        <div className="mt-12 grid gap-5 border-t border-line-soft pt-8 sm:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              System Analysis
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Understanding requirements and translating them
              into practical system solutions.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-foreground">
              Development
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Exploring and building applications that address
              user and business needs.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-foreground">
              Continuous Learning
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Keeping up with technology and improving technical
              knowledge.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
