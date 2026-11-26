import React from "react"
import SectionHeading from "./SectionHeading"

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Vue",
      "React Native",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3 / SCSS",
      "Redux",
      "Micro-frontends",
      "Design systems",
      "Storybook",
    ],
  },
  {
    title: "Backend & cloud",
    skills: [
      "Node.js",
      "NestJS",
      "Python",
      "REST",
      "GraphQL",
      "MySQL",
      "AWS",
      "Docker",
      "Strapi",
      "AEM",
      "Magnolia",
    ],
  },
  {
    title: "AI",
    skills: ["Claude (Anthropic)", "OpenAI", "Cursor", "AI code review", "LLM-powered features"],
  },
  {
    title: "Quality & delivery",
    skills: [
      "Jest",
      "React Testing Library",
      "Cypress",
      "Puppeteer",
      "Jenkins",
      "CI/CD",
      "A/B testing",
      "WCAG accessibility",
    ],
  },
]

const AboutSection = () => {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-24">
      <SectionHeading eyebrow="About">About me</SectionHeading>

      <div className="flex flex-col items-start gap-12 md:flex-row md:gap-16">
        <div className="w-full space-y-5 text-base leading-relaxed text-stone-600 md:w-1/2 dark:text-stone-300">
          <p>
            I&apos;m a senior frontend / full stack engineer based in
            Cluj-Napoca, Romania, with 8+ years of shipping production
            software. I work mostly with React, Next.js, TypeScript, and
            Node.js, and I&apos;m currently building betPawa&apos;s web
            platform at pawaTech.
          </p>
          <p>
            My work sits between product and engineering: design systems and
            frontend architecture, high-traffic consumer interfaces, the
            services behind them, and the tests and pipelines that keep them
            reliable. I&apos;ve done this in regulated industries — sports
            betting and the UK National Lottery — and in enterprise products
            at Siemens and Anaplan.
          </p>
          <p>
            I use AI as part of the job, not as a demo: Claude and Cursor for
            day-to-day development and automated code review, and OpenAI
            models for product features such as an in-app assistant.
          </p>
          <p>
            I hold a B.Sc. in Computer Science from the Technical University of
            Cluj-Napoca (2016–2020) and speak Romanian, English, and some
            French.
          </p>
        </div>

        <div className="w-full space-y-8 md:w-1/2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
