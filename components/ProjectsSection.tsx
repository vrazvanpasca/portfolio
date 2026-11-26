import React from "react"
import Image from "next/image"
import Link from "next/link"
import SlideUp from "./SlideUp"
import SectionHeading from "./SectionHeading"
import { BsArrowUpRightSquare } from "react-icons/bs"

type Project = {
  name: string
  category: string
  image: string
  problem: string
  approach: string[]
  result: string
  stack: string[]
  link?: string
  confidential?: boolean
}

const projects: Project[] = [
  {
    name: "Sports betting platform",
    category: "Consumer web & mobile",
    image: "/betting.webp",
    confidential: true,
    problem:
      "Africa's largest betting brand serves 11M quarterly users in 18 countries. The product needed a full rebrand without breaking a UI that had grown inconsistent, and players wanted help building tickets and trying them before staking money.",
    approach: [
      "Delivered the rebranding and architected a design system from scratch in Storybook.",
      "Built betMaker, which generates bet tickets from multi-factor analysis.",
      "Built a betslip simulator for playing a ticket before betting live.",
      "Added Claude-based automated code reviews and analytics-driven A/B tests.",
    ],
    result:
      "One design system behind the rebranded web app, and two new player features — betMaker and the betslip simulator — used by hundreds of thousands of players.",
    stack: ["Next.js", "React", "Vue", "Node.js", "Strapi", "React Native", "Storybook"],
  },
  {
    name: "Enterprise platform & AI assistant",
    category: "Enterprise web",
    image: "/enterprise-web.webp",
    confidential: true,
    problem:
      "A global technology company runs large, content-heavy web applications built by several teams on different frameworks. Users had to dig through them to find content and complete routine actions.",
    approach: [
      "Built React and Vue 3 modules in a micro-frontend architecture.",
      "Designed and built an in-product AI assistant with OpenAI models and Python.",
      "Integrated Adobe Experience Manager and GraphQL APIs for CMS-driven interfaces.",
      "Shaped frontend architecture, led code reviews, and mentored engineers.",
    ],
    result:
      "An assistant inside the product that finds content and completes actions for users, on a modular frontend delivered through Jenkins CI/CD with WCAG accessibility built in.",
    stack: ["React", "Vue 3", "TypeScript", "Python", "OpenAI", "AEM", "GraphQL", "AWS"],
  },
  {
    name: "Lottery platform",
    category: "Consumer web",
    image: "/lotto.webp",
    confidential: true,
    problem:
      "A national lottery is a regulated, high-traffic product: games and payments must only be reachable by eligible players in permitted locations, and pages have to stay fast on draw days.",
    approach: [
      "Developed server-rendered web applications with Next.js, React, and TypeScript.",
      "Implemented geolocation-based access controls and route protection.",
      "Integrated Magnolia CMS APIs for editor-managed content.",
      "Expanded Jest and React Testing Library coverage.",
    ],
    result:
      "Compliant access control across gaming and payment flows, on accessible, server-rendered pages backed by a broader automated test suite.",
    stack: ["TypeScript", "Next.js", "React Testing Library", "SCSS"],
  },
  {
    name: "Enterprise planning platform",
    category: "Enterprise",
    image: "/anaplan.webp",
    confidential: true,
    problem:
      "Planning teams at global enterprises were losing time to manual, repetitive workflows, and production defects were slowing releases down.",
    approach: [
      "Built dashboards, reports, and workflow utilities with React and TypeScript.",
      "Automated core planning processes end-to-end.",
      "Added automated tests with React Testing Library, Cypress, and Puppeteer.",
    ],
    result:
      "200+ hours saved per month, a 30% efficiency gain, and a 40% reduction in production defects.",
    stack: ["TypeScript", "React", "React Router", "Cypress", "React Testing Library", "Docker", "Tilt"],
  },
  {
    name: "Cloud of Legacy",
    category: "Product",
    image: "/cloudoflegacy.webp",
    link: "https://cloudoflegacy.com/",
    problem:
      "People have no safe way to pass on personal digital archives and final thoughts so that only the heirs they choose can open them.",
    approach: [
      "Developed the platform with Next.js and Material UI.",
      "Implemented authentication and encrypted storage.",
      "Built interactive document management for archives.",
    ],
    result:
      "A live product where archives stay locked until the designated heirs unlock them.",
    stack: ["Next.js", "JavaScript", "Material UI"],
  },
  {
    name: "DrumBun",
    category: "Mobile",
    image: "/drumbun.webp",
    link: "https://drumbun.ro/",
    problem:
      "Drivers in Romania juggle several vehicle documents with different expiry dates, and missing one means fines.",
    approach: [
      "Built a cross-platform app with React Native, Expo, and a NestJS backend.",
      "Added document scanning to capture papers from the phone camera.",
      "Implemented expiry tracking with real-time notifications.",
    ],
    result:
      "One app for iOS and Android that keeps vehicle documents in one place and warns drivers before they expire.",
    stack: ["React Native", "TypeScript", "Expo", "SCSS", "NestJS"],
  },
  {
    name: "Hoteliant",
    category: "Hospitality · Client work",
    image: "/hoteliant.webp",
    link: "https://hoteliant.com/",
    problem:
      "Hotels needed a simpler, safer way to handle bookings and guest interactions.",
    approach: [
      "Built responsive booking interfaces with React and Material UI.",
      "Delivered web app screens that work across phones, tablets, and desktops.",
    ],
    result:
      "A product suite hotels use to give guests a better, safer stay.",
    stack: ["React", "JavaScript", "Material UI"],
  },
  {
    name: "Techsylvania",
    category: "Conference · Client work",
    image: "/techsylvania.webp",
    link: "https://techsylvania.com/",
    problem:
      "One of Romania's major tech conferences needed a site that sells the event to an international audience.",
    approach: [
      "Built and customized the WordPress site.",
      "Focused on performance, SEO, and responsive layouts.",
    ],
    result:
      "The public site for the conference, covering speakers, agenda, and tickets.",
    stack: ["WordPress", "PHP", "CSS"],
  },
  {
    name: "Codiax",
    category: "Conference · Client work",
    image: "/codiax.webp",
    link: "https://codiax.co/",
    problem:
      "A technology event needed one place for its program, registration, and attendee information.",
    approach: [
      "Built and customized the WordPress site.",
      "Structured program and speaker content for easy updates.",
    ],
    result:
      "The conference site covering program, registration, and the attendee experience.",
    stack: ["WordPress", "PHP", "CSS"],
  },
]

