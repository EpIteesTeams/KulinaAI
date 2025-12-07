<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

<h1 align="center">🍽️ Ridha Foods - UMKM Kuliner</h1>

<p align="center">
  <strong>Platform e-commerce modern untuk UMKM kuliner dengan AI assistant terintegrasi</strong>
</p>

<p align="center">
  <a href="#-demo">Demo</a> •
  <a href="#-fitur-utama">Fitur</a> •
  <a href="#-teknologi">Tech Stack</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-arsitektur">Arsitektur</a> •
  <a href="#-api-reference">API</a> •
  <a href="#-kontribusi">Kontribusi</a>
</p>

---

## 📸 Demo

<table>
  <tr>
    <td align="center">
      <strong>🏠 Homepage</strong><br/>
      Hero section dengan statistik dan menu unggulan
    </td>
    <td align="center">
      <strong>🤖 AI Assistant</strong><br/>
      Chatbot multi-provider untuk rekomendasi menu
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>📋 Katalog Menu</strong><br/>
      Filter interaktif berdasarkan kategori
    </td>
    <td align="center">
      <strong>📄 Detail Menu</strong><br/>
      Halaman detail dengan pairing suggestions
    </td>
  </tr>
</table>

> 🔗 **Live Demo**: Jalankan `npm run dev` dan buka `http://localhost:3000`
> atau bisa akses mirror berikut
> https://testhac.biezz.my.id
> https://hackathonweb2.biezz.my.id
> https://kulinaai.biezz.my.id
> https://kulina-ai.vercel.app

---

## ✨ Fitur Utama

### 🏠 Landing Page yang Menarik
| Fitur | Deskripsi |
|-------|-----------|
| **Hero Section** | Statistik real-time (25K+ menu terjual, rating 4.8/5) dengan dual CTA |
| **Menu Showcase** | Grid menu unggulan dengan badge kategori dan label best seller |
| **Selling Points** | Animasi hover effect menggunakan Framer Motion |
| **Testimonials** | Review pelanggan dalam layout card yang elegan |
| **CTA Section** | Promosi catering dengan gradient background |

### 🤖 AI Chat Assistant (RAG-Style)
```
┌─────────────────────────────────────────────────────────────┐
│  🤖 Chatbot Features                                        │
├─────────────────────────────────────────────────────────────┤
│  ✅ Multi-provider: Claude, Gemini, Kolosal                 │
│  ✅ Context-aware dengan data menu UMKM                     │
│  ✅ Rekomendasi porsi & pairing otomatis                    │
│  ✅ Sanitasi input (redaksi email & telepon)                │
│  ✅ Suggestion chips untuk quick questions                  │
└─────────────────────────────────────────────────────────────┘
```

### 📋 Katalog Menu Interaktif
- **7 Filter Dinamis**: Semua, Pedas, Tidak Pedas, Keluarga, Personal, Dingin, Hangat
- **Responsive Grid**: Otomatis menyesuaikan jumlah kolom
- **Static Generation**: Pre-rendered untuk performa optimal
- **Detail Page**: Gambar HD, tags, dan CTA ke AI chat

### 🎨 Desain Modern
- 🌙 **Dark Theme** dengan mesh gradient yang elegan
- 🖱️ **Custom Cursor** dengan snap-to-element effect
- ✨ **Smooth Animations** menggunakan Framer Motion
- 📱 **Mobile-First** responsive design

---

## 🛠️ Teknologi

### Tech Stack Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
├─────────────────────────────────────────────────────────────┤
│  Next.js 14.2      │  App Router, SSG, API Routes           │
│  React 18.3        │  Server Components, Hooks               │
│  TypeScript 5.6    │  Full type safety                       │
│  Tailwind CSS 3.4  │  Utility-first styling                  │
│  Framer Motion 12  │  Animations & transitions               │
│  Lucide React      │  SVG icon library                       │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                        BACKEND                               │
├─────────────────────────────────────────────────────────────┤
│  API Routes        │  Serverless endpoints                   │
│  AI Proxy Layer    │  Multi-provider integration             │
│  Input Sanitizer   │  PII redaction & validation             │
└─────────────────────────────────────────────────────────────┘
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 14.2.10 | React framework |
| `react` | 18.3.1 | UI library |
| `typescript` | 5.6.3 | Type system |
| `tailwindcss` | 3.4.14 | CSS framework |
| `framer-motion` | 12.23.25 | Animations |
| `lucide-react` | 0.556.0 | Icons |
| `clsx` | 2.1.1 | Classname utility |
| `tailwind-merge` | 3.4.0 | Tailwind class merging |

