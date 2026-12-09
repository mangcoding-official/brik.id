# BRIK Mix — Landing Page

Dua desain landing page BRIK Mix (beton ready-mix), dibangun dengan Vite + React.

- **Desain 1** (`#d`): Practical B2B, terang, Montserrat. Animasi sederhana dengan GSAP.
- **Desain 2** (`#e`): Architectural Dark, navy, Geist. Animasi advanced dengan GSAP (ScrollTrigger, SplitText, DrawSVG, Flip) + Lenis smooth scroll.

Toggle di kanan bawah untuk berpindah desain.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output ke dist/
npm run preview
```

Tambahkan `?static` di URL untuk menampilkan semua animasi dalam keadaan akhir (untuk screenshot/QA). Animasi juga otomatis nonaktif bila pengguna memilih *reduce motion*.

## Struktur

```
src/
  App.jsx               # toggle desain + lazy-load
  data/                 # konten & data peta bersama
  designs/d/            # Desain 1
  designs/e/            # Desain 2
public/images/          # foto proyek, plant & logo klien
```

Breakpoint: `>=1600` (desain 1920), `1024–1599` (1440), `600–1023` (768), `<600` (390).
