"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface TabSelectProps {
  tabs: string[];
  selected: string;
  onChange: (tab: string) => void;
  className?: string;
}

export function TabSelect({ tabs, selected, onChange, className }: TabSelectProps) {
  return (
    <div
      className={twMerge(
        // make bar horizontally scrollable on small screens, center on larger screens
        "w-full overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0",
        className
      )}
    >
      <div className="inline-flex items-center gap-1 rounded-full bg-[#121212] p-1 border border-white/5">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={clsx(
              // prevent shrinking so items can scroll instead of collapsing
              "relative flex-shrink-0 rounded-full px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-colors outline-none",
              selected === tab ? "text-white" : "text-gray-400 hover:text-white"
            )}
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            {selected === tab && (
              <motion.span
                layoutId="bubble"
                className="absolute inset-0 z-10 bg-[#ff0088] rounded-full shadow-[0_0_20px_rgba(255,0,136,0.5)]"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-20 whitespace-nowrap">{tab}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default TabSelect;
