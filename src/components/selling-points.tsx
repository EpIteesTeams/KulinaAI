"use client";

import { Clock3, HandHeart, ShieldCheck } from "lucide-react";
import { HoverEffect } from "@/components/ui/card-hover-effect";

const points = [
  {
    title: "Fresh cook harian",
    description: "Semua menu dimasak pagi hari, tanpa stok beku.",
    icon: <Clock3 className="h-6 w-6" />,
  },
  {
    title: "Bumbu asli",
    description: "Racikan rempah dari ibu rumah tangga, rasa otentik.",
    icon: <HandHeart className="h-6 w-6" />,
  },
  {
    title: "Packing aman",
    description: "Vakum untuk lauk, segel stiker, siap dikirim jauh.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
];

export default function SellingPoints() {
  return (
    <section className="space-y-4">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-white/60">Kenapa pilih kami</p>
        <h2 className="text-3xl font-semibold font-display mt-2">Kualitas yang terjamin</h2>
      </div>
      <HoverEffect items={points} className="py-6" />
    </section>
  );
}
