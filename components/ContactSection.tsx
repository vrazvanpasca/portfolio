import React from "react"
import SectionHeading from "./SectionHeading"
import { AiOutlineLinkedin } from "react-icons/ai"
import { HiOutlineDocumentDownload, HiOutlineMail } from "react-icons/hi"

const contacts = [
  {
    title: "LinkedIn",
    description: "Message me about freelance work, roles, and collaborations.",
    href: "https://www.linkedin.com/in/razvanpasca/",
    label: "View profile",
    icon: AiOutlineLinkedin,
  },
  {
    title: "Email",
    description: "Best for project briefs, scopes, and timelines.",
    href: "mailto:v.razvanpasca@gmail.com",
    label: "Write an email",
    icon: HiOutlineMail,
  },
  {
    title: "Curriculum vitae",
    description: "One page: experience, skills, and education.",
    href: "/cv.pdf",
    label: "Download CV",
    icon: HiOutlineDocumentDownload,
    download: "Razvan-Pasca-CV",
  },
]

const services = [
  {
    title: "Web apps",
    text: "React, Next.js, and Vue products, from first commit to production.",
  },
  {
    title: "Design systems & architecture",
    text: "Component libraries, Storybook, micro-frontends, and frontend audits.",
  },
  {
    title: "Mobile apps",
    text: "Cross-platform iOS and Android apps with React Native.",
  },
  {
    title: "AI features & workflows",
    text: "LLM-powered product features and AI-assisted engineering workflows.",
  },
]

const EMAIL = "v.razvanpasca@gmail.com"

const ContactSection = () => {
  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-24">
      <SectionHeading eyebrow="Contact">Let&apos;s work together</SectionHeading>
      <p className="mx-auto mb-10 max-w-2xl text-center text-base leading-relaxed text-stone-600 dark:text-stone-300">
        I take on freelance projects and collaborations alongside my full-time
        role — from a single feature or audit to building a product end-to-end.
        Tell me what you&apos;re building and I&apos;ll get back to you.
      </p>

      <div className="mb-4 rounded-2xl border border-teal-600/40 bg-white p-6 md:p-10 dark:border-teal-400/30 dark:bg-stone-900">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
              </span>
              Available for freelance &amp; collaborations
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl dark:text-stone-50">
              Have a project in mind?
            </h3>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-2 inline-block break-all font-mono text-sm text-stone-600 underline-offset-4 hover:text-teal-700 hover:underline dark:text-stone-300 dark:hover:text-teal-300"
            >
              {EMAIL}
            </a>
          </div>
          <a
            className="btn-primary flex-none"
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry")}`}
          >
            Contact me
          </a>
        </div>

        <ul className="mt-8 grid gap-6 border-t border-stone-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-stone-800">
          {services.map((service) => (
            <li key={service.title}>
              <p className="font-mono text-sm font-semibold text-stone-900 dark:text-stone-50">
                {service.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
                {service.text}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {contacts.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.title}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              download={item.download}
              className="group rounded-2xl border border-stone-200 bg-white p-6 transition-colors hover:border-teal-500 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-teal-400"
            >
              <Icon
                size={28}
                className="text-teal-700 dark:text-teal-400"
              />
              <h3 className="mt-4 text-lg font-semibold text-stone-900 dark:text-stone-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
                {item.description}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-teal-700 group-hover:underline dark:text-teal-400">
                {item.label}
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default ContactSection
