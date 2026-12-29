import { Award, Bot, Code2, Trophy, Users, type LucideIcon } from "lucide-react";

export const site = "https://reinhartbarus.vercel.app";
export const cv = "/Reinhart-Barus-CV.pdf";
export const email = "reintbarus@gmail.com";
export const github = "https://github.com/ReintB";
export const linkedin = "https://www.linkedin.com/in/reinhartbarus/";
export const instagram = "https://www.instagram.com/reinthartb/";
export const youtube = "https://www.youtube.com/@reintbarus";

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

type Role = { title: string; meta: string; icon: LucideIcon; desc?: string; points?: string[]; tags?: string[] };

export const experiences: { org: string; date: string; roles: Role[] }[] = [
  {
    org: "Diponegoro University",
    date: "2026 – Present",
    roles: [
      {
        title: "Teaching Assistant — Algorithms & Programming",
        meta: "Part-time · 2026 – Present",
        icon: Code2,
        desc: "Support students in weekly Algorithms & Programming lab sessions by walking them through key concepts, helping them debug their code, and reviewing their lab work.",
        tags: ["Algorithms", "Programming", "Mentoring"],
      },
    ],
  },
  {
    org: "PRMK SV Undip",
    date: "Feb 2026 – Present",
    roles: [
      {
        title: "Junior Staff — Public Relations",
        meta: "Organization · Feb 2026 – Present",
        icon: Users,
        points: [
          "Led Guyub Eksternal as Project Officer, a joint event between PRMK SV Undip and UKM Katolik Albertus Magnus UPNVYK.",
          "Recognized as Staff of the Month (SOTM) in the Public Relations division for October 2026.",
        ],
        tags: ["Public Relations", "Event Management", "Teamwork"],
      },
    ],
  },
  {
    org: "HIMATRO — Automation Engineering Technology Student Association",
    date: "May 2026 – Present",
    roles: [
      {
        title: "Junior Staff — Robotics, Program Division",
        meta: "Biro Arsybuana · May 2026 – Present",
        icon: Bot,
        points: [
          "Won 3rd Place in the Transporter Robot Competition (University Category) at Elektro Expo POLINES 2026.",
          "Received the Best Presentation and Robot Showcase Award (Creative Robot Category) at Unlimited 2026.",
        ],
        tags: ["Robotics", "Program Planning"],
      },
    ],
  },
];

export const achievements = [
  { title: "3rd Place — Transporter Robot Competition, Elektro Expo POLINES", date: "2026", icon: Trophy },
  { title: "Best Presentation and Robot Showcase Award — Creative Robot Category, Unlimited", date: "2026", icon: Trophy },
  { title: "LKMM-TD Sekolah Vokasi Undip", date: "2026", icon: Award },
  { title: "Leadership Training", date: "2026", icon: Award },
  { title: "LKMM-PD HIMATRO SV Undip", date: "2025", icon: Award },
  { title: "Participant — The Ace 2024 UI/UX Competition", date: "Sep 2024", icon: Award },
  { title: "1st Place — Startup (UI/UX) & Business Model Canvas (BMC) Competition, Yayasan Salib Suci", date: "Apr 2024", icon: Trophy },
  { title: "Beyond Success — Leadership & Personal Development", date: "Nov 2023 – Feb 2024", icon: Award },
  { title: "Financial Literacy for High School Students in Bandung", date: "Jun 2023", icon: Award },
  { title: "Dicoding — Programming Basics, HTML, CSS & JavaScript", date: "May 2021 – Sep 2022", icon: Award },
  { title: "IT Preneur Education", date: "Jun 2022", icon: Award },
];

export const education: { title: string; org: string; date: string; points?: string[] }[] = [
  {
    title: "Applied Bachelor in Automation Engineering Technology",
    org: "Diponegoro University",
    date: "Aug 2025 – Present",
  },
  {
    title: "High School Diploma",
    org: "SMA Santa Maria 1 Bandung",
    date: "Jul 2022 – Jul 2025",
    points: [
      "Focus subjects: Advanced Mathematics, Advanced English, Physics, Informatics, and Economics.",
      "Assistant for the Coding and AI/Machine Learning extracurricular.",
      "Head of the school bazaar at the English Talent Championship (ETC).",
    ],
  },
];

export type Project = { title: string; desc: string; tags: string[]; live?: string; repo?: string; image?: string };