---

## 🚀 Quick Start

### Prerequisites
```bash
node --version  # v18.0.0 atau lebih tinggi
npm --version   # v8.0.0 atau lebih tinggi
```

### Installation

```bash
# 1️⃣ Clone repository
git clone https://github.com/yourusername/ridha-foods.git
cd ridha-foods

# 2️⃣ Install dependencies
npm install

# 3️⃣ Setup environment (opsional untuk AI chat)
cp .env.example .env.local
# Edit .env.local dengan API key Anda

# 4️⃣ Jalankan development server
npm run dev
```

### 🌐 Buka di Browser
```
http://localhost:3000
```

### Environment Variables

Buat file `.env.local` di root project:

```env
# ═══════════════════════════════════════════════════════════════
# 🔑 AI PROVIDER CONFIGURATION
# ═══════════════════════════════════════════════════════════════

# Kolosal API (required untuk provider Kolosal)
KOLOSAL_API_KEY=your_kolosal_api_key_here
KOLOSAL_MODEL=Llama 4 Maverick

# ═══════════════════════════════════════════════════════════════
# 🔗 OPTIONAL: Override Provider URLs
# ═══════════════════════════════════════════════════════════════

# PROVIDER_BASEURL_CLAUDE=https://your-claude-endpoint.com
# PROVIDER_BASEURL_GEMINI=https://your-gemini-endpoint.com
# PROVIDER_BASEURL_KOLOSAL=https://api.kolosal.ai/v1/chat/completions
```

---

## 📁 Arsitektur

### Project Structure

```
📦 ridha-foods/
│
├── 📂 public/                    # Static assets
│   └── favicon.svg
│
├── 📂 src/
│   │
│   ├── 📂 app/                   # Next.js App Router
│   │   ├── 📄 layout.tsx         # Root layout (fonts, metadata)
│   │   ├── 📄 page.tsx           # Homepage
│   │   ├── 📄 globals.css        # Global styles
│   │   │
│   │   ├── 📂 menu/
│   │   │   ├── 📄 page.tsx       # Katalog menu + filter
│   │   │   └── 📂 [id]/
│   │   │       └── 📄 page.tsx   # Detail menu (SSG)
│   │   │
│   │   └── 📂 api/
│   │       ├── 📂 chat/
│   │       │   └── 📄 route.ts   # AI chat endpoint
│   │       └── 📂 health/
│   │           └── 📄 route.ts   # Health check
│   │
│   ├── 📂 components/            # React Components
│   │   ├── 📄 hero.tsx           # Hero section
│   │   ├── 📄 menu-showcase.tsx  # Menu grid
│   │   ├── 📄 selling-points.tsx # USP cards
│   │   ├── 📄 testimonials.tsx   # Customer reviews
│   │   ├── 📄 cta-section.tsx    # Call-to-action
│   │   ├── 📄 floating-chat.tsx  # 🤖 AI chatbot widget
│   │   ├── 📄 navbar.tsx         # Navigation
│   │   ├── 📄 cursor.tsx         # Custom cursor
│   │   ├── 📄 Tabs.tsx           # Tab component
│   │   ├── 📄 TabSelect.tsx      # Tab selector
│   │   └── 📂 ui/
│   │       └── 📄 card-hover-effect.tsx
│   │
│   ├── 📂 data/
│   │   └── 📄 menu.ts            # Menu data & types
│   │
│   └── 📂 lib/
│       ├── 📄 aiClient.ts        # AI provider integration
│       ├── 📄 aiSanitizer.ts     # Input sanitization
│       └── 📄 utils.ts           # Utility functions (cn)
│
├── 📄 tailwind.config.ts         # Tailwind configuration
├── 📄 next.config.mjs            # Next.js configuration
├── 📄 tsconfig.json              # TypeScript configuration
└── 📄 package.json               # Dependencies
```

