"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { HOLIDAY_THEME } from "./config";
import styles from "./holiday.module.css";

type Season = "christmas" | "newyear" | null;

function getSeason(): Season {
  if (HOLIDAY_THEME === "off") return null;
  if (HOLIDAY_THEME !== "auto") return HOLIDAY_THEME;
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  if (month === 11) return day <= 26 ? "christmas" : "newyear";
  if (month === 0 && day <= 10) return "newyear";
  return null;
}

const subscribe = () => () => {};

// Fixed values (not random) so server and client always agree.
const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47 + 3) % 100,
  size: 2 + (i % 3),
  duration: 14 + ((i * 5) % 11),
  delay: -((i * 3.7) % 20),
}));

const BULBS = ["#ff5d5d", "#ffd166", "#4ade80", "#60a5fa", "#f472b6"];

export function HolidayTheme() {
  // null on the server, resolved from the visitor's date in the browser
  const season = useSyncExternalStore(subscribe, getSeason, () => null);
  const [lightsOn, setLightsOn] = useState(false);
  const dragged = useRef(false);

  if (!season) return null;

  return (
    <>
      {/* Snowfall: sparse, behind interaction, never blocks clicks */}
      <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <span
            key={i}
            className={`${styles.flake} bg-slate-400/50 dark:bg-white/50`}
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Fairy lights across the top */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex h-5 justify-between px-2" aria-hidden="true">
        <span className="absolute inset-x-0 top-[3px] h-px bg-zinc-500/40" />
        {Array.from({ length: 28 }, (_, i) => {
          const color = BULBS[i % BULBS.length];
          return (
            <span
              key={i}
              className={`mt-[3px] h-2.5 w-1.5 rounded-b-full rounded-t-sm transition-[background-color,box-shadow] duration-500 ${i > 13 ? "hidden sm:block" : ""} ${lightsOn ? styles.twinkle : ""}`}
              style={{
                backgroundColor: lightsOn ? color : "rgb(113 113 122 / 0.45)",
                boxShadow: lightsOn ? `0 2px 10px 2px ${color}99` : "none",
                animationDelay: `${(i % 5) * 0.3}s`,
              }}
            />
          );
        })}
      </div>

      {/* Pull-down cord: drag it down (or tap) to switch the lights */}
      <motion.button
        type="button"
        aria-pressed={lightsOn}
        aria-label={lightsOn ? "Turn holiday lights off" : "Pull down to turn on holiday lights"}
        title={lightsOn ? "Pull to turn off" : "Pull down to turn on the lights"}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onPointerDown={() => {
          dragged.current = false;
        }}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 30) setLightsOn((on) => !on);
        }}
        onClick={() => {
          // mouse, touch and keyboard taps; a pull is handled by onDragEnd
          if (!dragged.current) setLightsOn((on) => !on);
          dragged.current = false;
        }}
        className="fixed right-4 top-0 z-[61] flex cursor-grab touch-none flex-col items-center px-2 pb-1 active:cursor-grabbing sm:right-8"
      >
        <span className="h-14 w-px bg-zinc-500/60" />
        <span
          className={`size-4 rounded-full border transition-colors ${
            lightsOn
              ? "border-amber-300 bg-amber-300 shadow-[0_0_14px_4px_rgba(252,211,77,0.7)]"
              : "border-zinc-400 bg-white dark:border-zinc-600 dark:bg-zinc-800"
          }`}
        />
        <span className="mt-1 text-[9px] font-medium text-zinc-500 dark:text-zinc-400">{lightsOn ? "on" : "pull"}</span>
      </motion.button>
    </>
  );
}
