# PRD — Refactor Portofolio Akazell (porto) — Revisi v2

**Repo:** https://github.com/Akazelll/porto
**Live:** https://akazelll.my.id
**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion
**Tanggal revisi:** 12 September 2026
**Konteks pemicu:** Persiapan aplikasi ke **Apple Academy**

> **Catatan revisi:** Dokumen ini menggantikan PRD v1 (arah "Apple-clean" minimalis, palet Ivory/Charcoal/Apple Blue). Setelah melihat hasil implementasi awal (P1 + perbaikan hero), arah visual diganti total ke gaya yang lebih bold, gelap, dan foto-sentris, terinspirasi referensi template "Creatix" (agency landing page: dark theme, aksen neon, tipografi besar, stat bar, foto orang besar). **Semua requirement fungsional dari v1 tetap berlaku** — yang berubah murni arah visual/estetika.

---

## 1. Latar Belakang & Tujuan

Tujuan tidak berubah: membuat kesan pertama yang kuat untuk reviewer Apple Academy, membuktikan kemampuan eksekusi teknis, dan membuat portofolio yang tidak terasa templated. Yang berubah dari v1 adalah **bagaimana** kesan itu dicapai — bukan lewat minimalis ala Apple, tapi lewat tampilan yang bold, gelap, dan berani, dengan foto pribadi sebagai elemen utama (mengikuti gaya referensi visual yang diberikan).

## 2. Target Pengguna & Skenario Utama

**Tidak berubah dari v1.** Persona: reviewer/tim seleksi Apple Academy, waktu perhatian singkat, sensitif terhadap kualitas eksekusi visual dan teknis.

**Micro-goal wajib (tidak berubah):**
> Pengunjung melihat **minimal 1 halaman detail project** sebelum meninggalkan situs.

## 3. Fitur Wajib (tidak berubah dari v1)

| # | Fitur | Catatan |
|---|-------|---------|
| 1 | **Animasi saat scroll** | Wajib **re-trigger dua arah**: elemen animasi masuk saat scroll turun ke arahnya, dan animasi keluar saat scroll naik meninggalkannya, berulang setiap kali (bukan sekali per page load). |
| 2 | **Halaman detail project** | Halaman sendiri per project (`/projects/[slug]`), server-rendered agar SEO-friendly. |
| 3 | **Section "Hubungi Saya"** | Email/LinkedIn/GitHub, styled sesuai arah visual baru. |
| 4 | **Daftar Skills & Tools** | Kategori final: **Frontend** (Next.js, React, TypeScript, Tailwind CSS), **Backend** (Node.js, Express, Laravel, REST API), **Database** (MySQL, PostgreSQL), **Tools** (Git, Vercel, Figma, Postman). Tidak ada kategori ML/Networking. |

## 4. Arah Visual Baru — "Dark & Bold"

Referensi: template "Creatix" (dark theme, dominan hitam dengan aksen neon hijau, tipografi besar/tebal, stat bar angka, foto orang berukuran besar di banyak section, kartu servis bernomor, CTA block besar berwarna).

**Adaptasi untuk portofolio individu (bukan agency):**
- Warna aksen **diganti dari hijau neon → Neon Cyan**, supaya senada secara energi tapi tidak meniru mentah-mentah referensi.
- Section "Meet the Team" pada referensi **tidak dipakai** (tidak relevan untuk portofolio individu) — digantikan section Certificates yang sudah ada.
- Section "Our Services" pada referensi diadaptasi jadi **"Skills & Expertise"**: list bernomor (01–04) sesuai 4 kategori skill di atas, dengan interaksi expand/highlight seperti referensi.
- Foto orang di referensi diadaptasi jadi **foto pribadi asli** milik pengguna, dipakai besar di Hero dan minimal satu section lain (mis. About).
- Stat bar di bawah hero pada referensi diadaptasi memakai data pribadi asli (bukan angka fiktif agency):
  - **3+ Tahun Coding** — sejak 2023
  - **[X]+ Project** — dihitung otomatis dari repo GitHub asli milik `Akazelll` (**bukan fork**, lihat §8)
  - **Full-Stack Developer** — fokus peran

## 5. Diferensiasi

- Kombinasi **stat bar bergaya bold** (mengadaptasi referensi) + **diagram tech stack 3D interaktif** (elemen unik yang sudah dibangun di implementasi sebelumnya, direcolor ke tema gelap + cyan) sebagai satu-dua titik fokus interaktif yang jarang ada di portofolio developer lain.
- Pertimbangkan **CTA banner teks besar berulang (marquee-style)** di antara section, terinspirasi banner "Innovate + Inspire + Create" pada referensi — tapi dengan kalimat yang relevan untuk developer (mis. "BUILD · SHIP · ITERATE"), sebagai elemen identitas visual tambahan.