export const projects: Project[] = [
  {
    title: "Patra Energy Solution",
    desc: "A company website for an Indonesian oil & gas training provider, presenting its public and in-house training programs with easy contact via WhatsApp.",
    tags: ["Next.js", "Vercel"],
    live: "https://patraenergysolution.com/",
    image: "/projects/patra-energy-solution.webp",
  },
  {
    title: "Reint Bakery",
    desc: "An online storefront for a Bandung home bakery, featuring a bread and Christmas cookie menu, WhatsApp ordering, and a feedback form delivered by email.",
    tags: ["Next.js", "Vercel"],
    live: "https://reint-bakery.vercel.app/",
    image: "/projects/reint-bakery.webp",
  },
  {
    title: "Jadwal Misa Gereja Katolik",
    desc: "A volunteer redesign prototype for jadwalmisa.id that helps Catholics in Indonesia find Mass schedules by church name, province, or city.",
    tags: ["Next.js", "Vercel"],
    live: "https://jadwalmisagerejakatolikindonesia.vercel.app/",
    image: "/projects/jadwal-misa.webp",
  },
  {
    title: "KJA Lentera Neraca",
    desc: "A concept website for a fictional accounting firm, with an interactive simulation that shows how each receipt changes the income statement and balance sheet.",
    tags: ["Next.js", "Vercel"],
    live: "https://kantorjasaakuntan.vercel.app/",
  },
  {
    title: "dipSchedule",
    desc: "An AI-powered tool that converts Undip's unordered UTS/UAS exam schedule PDFs into a clean, sorted table you can export to CSV, Excel, or PDF.",
    tags: ["Next.js", "TypeScript", "Gemini", "shadcn/ui"],
    live: "https://dip-schedule.vercel.app/",
    repo: "https://github.com/ReintB/dipSchedule",
  },
  {
    title: "Scanalyze",
    desc: "An AI document analyzer: upload a PDF or image, ask anything about it, and receive useful insights.",
    tags: ["Next.js", "AI SDK", "Gemini", "shadcn/ui"],
    live: "https://scanalyze-sepia.vercel.app/",
    repo: "https://github.com/ReintB/scanalyze",
  },
  {
    title: "Diponegoro Recorder",
    desc: "A floating Chrome extension that lets you record, play back, and download MP3 audio for LearnSocial speaking assignments without leaving the page.",
    tags: ["JavaScript", "Chrome Extension"],
    live: "https://diponegoro-recorder.vercel.app/",
    repo: "https://github.com/ReintB/diponegoro-recorder-extension",
  },
  {
    title: "War FT Timer",
    desc: "A transparent, click-through countdown overlay for Undip's Food Truck war, complete with sound and flash alerts, clock correction, and customizable styling.",
    tags: ["Python", "Desktop"],
    repo: "https://github.com/ReintB/war-ft-timer",
  },
  {
    title: "SecureLearn",
    desc: "An interactive learning site about encryption that explains symmetric and asymmetric methods and lets you try Caesar, AES, and RSA hands-on.",
    tags: ["Next.js", "Framer Motion"],
    live: "https://secure-learn.vercel.app/",
    repo: "https://github.com/ReintB/secure-learn",
  },
  {
    title: "TebakBaku",
    desc: "A quiz game that tests your knowledge of standard Indonesian words, with answer streaks, confetti, sound effects, and light/dark themes.",
    tags: ["Next.js", "Motion", "shadcn/ui"],
    live: "https://tebakbaku.vercel.app/",
    repo: "https://github.com/ReintB/TebakBaku",
  },
  {
    title: "MarkyMark",
    desc: "A side-by-side Markdown editor that renders a live preview, with code syntax highlighting and a dark mode.",
    tags: ["Next.js", "React Markdown"],
    live: "https://markymark-one.vercel.app/",
    repo: "https://github.com/ReintB/markymark",
  },
  {
    title: "Smart Parking System",
    desc: "A smart parking system hardware prototype I built for my high school Physics practical exam.",
    tags: ["Hardware", "Prototype"],
  },
  {
    title: "XIIPALINGTEKNIK",
    desc: "A memorial website for my high school class, XII-4, collecting class profiles and shared memories.",
    tags: ["Next.js", "TypeScript", "Framer Motion"],
    live: "https://xiipalingteknik.vercel.app/",
    repo: "https://github.com/ReintB/xiipalingteknik",
  },
];
