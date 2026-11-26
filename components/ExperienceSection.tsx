import React from "react"
import SectionHeading from "./SectionHeading"
import SlideUp from "./SlideUp"

type Role = {
  title: string
  company: string
  period: string
  location: string
  impact: string
  stack: string[]
}

const roles: Role[] = [
  {
    title: "Full Stack Engineer",
    company: "pawaTech",
    period: "Nov 2025 — Present",
    location: "Remote",
    impact:
      "Building betPawa's web platform for 11M quarterly users in 18 countries: delivered the rebranding, architected the design system, and shipped betMaker and the betslip simulator. I own features end-to-end, lead code reviews, and support the React Native apps.",
    stack: ["Next.js", "React", "Vue", "Node.js", "Strapi", "React Native", "Storybook", "Claude"],
  },
  {
    title: "Full Stack Software Developer",
    company: "Siemens",
    period: "Mar 2024 — Nov 2025",
    location: "Cluj-Napoca",
    impact:
      "Built enterprise apps in a micro-frontend architecture and an in-product AI assistant with OpenAI models and Python. Shaped frontend architecture, led code reviews, and mentored and onboarded engineers.",
    stack: ["React", "Vue 3", "TypeScript", "Micro-frontends", "Python", "OpenAI", "AEM", "GraphQL", "Jenkins", "AWS"],
  },
  {
    title: "Full Stack Software Developer",
    company: "Allwyn — UK National Lottery",
    period: "Feb 2022 — Mar 2024",
    location: "Remote",
    impact:
      "Developed high-traffic, server-rendered lottery applications and the geolocation-based access controls that keep gaming and payment flows compliant.",
    stack: ["Next.js", "React", "TypeScript", "SCSS", "Magnolia CMS", "Jest", "React Testing Library"],
  },
  {
    title: "Software Developer",
    company: "Anaplan",
    period: "Mar 2021 — Mar 2022",
    location: "Remote",
    impact:
      "Automated planning workflows and strengthened test automation: 200+ hours saved per month, a 30% efficiency gain, and 40% fewer production defects.",
    stack: ["React", "TypeScript", "SCSS", "Cypress", "Puppeteer", "Docker"],
  },
  {
    title: "Frontend Developer",
    company: "Cloud of Legacy & DrumBun",
    period: "Mar 2020 — Mar 2021",
    location: "Cluj-Napoca",
    impact:
      "Built a legacy management platform with encrypted storage and a cross-platform mobile app with document scanning.",
    stack: ["Next.js", "React Native", "NestJS", "TypeScript"],
  },
  {
    title: "Frontend Developer — Web Developer",
    company: "Clients: Hoteliant, Techsylvania, Codiax",
    period: "Mar 2018 — Mar 2020",
    location: "Cluj-Napoca",
    impact:
      "Built responsive booking interfaces in React and WordPress conference sites focused on performance and SEO.",
    stack: ["React", "JavaScript", "WordPress", "HTML", "CSS"],
  },
]

const ExperienceSection = () => {
  return (
    <section id="experience" className="scroll-mt-24 py-16 md:py-24">
      <SectionHeading eyebrow="Experience">Where I&apos;ve worked</SectionHeading>

      <ol className="relative mx-auto mt-12 max-w-4xl border-l border-stone-200 dark:border-stone-800">
        {roles.map((role, idx) => (
          <li key={`${role.company}-${role.period}`} className="relative pb-10 pl-6 last:pb-0 sm:pl-10">
            <span
              aria-hidden
              className={`absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full ring-4 ring-stone-50 dark:ring-stone-950 ${
                idx === 0 ? "bg-teal-500" : "bg-stone-300 dark:bg-stone-700"
              }`}
            />
            <SlideUp offset="0px 0px -60px 0px">
              <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
                {role.period} · {role.location}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-50">
                {role.title}
                <span className="text-teal-700 dark:text-teal-400"> @ {role.company}</span>
              </h3>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-stone-600 dark:text-stone-300">
                {role.impact}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </SlideUp>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default ExperienceSection
