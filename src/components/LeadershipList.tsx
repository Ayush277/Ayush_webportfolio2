"use client";

import React from "react";
import Link from "next/link";
import { Trophy, Users, FileText, Code2, Briefcase, Globe, GitPullRequest } from "lucide-react";

type Item = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  pageLink?: { label: string; href: string };
};

const items: Item[] = [
  {
    icon: Trophy,
    title: "2× National Hackathon Winner · Flipkart GRiD 8.0 Finalist",
    description:
      "Won 2 national hackathons, including 1st Place at IntelliHack SRM and AIR 3 at the BITS Hyderabad All India Hackathon. Also Top 50 twice at Smart India Hackathon and SDE Finalist at Flipkart GRiD 8.0.",
    tags: ["1st · IntelliHack SRM", "AIR 3 · BITS Hyderabad", "Top 50 · SIH 2×", "Finalist · Flipkart GRiD 8.0"],
  },
  {
    icon: GitPullRequest,
    title: "Open-Source Contributor · Clipy, Mozark Optics, Plunk",
    description:
      "Awarded a Clipy Open-Source Contributor certificate for 7 merged pull requests to clipy-recorder/clipy (desktop fixes, Nov 2026). Two fixes merged into Mozark's Optics test-automation framework, and one each into Mongoose, Plunk and Chakra UI's Zag, with more under review in 19 other projects.",
    tags: ["Clipy · 7 merged PRs", "Mozark Optics · 2 merged", "Plunk · 1 merged", "Credential CLIPY-OSS-613"],
    href: "https://clipy.online/contributors/Ayush277",
    pageLink: { label: "Pull requests →", href: "/pull-requests" },
  },
  {
    icon: Code2,
    title: "Competitive Programming",
    description:
      "Achieved a peak LeetCode Contest Rating of 1600 and solved 350+ DSA problems, including 100+ on GeeksforGeeks, with more across LeetCode and Codeforces.",
    tags: ["1600 peak rating", "350+ solved"],
  },
  {
    icon: FileText,
    title: "Research — Plant Stress Prediction",
    description:
      "Co-authored “Plant Stress Prediction using Residual BiLSTM with Temporal Attention and SHAP-Based Explainability AI”, accepted for presentation at CEEE 2026. Selected for open research review in 2026, reviewing 3 research papers associated with IIT Delhi and IIT Madras.",
    tags: ["CEEE 2026 · Paper #620", "91.98% accuracy", "92.82% macro F1"],
  },
  {
    icon: Users,
    title: "President — NSCC SRM",
    description: "Led a 100+ member technical community.",
    tags: ["100+ members"],
  },
  {
    icon: Globe,
    title: "Google Developer Groups Lead — 2024–25",
    description: "Led technical initiatives, developer events and community activities.",
    tags: ["GDG Lead", "2024–25"],
  },
  {
    icon: Briefcase,
    title: "Freelance & Client Work",
    description:
      "Delivered software solutions for client requirements, working directly with clients to gather requirements, translate business needs into technical solutions, implement features, and handle feedback through delivery.",
    tags: ["Client Delivery"],
  },
];

export function LeadershipList() {
  return (
    <div className="block">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const Icon = item.icon;

        return (
          <div
            key={idx}
            className="group relative block -mx-4 px-4 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/20 transition-colors"
          >
            {!isLast && (
              <div
                className="absolute bottom-0 left-0 right-0 h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none z-10"
                style={{
                  maskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                  WebkitMaskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                }}
              />
            )}
            {isLast && (
              <>
                <div
                  className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none z-10"
                  style={{
                    maskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                    WebkitMaskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                  }}
                />
                <div className="absolute bottom-0 left-0 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
                <div className="absolute bottom-0 right-0 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
              </>
            )}

            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-black/10 bg-zinc-50 text-zinc-600 shadow-sm shadow-black/10 dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-300">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex flex-col gap-2 min-w-0">
                <h3 className="text-[14px] md:text-[15px] font-bold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 inline-block whitespace-nowrap text-[12px] font-medium text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      Certificate ↗
                    </a>
                  )}
                  {item.pageLink && (
                    <Link
                      href={item.pageLink.href}
                      className="ml-2 inline-block whitespace-nowrap text-[12px] font-medium text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      {item.pageLink.label}
                    </Link>
                  )}
                </h3>
                <p className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-[4px] border border-black/30 dark:border-white/[0.15] text-[11px] text-zinc-600 dark:text-zinc-400 bg-white/50 dark:bg-black/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
