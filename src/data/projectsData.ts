import type { ComponentType } from "react";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiFastapi,
  SiRedis,
  SiCelery,
  SiPython,
  SiFlask,
  SiScikitlearn,
  SiOnnx,
  SiVercel,
  SiJupyter,
  SiSpring,
  SiOpenjdk,
  SiGradle,
  SiPostgresql,
  SiWxt,
  SiGooglechrome,
  SiHuggingface,
  SiDocker,
  SiGooglegemini,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiJson,
  SiSwift,
  SiSqlite,
  SiWebrtc,
  SiTauri,
} from "react-icons/si";

export type TechIcon = ComponentType<{ className?: string }>;
export type TechKey =
  | "next" | "ts" | "react" | "node" | "tailwind" | "fastapi" | "redis" | "celery"
  | "python" | "flask" | "sklearn" | "onnx" | "vercel" | "jupyter"
  | "spring" | "java" | "gradle" | "postgres" | "wxt" | "chrome" | "huggingface"
  | "docker" | "gemini" | "html5" | "css3" | "javascript" | "json"
  | "swift" | "sqlite" | "webrtc" | "tauri";

export type TechItem = TechKey | { label: string; tooltip?: string; };

export type ProjectStatus = "live" | "building" | "planned";

export interface Project {
  slug: string;
  title: string;
  imageTitle: string;
  src: string;
  lightModeSrc?: string;
  video: string;
  /** One or two lines shown on project cards. */
  summary: string;
  description: string;
  tech: TechItem[];
  github: string;
  live: string;
  docs: string;
  status: ProjectStatus;
  starsText?: string;
  backgroundImage?: string;
  hasPin: boolean;
}

export const iconMap: Record<TechKey, TechIcon> = {
  next: SiNextdotjs, ts: SiTypescript, react: SiReact, node: SiNodedotjs,
  tailwind: SiTailwindcss, fastapi: SiFastapi, redis: SiRedis, celery: SiCelery,
  python: SiPython, flask: SiFlask, sklearn: SiScikitlearn, onnx: SiOnnx,
  vercel: SiVercel, jupyter: SiJupyter, spring: SiSpring, java: SiOpenjdk,
  gradle: SiGradle, postgres: SiPostgresql, wxt: SiWxt, chrome: SiGooglechrome,
  huggingface: SiHuggingface, docker: SiDocker, gemini: SiGooglegemini,
  html5: SiHtml5, css3: SiCss, javascript: SiJavascript, json: SiJson,
  swift: SiSwift, sqlite: SiSqlite, webrtc: SiWebrtc, tauri: SiTauri,
};

export const techColors: Record<TechKey, string> = {
  next: "text-zinc-900 dark:text-white",
  ts: "text-[#3178C6]",
  react: "text-[#61DAFB]",
  node: "text-[#339933]",
  tailwind: "text-[#06B6D4]",
  fastapi: "text-[#009688]",
  redis: "text-[#DC382D]",
  celery: "text-[#37814A]",
  python: "text-[#3776AB]",
  flask: "text-zinc-900 dark:text-white",
  sklearn: "text-[#F7931E]",
  onnx: "text-[#005CED]",
  vercel: "text-zinc-900 dark:text-white",
  jupyter: "text-[#F37626]",
  spring: "text-[#6DB33F]",
  java: "text-[#437291]",
  gradle: "text-[#02303A] dark:text-[#5FBEAF]",
  postgres: "text-[#4169E1]",
  wxt: "text-[#54BC4B]",
  chrome: "text-[#4285F4]",
  huggingface: "text-[#FFD21E]",
  docker: "text-[#2496ED]",
  gemini: "text-[#4796E3]",
  html5: "text-[#E34F26]",
  css3: "text-[#1572B6]",
  javascript: "text-[#F7DF1E]",
  json: "text-zinc-900 dark:text-white",
  swift: "text-[#F05138]",
  sqlite: "text-[#0F80CC] dark:text-[#44A8E0]",
  webrtc: "text-zinc-800 dark:text-zinc-200",
  tauri: "text-[#C98A00] dark:text-[#FFC131]",
};

export const techNames: Record<TechKey, string> = {
  next: "Next.js", ts: "TypeScript", react: "React", node: "Node.js",
  tailwind: "Tailwind CSS", fastapi: "FastAPI", redis: "Redis", celery: "Celery",
  python: "Python", flask: "Flask", sklearn: "scikit-learn", onnx: "ONNX Runtime",
  vercel: "Vercel", jupyter: "Jupyter", spring: "Spring Boot", java: "Java 21",
  gradle: "Gradle", postgres: "PostgreSQL", wxt: "WXT", chrome: "Chrome Extension (MV3)",
  huggingface: "transformers.js", docker: "Docker", gemini: "Gemini API",
  html5: "HTML5", css3: "CSS3", javascript: "JavaScript", json: "JSON",
  swift: "Swift", sqlite: "SQLite", webrtc: "WebRTC", tauri: "Tauri",
};

