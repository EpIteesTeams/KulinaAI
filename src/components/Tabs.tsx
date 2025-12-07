"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

type Tab = {
  title: string;
  value: string;
  content?: React.ReactNode;
};

interface TabsProps {
  tabs: Tab[];
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}

export const Tabs = ({
  tabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}: TabsProps) => {
  const [active, setActive] = useState<Tab>(tabs[0]);

  return (
    <div className={cn("flex flex-col", containerClassName)}>
      <div
        className={cn(
          "grid grid-cols-2 sm:flex sm:flex-row sm:items-center sm:justify-start [perspective:1000px] relative overflow-visible sm:overflow-auto no-visible-scrollbar max-w-full w-full bg-gray-100 dark:bg-neutral-900 p-2 sm:p-1 rounded-lg sm:rounded-full gap-2",
          containerClassName
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.title}
            onClick={() => {
              setActive(tab);
            }}
            className={cn(
              "relative w-full sm:w-auto px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 text-center",
              active.value === tab.value
                ? "text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200",
              tabClassName
            )}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {active.value === tab.value && (
              <motion.div
                layoutId="clickedbutton"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                className={cn(
                  "absolute inset-0 bg-white dark:bg-neutral-800 rounded-full shadow-sm",
                  activeTabClassName
                )}
              />
            )}
            <span className="relative block text-inherit z-10">{tab.title}</span>
          </button>
        ))}
      </div>
      <div className={cn("mt-8 w-full", contentClassName)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active.value}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            {active.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