### Component Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      layout.tsx                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  Cursor + Navbar                                      │    │
│  └─────────────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                    page.tsx                           │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐             │    │
│  │  │   Hero   │ │  Menu    │ │ Selling  │             │    │
│  │  │ Section  │ │ Showcase │ │  Points  │             │    │
│  │  └──────────┘ └──────────┘ └──────────┘             │    │
│  │  ┌──────────┐ ┌──────────┐                          │    │
│  │  │Testimoni │ │   CTA    │                          │    │
│  │  │   als    │ │ Section  │                          │    │
│  │  └──────────┘ └──────────┘                          │    │
│  └─────────────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────────────┐    │
│  │               FloatingChat (Fixed)                    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔌 API Reference

### `POST /api/chat`

AI chat endpoint dengan multi-provider support.

#### Request

```http
POST /api/chat HTTP/1.1
Content-Type: application/json

{
  "question": "Rekomendasi menu untuk 10 orang?",
  "provider": "claude",
  "context": "Katalog menu..."
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `question` | string | ✅ | Pertanyaan user |
| `provider` | string | ❌ | `claude` \| `gemini` \| `kolosal` (default: `claude`) |
| `context` | string | ❌ | Context menu (auto-generated jika tidak ada) |

#### Response

```json
{
  "message": "Untuk 10 orang, saya sarankan Paket Keluarga...",
  "provider": "claude"
}
```

#### Error Responses

| Status | Body | Cause |
|--------|------|-------|
| `400` | `{"error": "Pertanyaan kosong."}` | Empty question |
| `502` | `{"error": "Gagal memanggil AI"}` | AI provider error |

---

### `GET /api/health`

Health check endpoint.

#### Response

```json
{
  "status": "ok",
  "timestamp": "2024-12-07T10:00:00.000Z"
}
```

---

## 📊 Data Model

### MenuItem Type

```typescript
type MenuItem = {
  id: string;              // Unique identifier (slug)
  name: string;            // Nama menu
  description: string;     // Deskripsi menu
  price: number;           // Harga (IDR)
  category: string;        // Kategori
  tags: string[];          // Tags untuk filtering
  spicyLevel?: number;     // Level pedas 1-5
  bestSeller?: boolean;    // Flag best seller
  imageUrl: string;        // URL gambar (Unsplash)
  profile: {
    spice: "pedas" | "tidak pedas";
    serve: "keluarga" | "personal";
    temp: "hangat" | "dingin";
  };
};
```

### Sample Data

| Menu | Price | Category | Profile |
|------|-------|----------|---------|
| Rendang Rumah | Rp68.000 | Lauk Rumahan | 🌶️ Pedas, 👨‍👩‍👧‍👦 Keluarga, 🔥 Hangat |
| Ayam Bakar Madu | Rp54.000 | Lauk Rumahan | 🌿 Tidak Pedas, 👨‍👩‍👧‍👦 Keluarga, 🔥 Hangat |
| Nasi Liwet Komplit | Rp49.000 | Nasi Box | 🌿 Tidak Pedas, 👨‍👩‍👧‍👦 Keluarga, 🔥 Hangat |
| Sambal Matah Fresh | Rp18.000 | Sambal | 🌶️ Pedas, 👤 Personal, ❄️ Dingin |
| Es Cincau Kelapa | Rp22.000 | Minuman | 🌿 Tidak Pedas, 👤 Personal, ❄️ Dingin |

---

## 🎨 Design System

### Color Palette

```
┌─────────────────────────────────────────────────────────────┐
│  PRIMARY COLORS                                              │
├─────────────────────────────────────────────────────────────┤
│  Dark        #0b1021   ████████  Background utama           │
│  Brand 500   #2d6bfa   ████████  Primary brand color        │
│  Accent      #f59e0b   ████████  Highlights, CTAs           │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│  BRAND SCALE                                                 │
├─────────────────────────────────────────────────────────────┤
│  50   #f0f7ff   ░░░░░░░░                                    │
│  100  #d7e9ff   ░░░░░░░░                                    │
│  200  #b3d5ff   ▒▒▒▒▒▒▒▒                                    │
│  300  #82b6ff   ▒▒▒▒▒▒▒▒                                    │
│  400  #4d90ff   ▓▓▓▓▓▓▓▓                                    │
│  500  #2d6bfa   ████████                                    │
│  600  #1d4ae3   ████████                                    │
│  700  #173ab5   ████████                                    │
│  800  #153291   ████████                                    │
│  900  #132d78   ████████                                    │
└─────────────────────────────────────────────────────────────┘
```

### Typography

| Font | Usage | Weights |
|------|-------|---------|
| **Space Grotesk** | Headlines, display text | 400-700 |
| **Manrope** | Body text, paragraphs | 400-600 |

### Shadows

```css
/* Card shadow - untuk elevated components */
shadow-card: 0 25px 50px -12px rgba(0,0,0,0.3)

