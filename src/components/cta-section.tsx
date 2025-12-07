import Link from "next/link";

export default function CTASection() {
  return (
    <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-brand-600 to-brand-800 p-10 shadow-card">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-white/70">Catering & pre-order</p>
          <h3 className="text-3xl font-semibold text-white">Diskon ongkir untuk pengiriman jam 10.00-12.00</h3>
          <p className="text-white/80">Konsultasi menu event, budget, dan diet khusus langsung dengan AI atau admin.</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link href="#chat" className="rounded-full bg-white px-5 py-3 text-brand-800 font-semibold shadow-soft" data-cursor="snap">
            Tanya AI
          </Link>
          <Link href="mailto:order@ridhafoods.id" className="rounded-full border border-white/40 px-5 py-3 text-white font-semibold" data-cursor="snap">
            Hubungi Admin
          </Link>
        </div>
      </div>
    </section>
  );
}
