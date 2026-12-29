import Image from "next/image";
import { ArrowUpRight, Download, Globe } from "lucide-react";
import { FaFileExcel, FaFilePowerpoint, FaFileWord, FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import {
  SiC, SiCplusplus, SiFramer, SiGit, SiGithub, SiGooglegemini, SiJavascript, SiNextdotjs, SiPython,
  SiRadixui, SiReact, SiShadcnui, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { achievements, cv, education, email, experiences, github, instagram, linkedin, nav, projects, youtube, type Project } from "./data";
import { Ruler } from "./ruler";
import { CommandMenu, MobileNav, ScrollToTop, ThemeToggle, type CommandItem } from "./ui";

const stack: { group: string; items: [string, IconType][] }[] = [
  {
    group: "Languages",
    items: [["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["Python", SiPython], ["C", SiC], ["C++", SiCplusplus]],
  },
  {
    group: "Frontend",
    items: [["Next.js", SiNextdotjs], ["React", SiReact], ["Tailwind CSS", SiTailwindcss], ["shadcn/ui", SiShadcnui], ["Radix UI", SiRadixui], ["Framer Motion", SiFramer]],
  },
  { group: "AI", items: [["Google Gemini", SiGooglegemini], ["Vercel AI SDK", SiVercel]] },
  { group: "Tools & Cloud", items: [["Vercel", SiVercel], ["Git", SiGit], ["GitHub", SiGithub]] },
  { group: "Productivity", items: [["Microsoft Word", FaFileWord], ["Microsoft Excel", FaFileExcel], ["Microsoft PowerPoint", FaFilePowerpoint]] },
];

const socials = [
  { href: github, label: "GitHub", Icon: FaGithub },
  { href: linkedin, label: "LinkedIn", Icon: FaLinkedin },
  { href: instagram, label: "Instagram", Icon: FaInstagram },
  { href: youtube, label: "YouTube", Icon: FaYoutube },
];

const commands: CommandItem[] = [
  ...nav.map((n) => ({ ...n, group: "Sections" })),
  ...projects.map((p) => ({ label: p.title, group: "Projects", href: p.live ?? p.repo ?? "#projects" })),
  ...socials.map((s) => ({ label: s.label, group: "Links", href: s.href })),
  { label: "Download CV", group: "Links", href: cv },
  { label: "Email", group: "Links", href: `mailto:${email}` },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const muted = "text-zinc-600 dark:text-zinc-400";

function Row({ children, className = "", inner = "" }: { children?: React.ReactNode; className?: string; inner?: string }) {
  return (
    <div className={`border-b border-(--line) ${className}`}>
      <div className={`cross relative mx-auto max-w-5xl border-x border-(--line) ${inner}`}>{children}</div>
    </div>
  );
}

function Section({ id, title, count, flush, children }: { id: string; title: string; count?: number; flush?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 xl:scroll-mt-22">
      <Row inner="bg-hatch h-4" />
      <Row inner="px-5 py-1">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
          {count !== undefined && <sup className="ml-1 text-base font-normal text-zinc-500">({count})</sup>}
        </h2>
      </Row>
      <Row inner="bg-hatch h-8" />
      <Row inner={flush ? "" : "p-5"}>{children}</Row>
    </section>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className="rounded-md border border-(--line) bg-zinc-50 px-2 py-0.5 font-mono text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
          {t}
        </span>
      ))}
    </div>
  );
}

function ProjectBody({ p }: { p: Project }) {
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold">{p.title}</h3>
        <div className="flex gap-2 text-zinc-500">
          {p.live && (
            <a href={p.live} {...ext} aria-label={`${p.title} website`} className="hover:text-zinc-900 dark:hover:text-zinc-100">
              <Globe className="h-4 w-4" />
            </a>
          )}
          {p.repo && (
            <a href={p.repo} {...ext} aria-label={`${p.title} on GitHub`} className="hover:text-zinc-900 dark:hover:text-zinc-100">
              <FaGithub className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
      <p className={`flex-1 font-mono text-sm leading-relaxed ${muted}`}>{p.desc}</p>
      <Tags tags={p.tags} />
    </>
  );
}

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-white xl:pt-6 text-zinc-900 selection:bg-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:selection:bg-zinc-800">
      <div aria-hidden className="backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden" />
      <Ruler />
      <Row className="sticky top-0 z-20 xl:top-6 bg-white/80 backdrop-blur dark:bg-zinc-950/80" inner="flex items-center justify-between px-5 py-4">
        <a href="#" className="font-medium">@reinhartb</a>
        <div className="flex items-center gap-3 lg:gap-4">
          <nav className="hidden gap-4 lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-zinc-500">{n.label}</a>
            ))}
          </nav>
          <CommandMenu items={commands} />
          <span className="text-zinc-300 dark:text-zinc-700">|</span>
          <ThemeToggle />
          <MobileNav items={nav} />
        </div>
      </Row>

      <main>
        <Row inner="px-5 pt-12 pb-5 space-y-6">
          <div>
            <p className="text-2xl sm:text-3xl">Hey, I&apos;m Reinhart</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Tech Enthusiast</h1>
          </div>
          <p className={muted}>An Automation Engineering student at Diponegoro University who enjoys creating practical tools that solve real-world problems.</p>
          <a href={cv} download className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300">
            <Download className="h-4 w-4" /> Download CV
            <span className="font-mono text-xs font-normal opacity-70">PDF, Indonesian</span>
          </a>
        </Row>

        <Section id="about" title="About Me.">
          <ul className={`list-disc space-y-2 pl-5 leading-relaxed marker:text-zinc-400 ${muted}`}>
            <li>I study Automation Engineering Technology at Diponegoro University, and I like turning the small hassles of campus life, from exam schedules to lab assignments, into tools that make things easier.</li>
            <li>I mostly build with Next.js and TypeScript, style with Tailwind CSS, and deploy on Vercel.</li>
            <li>My work goes beyond the web too: for my Physics practical exam, I built a Smart Parking System hardware prototype, and at university I compete in robotics, including a 3rd place finish at Elektro Expo POLINES 2026.</li>
            <li>I&apos;m a clear communicator who meets deadlines and works well with others, whether on projects or in student organizations.</li>
            <li>I&apos;m working toward a career in automation. Areas of interest: robotics, automation, front-end and back-end development, UI/UX, AI, and machine learning.</li>
          </ul>
        </Section>

        <Section id="experience" title="Experiences.">
          <div className="space-y-8">
            {experiences.map((e) => (
              <div key={e.org}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="flex items-center gap-3 font-semibold">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-zinc-400" />
                    {e.org}
                  </h3>
                  <span className="shrink-0 font-mono text-sm text-zinc-500 max-sm:hidden">{e.date}</span>
                </div>
                {e.roles.map((r) => (
                  <div key={r.title} className="mt-4 flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-(--line)">
                      <r.icon className="h-4 w-4 text-zinc-500" />
                    </span>
                    <div className="space-y-3 border-l border-(--line) pl-4">
                      <div>
                        <h4 className="font-medium">{r.title}</h4>
                        <p className="font-mono text-sm text-zinc-500">{r.meta}</p>
                      </div>
                      {r.desc && <p className={`font-mono text-sm leading-relaxed ${muted}`}>{r.desc}</p>}
                      {r.points && (
                        <ul className={`list-disc space-y-1 pl-4 font-mono text-sm leading-relaxed marker:text-zinc-400 ${muted}`}>
                          {r.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                      )}
                      {r.tags && <Tags tags={r.tags} />}
                    </div>
                  </div>
                ))}
              </div>
            ))}
            <div className="space-y-4 border-t border-(--line) pt-6">
              <h3 className="font-semibold">Education</h3>
              {education.map((e) => (
                <div key={e.title} className="flex flex-col justify-between gap-1 sm:flex-row">
                  <div>
                    <h4>{e.title}</h4>
                    <p className="font-mono text-sm text-zinc-500">{e.org}</p>
                    {e.points && (
                      <ul className={`mt-3 list-disc space-y-1 pl-4 font-mono text-sm leading-relaxed marker:text-zinc-400 ${muted}`}>
                        {e.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    )}
                  </div>
                  <p className="font-mono text-sm whitespace-nowrap text-zinc-500">{e.date}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="projects" title="Projects." count={projects.length} flush>
          {projects.filter((p) => p.image).map((p, i) => (
            <div key={p.title} data-measure className="group grid border-b border-(--line) transition-colors hover:bg-zinc-500/5 sm:grid-cols-2">
              <a href={p.live} {...ext} aria-hidden tabIndex={-1} className={`border-(--line) p-5 sm:p-6 ${i % 2 ? "sm:order-last sm:border-l" : "sm:border-r"}`}>
                <Image src={p.image!} alt="" width={1200} height={750} sizes="(min-width: 640px) 464px, 100vw" className="w-full rounded-lg border border-(--line) grayscale transition-[filter] duration-500 group-focus-within:filter-none group-hover:filter-none dark:brightness-75" />
              </a>
              <div className="flex flex-col gap-3 p-5 max-sm:pt-0 sm:p-6">
                <ProjectBody p={p} />
              </div>
            </div>
          ))}
          <div className="grid sm:grid-cols-2">
            {projects.filter((p) => !p.image).map((p) => (
              <div key={p.title} data-measure className="flex flex-col gap-3 border-b border-(--line) p-5 transition-colors hover:bg-zinc-500/5 sm:odd:border-r">
                <ProjectBody p={p} />
              </div>
            ))}
          </div>
          <a href={github} {...ext} className="flex items-center justify-center gap-1 -mt-px border-t border-(--line) p-4 font-mono text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
            More on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </Section>

        <Section id="github" title="GitHub Contributions.">
          <a href={github} {...ext} className="block overflow-x-auto">
            <Image src="https://ghchart.rshah.org/ReintB" alt="ReintB GitHub contribution graph" width={720} height={112} unoptimized className="h-auto w-full min-w-160 dark:opacity-80 dark:invert dark:hue-rotate-180" />
          </a>
        </Section>

        <Section id="achievements" title="Certifications & Achievements." count={achievements.length} flush>
          <ul>
            {achievements.map((a) => (
              <li key={a.title} data-measure className="flex items-center justify-between gap-4 border-b border-(--line) p-5 last:border-b-0">
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-(--line)">
                    <a.icon className="h-4 w-4 text-zinc-500" />
                  </span>
                  {a.title}
                </span>
                <span className="shrink-0 font-mono text-sm text-zinc-500">{a.date}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="Technologies I Use." flush>
          <p className={`border-b border-(--line) p-5 ${muted}`}>These are the tools and technologies I reach for most often in my projects:</p>
          {stack.map(({ group, items }) => (
            <div key={group} className="grid border-b border-(--line) last:border-b-0 sm:grid-cols-[13rem_1fr]">
              <h3 className="border-(--line) px-5 pt-4 font-mono text-sm sm:border-r sm:py-5">{group}</h3>
              <div className="flex flex-wrap gap-2 p-5">
                {items.map(([name, Icon]) => (
                  <span key={name} className="flex items-center gap-2 rounded-md border border-(--line) bg-zinc-50 px-2.5 py-1 font-mono text-sm dark:bg-zinc-900">
                    <Icon className="h-3.5 w-3.5" /> {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section id="contact" title="Contact Me.">
          <p className={`mb-5 max-w-xl ${muted}`}>
            I&apos;m always happy to hear about new opportunities and exciting projects. Got an idea to share, or simply want to say hello? Drop me a message at{" "}
            <a className="text-zinc-900 underline dark:text-zinc-100" href={`mailto:${email}`}>{email}</a>
          </p>
          <div className="flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} {...ext} aria-label={label} className="rounded-full border border-(--line) p-2.5 transition-colors hover:bg-zinc-950 hover:text-zinc-50 dark:hover:bg-zinc-100 dark:hover:text-zinc-950">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </Section>
      </main>

      <footer>
        <Row inner="bg-hatch h-8" />
        <Row inner="grid gap-8 p-5 sm:grid-cols-[1fr_auto_auto] sm:gap-16">
          <div>
            <p className="font-medium">@reinhartb</p>
            <p className="mt-1 text-sm text-zinc-500">Automation Engineering · Tech Enthusiast</p>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs text-zinc-500 uppercase">Links</p>
            <ul className="space-y-1.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="hover:text-zinc-500">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs text-zinc-500 uppercase">Social</p>
            <ul className="space-y-1.5 text-sm">
              {socials.map((s) => (
                <li key={s.label}><a href={s.href} {...ext} className="hover:text-zinc-500">{s.label}</a></li>
              ))}
              <li><a href={`mailto:${email}`} className="hover:text-zinc-500">Email</a></li>
            </ul>
          </div>
        </Row>
        <Row inner="p-5 font-mono text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} Reinhart Barus</span>
        </Row>
      </footer>
      <ScrollToTop />
    </div>
  );
}
