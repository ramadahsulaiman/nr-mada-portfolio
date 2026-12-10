import { profile } from "@/data/profile";

const linkedinLabel = profile.linkedin.replace(/^https?:\/\//, "");

export default function Contact() {
  const channels = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      label: "LinkedIn",
      value: linkedinLabel,
      href: profile.linkedin,
      external: true,
    },
    {
      label: "GitHub",
      value: profile.github,
      href: profile.github,
      external: true,
    },
    {
      label: "Location",
      value: profile.location,
    },
  ];

  return (
    <section>
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-primary">
          Get in touch
        </p>

        <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
          Contact<span className="text-primary">.</span>
        </h2>

        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-muted">
          Open to conversations about web application development, system
          enhancement and support. Feel free to reach out.
        </p>

        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {channels.map((channel) => (
            <li
              key={channel.label}
              className="rounded-2xl border border-line-soft bg-white/60 p-6"
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                {channel.label}
              </p>

              {channel.href ? (
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="mt-3 block break-words font-bold text-foreground transition-colors hover:text-primary"
                >
                  {channel.value}
                </a>
              ) : (
                <p className="mt-3 font-bold text-foreground">{channel.value}</p>
              )}
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-flex rounded-full bg-primary px-7 py-3.5 font-bold text-white transition-colors hover:bg-primary-dark"
        >
          Send an email
        </a>
      </div>
    </section>
  );
}
