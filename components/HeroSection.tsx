import React from "react"
import Image from "next/image"
import { HiArrowDown } from "react-icons/hi"

const stats = [
  { value: "8+ years", label: "Shipping production software" },
  { value: "11M users", label: "Quarterly, on the current platform" },
  { value: "Web + mobile", label: "React, Next.js, React Native" },
]

const stack = ["React", "Next.js", "TypeScript", "Node.js", "React Native", "AI tooling"]

const HeroSection = () => {
  return (
    <section id="home" className="scroll-mt-24">
      <div className="mx-auto flex max-w-4xl flex-col py-24 sm:py-28 md:py-36">
        <div>
          <div className="flex items-center gap-4">
            <div className="relative flex-none">
              <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-teal-500/70 ring-offset-2 ring-offset-stone-50 sm:h-20 sm:w-20 dark:ring-offset-stone-950">
                <Image
                  src="/headshot.webp"
                  alt="Răzvan Pașca"
                  fill
                  priority
                  sizes="5rem"
                  className="object-cover object-[50%_35%]"
                />
              </div>
              <span className="absolute bottom-0 right-0 flex h-3.5 w-3.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-60" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-stone-50 bg-teal-500 dark:border-stone-950" />
              </span>
            </div>
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
                Senior Frontend / Full Stack Engineer
              </p>
              <p className="mt-1.5 font-mono text-xs text-stone-500 dark:text-stone-400">
                Full Stack Engineer @ pawaTech · Cluj-Napoca
              </p>
              <p className="mt-1.5 font-mono text-xs text-teal-700 dark:text-teal-400">
                Available for freelance &amp; collaborations
              </p>
            </div>
          </div>
          <h1 className="mt-8 text-5xl font-semibold tracking-tight text-stone-900 sm:text-6xl md:text-7xl dark:text-stone-50">
            Răzvan Pașca
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 md:text-xl md:leading-relaxed dark:text-stone-300">
            I build high-traffic, regulated products across betting, lottery,
            and enterprise — from design systems and micro-frontends to
            AI-powered features — with React, Next.js, TypeScript, and Node.js.
            Open to freelance projects and collaborations.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {stack.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="btn-primary" href="mailto:v.razvanpasca@gmail.com">
              Get in touch
            </a>
            <a href="#projects" className="btn-secondary">
              View work
            </a>
            <a
              className="px-2 py-3 font-mono text-[13px] font-medium text-stone-600 underline-offset-4 transition-colors hover:text-teal-700 hover:underline dark:text-stone-300 dark:hover:text-teal-300"
              href="/cv.pdf"
              download="Razvan-Pasca-CV"
            >
              Download CV ↓
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-stone-200 pt-8 text-left sm:grid-cols-3 dark:border-stone-800">
            {stats.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-sm font-semibold text-stone-900 dark:text-stone-50">
                  {item.value}
                </dt>
                <dd className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="flex justify-center pb-6">
        <a
          href="#about"
          aria-label="Scroll to about"
          className="cursor-pointer text-stone-400 transition-colors hover:text-teal-600 dark:text-stone-500 dark:hover:text-teal-400"
        >
          <HiArrowDown size={28} className="animate-bounce" />
        </a>
      </div>
    </section>
  )
}

export default HeroSection
