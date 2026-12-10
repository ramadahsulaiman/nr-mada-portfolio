import type { ReactNode } from "react";
import {
  certifications,
  education,
  experience,
  languages,
  profile,
} from "@/data/profile";

function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.25em] text-primary">
      {children}
    </h3>
  );
}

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
            I&apos;m a Software Developer with {profile.yearsOfExperience} years
            of experience building and maintaining web-based systems for
            government and private sector clients, using PHP, Yii2 and Laravel
            with MySQL and Oracle.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-muted">
            My work covers the full journey, from understanding user
            requirements to development, testing and implementation, including
            bug fixing, issue investigation, UAT and supporting users after
            go-live.
          </p>
        </div>

        <div className="mt-12 grid gap-5 border-t border-line-soft pt-8 sm:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              System Analysis
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Clarifying requirements with users and translating feedback
              into practical system improvements.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-foreground">
              Development
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Developing, enhancing and maintaining web applications with
              PHP, Yii2 and Laravel.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-foreground">
              Testing &amp; Support
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Running UAT, investigating defects and supporting users
              remotely and on-site.
            </p>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-16">
          <SubHeading>Experience</SubHeading>

          <ol className="relative border-l-2 border-line-soft">
            {experience.map((job) => (
              <li key={job.role} className="relative mb-10 pl-8 last:mb-0">
                <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-primary bg-background" />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-lg font-bold text-foreground">
                    {job.role}
                  </h4>
                  <span className="text-base font-semibold text-primary">
                    {job.period}
                  </span>
                </div>

                <p className="mt-1 text-base text-muted-strong">
                  {job.company} · {job.location}
                </p>

                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-muted marker:text-primary">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        {/* Education + certifications */}
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div>
            <SubHeading>Education</SubHeading>
            <ul className="space-y-5">
              {education.map((item) => (
                <li key={item.title}>
                  <p className="font-bold text-foreground">{item.title}</p>
                  <p className="mt-1 text-base text-muted">
                    {item.school} · {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SubHeading>Certifications</SubHeading>
            <ul className="space-y-5">
              {certifications.map((item) => (
                <li key={item.title}>
                  <p className="font-bold text-foreground">{item.title}</p>
                  <p className="mt-1 text-base text-muted">
                    {item.issuer} · {item.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Languages */}
        <div className="mt-16 border-t border-line-soft pt-8">
          <SubHeading>Languages</SubHeading>
          <div className="flex flex-wrap gap-3">
            {languages.map((lang) => (
              <span
                key={lang.name}
                className="rounded-full border border-line px-4 py-2 text-base font-semibold text-ink-soft"
              >
                {lang.name}
                <span className="ml-2 font-normal text-muted">{lang.level}</span>
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
