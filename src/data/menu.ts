export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  spicyLevel?: number;
  bestSeller?: boolean;
  imageUrl: string;
  profile: {
    spice: "pedas" | "tidak pedas";
    serve: "keluarga" | "personal";
    temp: "hangat" | "dingin";
  };
};

const menu: MenuItem[] = [
  {
    id: "rendang-rumah",
    name: "Rendang Rumah",
    description: "Daging sapi empuk dimasak 6 jam dengan santan dan rempah pilihan.",
    price: 68000,
    category: "Lauk Rumahan",
    tags: ["signature", "gurih", "pedas"],
    spicyLevel: 3,
    bestSeller: true,
    imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "pedas", serve: "keluarga", temp: "hangat" },
  },
  {
    id: "ayam-bakar-madu",
    name: "Ayam Bakar Madu",
    description: "Ayam kampung dibakar arang, dilumuri glaze madu manis-gurih.",
    price: 54000,
    category: "Lauk Rumahan",
    tags: ["favorit", "manis"],
    imageUrl: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "tidak pedas", serve: "keluarga", temp: "hangat" },
  },
  {
    id: "nasi-liwet-komplit",
    name: "Nasi Liwet Komplit",
    description: "Nasi gurih, suwiran ayam, sambal terasi, labu siam, dan telur pindang.",
    price: 49000,
    category: "Nasi Box",
    tags: ["hemat", "komplit"],
    bestSeller: true,
    imageUrl: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "tidak pedas", serve: "keluarga", temp: "hangat" },
  },
  {
    id: "sambal-matah",
    name: "Sambal Matah Fresh",
    description: "Sambal mentah bawang dan sereh untuk pendamping apa saja.",
    price: 18000,
    category: "Sambal",
    tags: ["pedas", "fresh"],
    spicyLevel: 4,
    imageUrl: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "pedas", serve: "personal", temp: "dingin" },
  },
  {
    id: "kue-lapis-pandan",
    name: "Kue Lapis Pandan",
    description: "Kue lapis legit pandan wangi dengan lapisan lembut.",
    price: 32000,
    category: "Cemilan",
    tags: ["manis", "pandan"],
    imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "tidak pedas", serve: "personal", temp: "dingin" },
  },
  {
    id: "es-cincau-kelapa",
    name: "Es Cincau Kelapa",
    description: "Minuman segar cincau hitam, kelapa muda, dan gula aren.",
    price: 22000,
    category: "Minuman",
    tags: ["segar", "gula-aren"],
    imageUrl: "https://images.unsplash.com/photo-1527169402691-feff5539e52c?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "tidak pedas", serve: "personal", temp: "dingin" },
  },
  {
    id: "bakso-urat-beranak",
    name: "Bakso Urat Beranak",
    description: "Bakso urat isi telur puyuh, kuah kaldu tulang sapi.",
    price: 45000,
    category: "Mie & Bakso",
    tags: ["hangat", "kaya-rasa"],
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "tidak pedas", serve: "keluarga", temp: "hangat" },
  },
  {
    id: "mie-godog-jawa",
    name: "Mie Godog Jawa",
    description: "Mie telur basah dengan kaldu ayam kampung, topping kol dan tomat.",
    price: 38000,
    category: "Mie & Bakso",
    tags: ["comfort", "sedap"],
    imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    profile: { spice: "tidak pedas", serve: "personal", temp: "hangat" },
  }
];

export function getMenuData() {
  return menu;
}