export const projectsData: Project[] = [
  {
    slug: "crate",
    title: "Crate",
    imageTitle: "Nobody Reads All 40 Pages. Crate Does",
    src: "/projects/crate-site.png",
    video: "https://cratefiles.vercel.app/video/crate-in-a-minute-small.mp4",
    summary: "Open PDF, Word, Excel, PowerPoint and photos in one app, search inside all of them and see the exact line, without AI. Free, in the browser or on a Mac.",
    description: "Open and edit PDF, Word, Excel, PowerPoint and data files in one app, each in its own tab. Search once and the words come up marked in the real page, table row or photo of every file that has them, without AI. Or ask a question and check the page the answer came from. Boards turn a pile of files into cards that each open their proof, and there is a spending diary by voice, a week plan and sync through your own Google Drive. 255 features in all, counted on its website. The Mac app adds a menu bar panel, desktop widgets and Finder actions. Free, works offline, and your files stay on your device unless you choose to send them.",
    tech: ["next", "ts", "react", "tauri", "sqlite", "tailwind"],
    github: "https://github.com/Ayush277/crate",
    live: "https://cratefiles.vercel.app",
    docs: "https://github.com/Ayush277/crate#readme",
    status: "live",
    hasPin: true,
  },
  {
    slug: "chitter",
    title: "Chitter",
    imageTitle: "Real-Time Speech Translation & Meeting Intelligence",
    src: "/projects/chitter-cover.png",
    video: "",
    summary: "Live subtitles, voice-over and AI meeting notes for calls, on macOS and Chrome. No bot joins, nothing is uploaded by default.",
    description: "Free, local-first live subtitles, voice-over and AI meeting notes for your calls, with no bot joining. 1.4–2.0s translation latency on tested samples, 58 Swift tests and 16 browser checks.",
    tech: ["swift", "javascript", "webrtc", "sqlite", "chrome", { label: "Core Audio", tooltip: "Core Audio" }, { label: "WhisperKit", tooltip: "WhisperKit speech recognition" }],
    github: "https://github.com/Ayush277/chitter",
    live: "https://chitter-five.vercel.app",
    docs: "https://github.com/Ayush277/chitter/tree/main/docs",
    status: "live",
    hasPin: true,
  },
  {
    slug: "coverflow",
    title: "CoverFlow",
    imageTitle: "Know What's Covered Before It Breaks",
    src: "/projects/coverflow-dashboard.png",
    lightModeSrc: "/projects/coverflow-dashboard-light.png",
    video: "",
    summary: "Keeps return dates, warranties and card cover for what you buy, and shows who should pay when it breaks. Free, no account.",
    description: "Keeps the return date, warranty and card cover for everything you buy. When something breaks, it works out who should pay and by when, writes the message and tracks the claim. It reads receipt photos, PDFs, bank messages and card statements on the device, and has the terms of 11 cards in India, the US and the UK. Free, with no account, and purchases stay in the browser. It began as a hackathon demo, which is still there to try.",
    tech: ["next", "ts", "react", "tailwind", { label: "IndexedDB", tooltip: "IndexedDB, storage in the browser" }, { label: "OCR", tooltip: "Tesseract.js, reads receipts on the device" }, "node", "sqlite"],
    github: "https://github.com/Ayush277/coverflow",
    live: "https://coverflow-web-rose.vercel.app/",
    docs: "https://github.com/Ayush277/coverflow#readme",
    status: "live",
    backgroundImage: "/projects/coverflow-claims.png",
    hasPin: true,
  },
  {
    slug: "ai-business-analytics-platform",
    title: "AI-Powered Business Analytics Platform",
    imageTitle: "Decision Intelligence System",
    src: "/projects/samsung-site.png",
    video: "",
    summary: "Forecasting, risk assessment and dashboards over 3M+ records, served through sub-200ms REST APIs.",
    description: "Unified business analytics platform combining forecasting, risk assessment, interactive dashboards and AI-powered recommendations across 3M+ business records. Sub-200ms REST API and JSON-driven workflows power automated reporting and interactive dashboard views, turning raw data into clear, actionable visualizations.",
    tech: ["html5", "css3", "javascript", { label: "REST APIs", tooltip: "REST APIs" }, "json", "python", { label: "Machine Learning", tooltip: "Machine Learning" }, { label: "LLMs", tooltip: "Large Language Models" }],
    github: "https://github.com/Ayush277/Samsung-Dashboard-worklet-8",
    live: "https://samsung-dashboard-worklet-8.vercel.app",
    docs: "https://samsung-dashboard-worklet-8.vercel.app/docs",
    status: "live",
    backgroundImage: "/projects/samsung-dashboard.png",
    hasPin: true,
  },
  {
    slug: "nomi",
    title: "Nomi",
    imageTitle: "Your Digital Companion",
    src: "/projects/nomi-landing.png",
    video: "",
    summary: "A local-first AI companion beside your browser that remembers your day, with on-device inference and encrypted storage.",
    description: "An AI companion that lives beside your browser — a floating glass avatar that learns your habits, builds a daily memory of your work and answers questions like \"when did I last study graphs?\". Local-first: on-device inference with transformers.js, encrypted storage, no cloud recording.",
    tech: ["ts", "react", "wxt", "chrome", "huggingface"],
    github: "https://github.com/Ayush277/nomi",
    live: "",
    docs: "https://github.com/Ayush277/nomi/tree/main/docs",
    status: "live",
    backgroundImage: "/projects/nomi-dashboard.png",
    hasPin: true,
  },
  {
    slug: "rate-limiter",
    title: "Rate Limiter",
    imageTitle: "Distributed API Rate Limiting",
    src: "/projects/rate-limiter.png",
    video: "",
    summary: "Distributed API rate limiting on Spring Boot and Redis, with token-bucket and sliding-window strategies.",
    description: "Distributed API rate-limiting service on Spring Boot 4 and Redis — token-bucket and sliding-window strategies backed by atomic Redis operations, so limits stay consistent across service instances.",
    tech: ["java", "spring", "redis", "gradle"],
    github: "https://github.com/Ayush277/Rate-Limiter",
    live: "",
    docs: "",
    status: "live",
    backgroundImage: "/projects/rate-limiter.png",
    hasPin: false,
  },
];
