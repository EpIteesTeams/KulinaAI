"use client";

import Image from "next/image";
import Link from "next/link";
import { getMenuData, type MenuItem } from "@/data/menu";
import { Flame, Leaf, Snowflake, Users, User, Salad, ThermometerSun } from "lucide-react";
import TabSelect from "@/components/TabSelect";
import { useState } from "react";

type FilterKey = "semua" | "pedas" | "tidak pedas" | "keluarga" | "personal" | "dingin" | "hangat";

const filters: { key: FilterKey; label: string; icon: JSX.Element }[] = [
  { key: "semua", label: "Semua", icon: <Salad className="h-4 w-4" /> },
  { key: "pedas", label: "Pedas", icon: <Flame className="h-4 w-4 text-red-400" /> },
  { key: "tidak pedas", label: "Tidak Pedas", icon: <Leaf className="h-4 w-4 text-emerald-400" /> },
  { key: "keluarga", label: "Keluarga", icon: <Users className="h-4 w-4" /> },
  { key: "personal", label: "Personal", icon: <User className="h-4 w-4" /> },
  { key: "dingin", label: "Dingin", icon: <Snowflake className="h-4 w-4 text-sky-400" /> },
  { key: "hangat", label: "Hangat", icon: <ThermometerSun className="h-4 w-4 text-orange-400" /> },
];

function matchesFilter(item: MenuItem, filter: FilterKey): boolean {
  if (filter === "semua") return true;
  const { spice, serve, temp } = item.profile;
  return spice === filter || serve === filter || temp === filter;
}

function MenuGrid({ items }: { items: MenuItem[] }) {
  if (items.length === 0) {
    return <p className="col-span-full text-center text-white/60">Tidak ada menu yang sesuai filter.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.id}
          href={`/menu/${item.id}`}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-soft hover:-translate-y-1 transition"
        >
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute left-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs text-white/90">
              {item.spicyLevel ? <Flame className="h-4 w-4 text-accent" /> : <Leaf className="h-4 w-4 text-emerald-300" />}
              <span>{item.category}</span>
            </div>
            {/* Profile badges */}
            <div className="absolute right-3 bottom-3 flex gap-1">
              {item.profile.spice === "pedas" && (
                <span className="rounded-full bg-red-500/80 px-2 py-0.5 text-[10px] text-white font-medium">Pedas</span>
              )}
              {item.profile.serve === "keluarga" && (
                <span className="rounded-full bg-blue-500/80 px-2 py-0.5 text-[10px] text-white font-medium">Keluarga</span>
              )}
              {item.profile.temp === "dingin" && (
                <span className="rounded-full bg-sky-400/80 px-2 py-0.5 text-[10px] text-white font-medium">Dingin</span>
              )}
            </div>
          </div>
          <div className="p-5 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                Rp{item.price.toLocaleString("id-ID")}
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed line-clamp-2">{item.description}</p>
            <div className="flex flex-wrap gap-2 text-xs text-white/60">
              {item.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 px-3 py-1">{tag}</span>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function MenuPage() {
  const menu = getMenuData();

  const [selectedLabel, setSelectedLabel] = useState<string>("Semua");
  const selectedFilter = filters.find((f) => f.label === selectedLabel)?.key ?? "semua";

  return (
    <main className="min-h-screen bg-mesh-radial pb-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl py-12 space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">Katalog lengkap</p>
          <h1 className="text-4xl font-semibold font-display">Semua menu Ridha Foods</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Filter berdasarkan pedas, dingin, keluarga, personal, dan lainnya. Klik kartu untuk halaman detail menu.
          </p>
        </div>

        {/* Smooth TabSelect Filter */}
        <div className="mx-auto w-full max-w-3xl">
          <TabSelect
            tabs={filters.map((f) => f.label)}
            selected={selectedLabel}
            onChange={setSelectedLabel}
            className=""
          />
        </div>

        <div className="mt-6">
          <MenuGrid items={menu.filter((m) => matchesFilter(m, selectedFilter as FilterKey))} />
        </div>
      </div>
    </main>
  );
}
