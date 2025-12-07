"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Menu", href: "/menu" },
];

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-dark/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Ridha Foods
        </Link>
        <nav>
          <div className="relative flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active ? "text-dark" : "text-white/80 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-highlight"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", bounce: 0.25, duration: 0.45 }}
                    />
                  )}
                  <span className="relative z-10 mix-blend-normal">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
