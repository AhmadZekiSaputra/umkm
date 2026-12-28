# 🚀 Panduan Promosi UMKMKit di Upwork & TikTok

Selamat! Website **UMKMKit** sudah siap digunakan sebagai **Live Demo Portofolio + Free Tool (Lead Magnet)** untuk menarik klien UMKM lokal (via TikTok) maupun klien internasional (via Upwork).

---

## 1. Cara Edit Identitas Brand Anda (Cukup 1 File!)

Buka file `data.js` di folder ini, lalu ubah bagian paling atas (`SITE_CONFIG`):

```js
const SITE_CONFIG = {
  brandName: "UMKM",
  brandSuffix: "Kit",
  ownerName: "Nama Anda / Studio Anda",
  whatsappNumber: "6281234567890", // Format internasional tanpa + dan tanpa 0 di depan
  upworkUrl: "https://www.upwork.com/freelancers/~GANTI_ID_ANDA",
  tiktokHandle: "@username_tiktok_anda",
  email: "emailanda@gmail.com",
};
```

Simpan file → refresh browser → seluruh tombol WhatsApp, Upwork, footer, dan nama brand langsung ter-update otomatis!

---

## 2. Cara Deploy Gratis ke Internet (Supaya Bisa Di-share Link-nya)

Website ini dibuat **100% statis (tanpa server/database rumit)** sehingga super cepat dan gratis di-host selamanya:

### Opsi A — Paling Mudah: Netlify Drop (2 Menit)
1. Buka https://app.netlify.com/drop
2. Login gratis (bisa pakai Google / GitHub)
3. Tarik (drag & drop) seluruh folder `d:\projeck\UMKM` ke halaman Netlify Drop
4. Dapatkan link aktif gratis seperti `https://umkmkit-studio.netlify.app`!

### Opsi B — Vercel / GitHub Pages
1. Upload seluruh file proyek ke repository GitHub
2. Aktifkan **GitHub Pages** atau hubungkan ke **Vercel**
3. Link portofolio Anda siap dipasang di bio TikTok & profil Upwork!

---

## 3. Kenapa Website Ini Efektif Menarik Klien?

| Masalah Freelancer Biasa | Solusi dengan UMKMKit |
|---|---|
| Cuma kirim screenshot statis | Klien bisa **klik langsung, coba keranjang WA, hitung HPP, & cetak nota!** |
| Susah viral di TikTok | Ada **4 tools gratis** yang bikin pemilik UMKM mau *Save* & *Share* video Anda |
| Klien bingung tampilannya cocok untuk bisnisnya atau tidak | Ada **switcher 4 niche (Kopi, Bakery, Fashion, Laundry)** + **4 tema warna instan** |
| Susah pitching di Upwork | Ada **toggle bahasa `ID / EN`** + harga otomatis berubah **Rupiah ↔ USD** |

---

## 4. 3 Skrip Video TikTok Siap Rekam (Durasi 25–40 Detik)

> **Tips rekam:** Buka website di browser laptop (atau HP), gunakan mode layar penuh, dan klik tombol **ganti tema warna** di pojok kanan atas untuk efek visual yang "satisfying"!

### 🎬 Video 1 — Hook "Jualan Ramai Tapi Tidak Untung" (Target: Pemilik UMKM)
- **0–3 detik (Hook):** *"Jualan kopi atau kue tiap hari ramai, tapi kok uangnya nggak pernah ngumpul? Bisa jadi kamu salah hitung HPP!"*
- **3–20 detik (Demo layar):** Klik tab **Kalkulator HPP** → pilih preset **Kopi Susu** → ubah biaya admin / target margin → tunjukkan hasil **Harga Jual Ideal** & grafik breakdown otomatis.
- **20–32 detik (Plot twist / Demo bonus):** *"Di website gratis yang saya bikin ini juga ada katalog order WhatsApp, generator nota PDF, sampai buku kas mini."*
- **32–40 detik (CTA):** *"Mau coba gratis? Link ada di bio! Mau saya buatkan versi custom pakai nama & logo usaha kamu? Komen `MAU` atau klik WA di bio."*

