import { skillGroups } from "@/data/profile";

export default function Skills() {
  return (
    <section>
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-primary">
          What I work with
        </p>

        <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
          Skills<span className="text-primary">.</span>
        </h2>

        <div className="mt-10 divide-y divide-line-soft border-y border-line-soft">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-3 py-6 sm:grid-cols-[180px_1fr] sm:gap-6"
            >
              <h3 className="text-base font-bold text-foreground sm:pt-1.5">
                {group.label}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-white/60 px-4 py-1.5 text-base font-semibold text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
