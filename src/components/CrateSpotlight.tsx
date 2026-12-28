import React from "react";
import { ArrowUpRight } from "lucide-react";

const CRATE_APP = "https://cratefiles.vercel.app/";

// Hero highlight for Crate. The logo is the project's own self-animating SVG.
export function CrateSpotlight() {
  return (
    <a
      href={CRATE_APP}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-4 flex items-center gap-3 rounded-lg border border-[#3D5CFF]/30 bg-[#3D5CFF]/[0.06] px-3.5 py-3 transition-colors hover:border-[#3D5CFF]/60 hover:bg-[#3D5CFF]/10 dark:border-[#3D5CFF]/40 dark:bg-[#3D5CFF]/10"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- plain img keeps the SVG animation */}
      <img src="/crate-icon.svg" alt="" width={44} height={44} className="size-11 shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
          Can&apos;t open the file they sent you? Open it in Crate
        </span>
        <span className="block text-[12px] text-zinc-500 dark:text-zinc-400">
          Free · all your files in one app, in your browser or on a Mac
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1 rounded-[6px] bg-[#2747D9] px-2.5 py-1.5 text-[12px] font-medium text-white transition-colors group-hover:bg-[#3D5CFF]">
        Try it free
        <ArrowUpRight className="size-3.5" />
      </span>
    </a>
  );
}
