import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMenuData } from "@/data/menu";
import { Flame, Leaf, ArrowLeft, Sparkles } from "lucide-react";

type Props = {
  params: { id: string };
};

export function generateStaticParams() {
  const menu = getMenuData();
  return menu.map((item) => ({ id: item.id }));
}

export default function MenuDetailPage({ params }: Props) {
  const menu = getMenuData();
  const item = menu.find((m) => m.id === params.id);

  if (!item) return notFound();

  return (
    <main className="min-h-screen bg-mesh-radial pb-20 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl py-10 space-y-8">
        <Link href="/menu" className="inline-flex items-center gap-2 text-white/70 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Kembali ke katalog
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] items-start">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-card">
            <div className="relative h-72 w-full sm:h-96">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs text-white/80">
                {item.spicyLevel ? <Flame className="h-4 w-4 text-accent" /> : <Leaf className="h-4 w-4 text-emerald-300" />}
                <span>{item.category}</span>
              </div>
            </div>
            <div className="space-y-4 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-3xl font-semibold font-display">{item.name}</h1>
                <span className="rounded-full bg-white px-4 py-2 text-dark font-semibold shadow-soft">
                  Rp{item.price.toLocaleString("id-ID")}
                </span>
              </div>
              <p className="text-white/70 leading-relaxed">{item.description}</p>
              <div className="flex flex-wrap gap-2 text-xs text-white/70">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/15 px-3 py-1">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-card">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
              <Sparkles className="h-4 w-4 text-accent" /> Rekomendasi pairing
            </div>
            <ul className="space-y-3 text-white/80 text-sm leading-relaxed list-disc list-inside">
              <li>Chat AI untuk saran porsi dan lauk pendamping.</li>
              <li>Kombinasi minuman atau sambal yang cocok: cek badge kategori.</li>
              <li>Pre-order 1 hari sebelumnya untuk jumlah lebih dari 20 porsi.</li>
            </ul>
            <Link
              href={{ pathname: "/", hash: "chat" }}
              className="inline-flex w-full justify-center rounded-full bg-accent px-4 py-3 text-dark font-semibold shadow-soft hover:bg-amber-400"
            >
              Tanya AI soal menu ini
            </Link>
            <Link
              href="mailto:order@ridhafoods.id"
              className="inline-flex w-full justify-center rounded-full border border-white/20 px-4 py-3 text-white font-semibold hover:border-white/40"
            >
              Hubungi Admin
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
