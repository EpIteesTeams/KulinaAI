import Link from "next/link";
import { Flame, UtensilsCrossed, ShoppingBag } from "lucide-react";

const stats = [
  { label: "Menu terjual", value: "25K+" },
  { label: "Rating pelanggan", value: "4.8/5" },
  { label: "Waktu siap", value: "<20 mnt" },
];

export default function Hero() {
  return (
    <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 shadow-soft">
          <Flame className="h-4 w-4 text-accent" />
          <span>Rasa rumah, kemasan premium</span>
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl font-display">
            UMKM kuliner yang siap melayani kebutuhan makan harian & event Anda.
          </h1>
          <p className="text-lg text-white/70 max-w-xl">
            Pesan rendang slow-cook, nasi box komplit, sampai camilan legit. Tanya AI kami bila butuh rekomendasi menu yang pas dengan budget dan selera.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            className="rounded-full bg-white px-5 py-3 text-dark font-semibold shadow-soft hover:translate-y-[-2px] transition"
            href="/menu"
            data-cursor="snap"
          >
            Lihat Menu
          </Link>
          <Link
            className="rounded-full border border-white/20 px-5 py-3 text-white font-semibold hover:border-white/40 transition"
            href="#chat"
            data-cursor="snap"
          >
            Tanya AI
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-soft">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl font-semibold text-white">{stat.value}</div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative lg:justify-self-end">
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-brand-500/50 to-accent/40 blur-3xl" aria-hidden />
        <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-card">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-white/70">Paket hemat 5 porsi</p>
                <p className="text-lg font-semibold">Rendang + Nasi Liwet</p>
              </div>
            </div>
            <span className="rounded-full bg-accent/20 px-4 py-1 text-sm font-semibold text-accent">Lebih Hemat 12%</span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-white/5">
            <div className="space-y-3 p-6">
              <h3 className="text-xl font-semibold">Untuk keluarga</h3>
              <p className="text-sm text-white/60">Menu komplit, siap santap, cocok untuk 5-6 orang.</p>
              <div className="flex items-center gap-3 text-accent">
                <ShoppingBag className="h-4 w-4" />
                <span className="text-sm font-semibold">Gratis sendok+garpu</span>
              </div>
            </div>
            <div className="space-y-3 p-6 bg-white/5">
              <p className="text-sm text-white/60">Mulai dari</p>
              <div className="text-3xl font-semibold">Rp320K</div>
              <p className="text-sm text-white/60">Diskon ongkir <span className="text-accent">GoSend</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