### 🎬 Video 2 — Hook "Transformasi 1 Website untuk 4 Bisnis" (Target: Pemilik Jasa Web / Klien)
- **0–3 detik (Hook):** *"POV: Kamu punya 1 website yang bisa berubah jadi toko kopi, bakery, butik, sampai laundry dalam 1 detik!"*
- **3–22 detik (Demo layar):** Klik tab **Katalog & Kasir WA** → klik tombol **Kopi & F&B**, lalu **Bakery**, lalu **Fashion**, lalu **Laundry** sambil ganti **bulatan warna tema** di bar hitam paling atas!
- **22–32 detik (Checkout WA):** Tambahkan 2 produk ke keranjang → buka keranjang → tunjukkan pesan order WhatsApp terformat rapi otomatis.
- **32–40 detik (CTA):** *"Klien tinggal klik, langsung masuk WA kamu. Mau dibikinin kayak gini buat bisnis kamu? Cek bio sekarang!"*

### 🎬 Video 3 — Hook "Bikin Nota Profesional Gratis Tanpa Aplikasi" (Target: Admin Online Shop)
- **0–3 detik (Hook):** *"Stop kirim rincian pesanan berantakan lewat chat! Pakai pembuat nota digital ini cuma 15 detik."*
- **3–22 detik (Demo layar):** Buka tab **Generator Nota** → ubah nama toko & status ke `LUNAS` → klik **Cetak / Simpan PDF** → tunjukkan preview struk yang bersih & profesional.
- **22–35 detik (CTA):** *"100% gratis, langsung dari HP atau laptop. Save video ini biar nggak hilang, atau DM kalau mau website custom untuk usaha kamu."*

---

## 5. Template Profil & Proposal Upwork (Bahasa Inggris)

### Judul Project Catalog / Gig Upwork
> **I will build a fast, mobile-friendly small business catalog website with WhatsApp ordering**

### Ringkasan Profil Upwork (Snippet)
> I help small businesses (SMEs), cafes, bakeries, boutiques, and local service brands turn social media visitors into paying customers with clean, fast, conversion-focused websites.
>
> What I build:
> - Mobile-first product catalogs with instant cart & automated WhatsApp / inquiry checkout
> - Built-in business tools (pricing calculators, digital invoice generators, simple cashflow dashboards)
> - Fast static deployment (Netlify / Vercel / Cloudflare) with zero bloated monthly maintenance fees
> - Multi-language & custom brand color systems
>
> **Live Interactive Demo:** [TEMPEL LINK NETLIFY/VERCEL ANDA DI SINI]

### Template Proposal Upwork (Siap Copy-Paste)
> Hi [Client Name],
>
> I saw you are looking for a clean, easy-to-use website for your [type of business, e.g., cafe / bakery / boutique / service brand] so customers can browse and order seamlessly.
>
> Instead of just telling you what I can build, you can click through a live interactive demo I created specifically for small businesses here:
> 👉 [LINK_NETLIFY_ANDA] (switch the top-right toggle to **EN** and try switching the business niches & color themes!)
>
> For your project, I can customize:
> 1. Your exact brand colors, typography, product photos, and pricing
> 2. Mobile-first catalog + cart checkout directly to WhatsApp / email / payment instructions
> 3. Optional extra tools (custom invoice generator, quote calculator, or lead form)
>
> Delivery time: 3–5 days with free revisions and deployment setup. Happy to jump on a quick message or record a 1-minute Loom walkthrough tailored to your business!
>
> Best regards,
> [Your Name]

---

## 6. Saran Strategi Closing Pertama
1. **Pasang harga perkenalan (Early Bird)** untuk 3 klien pertama di TikTok (misal Rp 350.000 – Rp 750.000) agar cepat dapat testimoni & video review.
2. **Minta izin rekam hasil jadi** klien pertama → jadikan konten **"Before / After UMKM Go Digital"** di TikTok.
3. **Di Upwork**, selalu kirimkan **link live demo** + sebutkan 1 ide spesifik untuk bisnis klien di kalimat pertama proposal.
