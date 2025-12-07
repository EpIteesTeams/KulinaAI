import { MenuItem } from "@/data/menu";
import Link from "next/link";
import { BadgeInfo, Flame, Leaf } from "lucide-react";

type MenuShowcaseProps = {
  items: MenuItem[];
};

const badgeByCategory: Record<string, { label: string; icon: JSX.Element }> = {
  "Lauk Rumahan": { label: "Slow cooked", icon: <Flame className="h-4 w-4" /> },
  "Nasi Box": { label: "Siap kirim", icon: <BadgeInfo className="h-4 w-4" /> },
  Cemilan: { label: "Tanpa pengawet", icon: <Leaf className="h-4 w-4" /> },
};

export default function MenuShowcase({ items }: MenuShowcaseProps) {
  return (
    <section id="menu" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">Menu unggulan</p>
          <h2 className="text-3xl font-semibold font-display">Dimasak dari dapur rumah, dikemas rapi.</h2>
        </div>
        <div className="flex items-center gap-3 text-sm text-white/60">
          <span>Chat AI untuk rekomendasi porsi & pairing.</span>
          <Link href="/menu" className="text-accent hover:text-amber-300 font-semibold" data-cursor="snap">
            Lihat semua menu →
          </Link>
        </div>
      </div>
      <div className="container-grid">
        {items.map((item) => (
          <article
            key={item.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-soft"
            data-cursor="snap"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-white/0 opacity-0 transition group-hover:opacity-100" />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm text-white/70">
                {badgeByCategory[item.category]?.icon}
                <span>{badgeByCategory[item.category]?.label ?? item.category}</span>
              </div>
              {item.bestSeller && (
                <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">Terlaris</span>
              )}
            </div>
            <div className="mt-4 space-y-2">
              <h3 className="text-xl font-semibold text-white">{item.name}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{item.description}</p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="text-lg font-semibold">Rp{item.price.toLocaleString("id-ID")}</div>
              <div className="flex items-center gap-2 text-xs text-white/60">
                {item.spicyLevel ? <Flame className="h-4 w-4 text-accent" /> : <Leaf className="h-4 w-4 text-emerald-400" />}
                <span>{item.tags.slice(0, 2).join(" · ")}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
