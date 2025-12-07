const testimonials = [
  {
    name: "Dina, HR Startup",
    quote: "Catering rapat 40 pax rapi, kuantitas pas, sambal matahnya jadi favorit!",
  },
  {
    name: "Farhan, keluarga",
    quote: "Rendangnya mirip masakan ibu, ga terlalu pedas, anak-anak suka banget.",
  },
  {
    name: "Novi, EO",
    quote: "Tim responsif, ai chat-nya bantu pilih menu untuk tamu vegetarian.",
  },
];

export default function Testimonials() {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-semibold font-display">Cerita pelanggan</h2>
      <div className="container-grid">
        {testimonials.map((item) => (
          <figure key={item.name} className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft">
            <blockquote className="text-white/80 leading-relaxed">“{item.quote}”</blockquote>
            <figcaption className="mt-4 text-sm text-white/60">{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