/* Soft shadow - untuk subtle elevation */
shadow-soft: 0 10px 30px rgba(0,0,0,0.12)
```

---

## 📝 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **Dev** | `npm run dev` | Start development server with hot reload |
| **Build** | `npm run build` | Create optimized production build |
| **Start** | `npm run start` | Run production server |
| **Lint** | `npm run lint` | Run ESLint for code quality |
| **Type Check** | `npm run typecheck` | TypeScript type checking |

---

## 🔧 Configuration Files

### `tailwind.config.ts`
- Custom font families (Space Grotesk, Manrope)
- Extended color palette dengan brand colors
- Custom shadows (card, soft)
- Mesh gradient background

### `next.config.mjs`
- Image optimization settings
- External image domains whitelist

### `tsconfig.json`
- Path aliases: `@/*` → `src/*`
- Strict mode enabled
- ES2017 target

---

## 🔒 Security Features

### Input Sanitization (`aiSanitizer.ts`)

```typescript
// Otomatis redaksi data sensitif
sanitizeQuestion("Email saya john@gmail.com")
// → "Email saya [REDACTED_EMAIL]"

sanitizeQuestion("WA 081234567890")
// → "WA [REDACTED_PHONE]"
```

### Server-Only Functions
- AI client hanya berjalan di server
- API keys tidak terekspos ke client
- Environment variable validation

---

## 🤝 Kontribusi

Kami menyambut kontribusi dari komunitas! 

### How to Contribute

```bash
# 1️⃣ Fork repository
# Klik tombol "Fork" di GitHub

# 2️⃣ Clone fork Anda
git clone https://github.com/YOUR_USERNAME/ridha-foods.git

# 3️⃣ Buat branch fitur
git checkout -b feature/amazing-feature

# 4️⃣ Commit perubahan
git commit -m "feat: add amazing feature"

# 5️⃣ Push ke branch
git push origin feature/amazing-feature

# 6️⃣ Buat Pull Request
# Buka GitHub dan klik "New Pull Request"
```

### Commit Convention

| Type | Description |
|------|-------------|
| `feat` | Fitur baru |
| `fix` | Bug fix |
| `docs` | Dokumentasi |
| `style` | Formatting, styling |
| `refactor` | Refactoring code |
| `test` | Testing |
| `chore` | Maintenance |

---

## 📄 License

```
MIT License

Copyright (c) 2024 Ridha Foods

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 📞 Kontak

<p align="center">
  <a href="mailto:order@ridhafoods.id">
    <img src="https://img.shields.io/badge/Email-order%40ridhafoods.id-blue?style=for-the-badge&logo=gmail" alt="Email" />
  </a>
</p>

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide](https://lucide.dev/) - Beautiful icons
- [Unsplash](https://unsplash.com/) - Free images

---

<p align="center">
  <strong>Made with ❤️ for UMKM Indonesia 🇮🇩</strong>
</p>

<p align="center">
  <a href="#️-ridha-foods---umkm-kuliner">⬆️ Kembali ke Atas</a>
</p>
