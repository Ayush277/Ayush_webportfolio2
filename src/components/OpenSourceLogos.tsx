"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { openSourceProjects, type OpenSourceProject } from "@/data/openSource";

type PR = { repo: string; state: "merged" | "open" | "closed" };

function withLiveCounts(prs: PR[]): OpenSourceProject[] {
  return openSourceProjects.map((project) => {
    const own = prs.filter((pr) => pr.repo.toLowerCase() === project.repo.toLowerCase());
    return {
      ...project,
      merged: own.filter((pr) => pr.state === "merged").length + (project.coAuthoredIn ? 1 : 0),
      open: own.filter((pr) => pr.state === "open").length,
    };
  });
}

function pullRequestsUrl(repo: string, state: "merged" | "open") {
  return `https://github.com/${repo}/pulls?q=${encodeURIComponent(`is:pr author:Ayush277 is:${state}`)}`;
}

function LogoGroup({ title, state, projects }: { title: string; state: "merged" | "open"; projects: OpenSourceProject[] }) {
  if (projects.length === 0) return null;
  return (
    <div className="flex flex-col gap-3">
      <h3 className="flex items-center gap-2 text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
        <span className={`h-2 w-2 rounded-full ${state === "merged" ? "bg-purple-500" : "bg-emerald-500"}`} />
        {title}
      </h3>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-6">
        {projects.map((project) => (
          <li key={project.repo}>
            <a
              href={(state === "merged" && project.coAuthoredIn) || pullRequestsUrl(project.repo, state)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-1.5 text-center"
            >
              <Image
                src={project.logo}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 transition-transform duration-200 group-hover:-translate-y-0.5"
              />
              <span className="w-full text-[12px] font-medium leading-tight text-zinc-700 group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-zinc-100">
                {project.name}
              </span>
              <span className="-mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                {project[state]} {state}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OpenSourceLogos() {
  const [projects, setProjects] = useState(openSourceProjects);

  useEffect(() => {
    fetch("/api/pull-requests")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { prs: PR[] | null } | null) => {
        if (data?.prs) setProjects(withLiveCounts(data.prs));
      })
      .catch(() => {});
  }, []);

  return (
    <div className="flex flex-col gap-6 py-4">
      <LogoGroup title="Merged" state="merged" projects={projects.filter((p) => p.merged > 0)} />
      <LogoGroup title="Under review" state="open" projects={projects.filter((p) => p.merged === 0 && p.open > 0)} />
    </div>
  );
}