## 6. Retention Hook (tidak berubah dari v1)

Animasi scroll dua arah (§3.1) dan interaksi tech stack 3D (drag/klik) tetap jadi mekanisme utama supaya pengunjung terasa "main-main" dengan situsnya, bukan cuma membaca sekali.

## 7. Information Architecture

```
/                      → Landing (Hero + foto + stat bar, About, Skills & Expertise, Featured Projects, Certificates, Contact)
/projects              → Daftar semua project
/projects/[slug]       → Detail 1 project (studi kasus)
```
*(Tidak berubah dari v1 — perubahan murni pada styling & konten visual tiap section.)*

## 8. Prinsip Desain (Revisi)

### Palet warna (final, gelap)

| Peran | Nilai (usulan awal, dikonfirmasi ulang lewat DESIGN.md) | Catatan |
|---|---|---|
| Background | Near-black dingin, mis. `#0A0E12` | Bukan hitam pekat `#000000` — biar tidak "mati" |
| Surface/Card | Sedikit lebih terang dari bg, mis. `#141920` | Panel, card, navbar |
| Teks utama | Off-white, mis. `#F5F7FA` | |
| Teks sekunder | Abu kebiruan, mis. `#8A94A6` | |
| Accent | **Neon Cyan**, mis. `#00E5FF` | Dipakai untuk CTA, highlight, badge, elemen interaktif — porsi disesuaikan (boleh lebih berani/lebih luas dari aturan "sangat terbatas" di v1, karena arah barunya memang bold, bukan minimalis) |
| Border | Putih transparan tipis (~8–10%) | |

- **Tetap satu palet warna** (tidak perlu dark/light toggle) — sekarang temanya memang gelap secara permanen, bukan minimalis terang seperti v1.
- Tipografi tetap **Geist** (Sans + Mono, sudah diimplementasikan) — tapi skala ukuran dibuat lebih besar/tebal untuk headline, mengikuti kesan bold referensi.
- Foto pribadi jadi elemen visual utama, bukan ilustrasi/gradient abstrak — treatment foto perlu look premium (kontras cukup terhadap background gelap, bukan foto polos apa adanya).

## 9. Kebutuhan Teknis & Non-Fungsional

Sama seperti v1 (performa Lighthouse ≥90 mobile, aksesibilitas AA — perlu ekstra hati-hati karena tema gelap lebih rawan masalah kontras, responsif mobile-first, SEO per halaman project), ditambah:
- Jumlah project di stat bar dihitung dari GitHub API (`/users/Akazelll/repos`), **difilter hanya repo asli (bukan fork)**, fetched server-side dengan revalidate berkala, dengan fallback angka statis kalau fetch gagal.
- Aset foto pribadi perlu dioptimasi (`next/image`, format modern, ukuran wajar) supaya tidak menjatuhkan skor performa — ini risiko baru dibanding v1 yang minim foto.

## 10. Di Luar Cakupan (tidak berubah dari v1)

CMS/admin, blog, multi-bahasa, backend baru di luar contact form.

## 11. Status Implementasi Sebelumnya

Implementasi P1 (token warna/font/pembersihan komponen lama) dan perbaikan hero (gradient mesh + glass card + animasi dua arah) yang sudah dikerjakan **di bawah arah v1 (Apple-clean/terang) perlu diaudit ulang dan disesuaikan** ke arah v2 ini — bukan dibuang semua (mis. logika `ScrollReveal` dua arah dan fetch jumlah repo tetap relevan), tapi token warna, treatment hero, dan beberapa styling perlu dikerjakan ulang untuk tema gelap.

## 12. Rencana Kerja Selanjutnya

1. Agent audit ulang state implementasi saat ini terhadap PRD v2 ini.
2. Agent menghasilkan `DESIGN.md` v2 (token warna gelap final, spesifikasi tiap halaman/section termasuk stat bar & Skills-Expertise list bernomor & marquee CTA, treatment foto, motion spec, prioritas implementasi P1–P5 baru).
3. Saya review & approve `DESIGN.md` v2 sebelum implementasi lanjut — sama seperti alur sebelumnya.

---

### Open Questions
- Nilai hex final warna (usulan di §8 perlu dikonfirmasi/disesuaikan agent lewat kontras AA check di DESIGN.md).
- Foto pribadi mana saja yang akan dipakai, dan di section mana saja (Hero wajib; section lain menyusul).
- Apakah marquee CTA banner (§5) jadi dipakai atau di-drop kalau setelah dicoba terasa "terlalu ramai" untuk arah barunya.