const labelClass =
  "font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400"

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-mt-24 py-16 md:py-24">
      <SectionHeading eyebrow="Selected work">Case studies</SectionHeading>
      <p className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-stone-500 dark:text-stone-400">
        Each project as problem, what I did, and result. A few engagements are
        under NDA: client names and repositories are omitted, and screenshots
        exclude sensitive information.
      </p>

      <div className="flex flex-col gap-24">
        {projects.map((project, idx) => {
          const image = (
            <Image
              src={project.image}
              alt={`${project.name} preview`}
              width={1600}
              height={1200}
              sizes="(max-width: 768px) 100vw, (max-width: 1152px) 50vw, 560px"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )

          return (
            <div key={project.name}>
              <SlideUp offset="0px 0px -80px 0px">
                <article
                  className={`flex flex-col items-start gap-8 md:flex-row md:gap-12 ${
                    idx % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm md:sticky md:top-28 md:w-1/2 dark:border-stone-800 dark:bg-stone-900">
                    {project.link ? (
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {image}
                      </Link>
                    ) : (
                      image
                    )}
                  </div>

                  <div className="w-full md:w-1/2">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
                      {project.category}
                      {project.confidential ? " · Confidential" : ""}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl dark:text-stone-50">
                      {project.name}
                    </h3>

                    <dl className="mt-5 space-y-5">
                      <div>
                        <dt className={labelClass}>Problem</dt>
                        <dd className="mt-1.5 text-[15px] leading-relaxed text-stone-600 dark:text-stone-300">
                          {project.problem}
                        </dd>
                      </div>
                      <div>
                        <dt className={labelClass}>What I did</dt>
                        <dd className="mt-2">
                          <ul className="space-y-1.5 text-[15px] leading-relaxed text-stone-600 dark:text-stone-300">
                            {project.approach.map((item) => (
                              <li key={item} className="flex gap-3">
                                <span
                                  aria-hidden
                                  className="mt-[9px] h-1.5 w-1.5 flex-none rounded-[2px] border border-teal-600 dark:border-teal-400"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <div className="rounded-xl border border-teal-600/30 bg-teal-50/60 p-4 dark:border-teal-400/25 dark:bg-teal-400/5">
                        <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
                          Result
                        </dt>
                        <dd className="mt-1.5 text-[15px] font-medium leading-relaxed text-stone-800 dark:text-stone-100">
                          {project.result}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link ? (
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
                      >
                        Visit site
                        <BsArrowUpRightSquare size={16} />
                      </Link>
                    ) : null}
                  </div>
                </article>
              </SlideUp>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ProjectsSection
