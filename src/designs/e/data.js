// Design E local content (copy from the Figma frames; extra copy only for interactive states).
import { IMG } from '../../data/content.js'

export const NAV_LINKS = ['Produk', 'Batching Plant', 'Proyek', 'Kalkulator', 'Tentang']

export const HERO_TITLE = 'Beton ready-mix yang diproduksi jujur, dari 10 batching plant, tiba tepat di jam cor.'
export const HERO_CAP_L = 'PROYEK IRIS II — 1.200 m³ DALAM 14 JAM'
export const HERO_CAP_R = '06°10′S · 106°49′E'

// logo rows (1920 marquee rows + the 18-logo grid of the smaller frames)
const L = (f) => `/images/logos/${f}`
export const LOGO_GRID = Array.from({ length: 18 }, (_, i) => ({ src: L(`logo-${String(i).padStart(2, '0')}.png`) }))
const NAMES = ['Deltamas', 'Jababeka', 'Adhi Karya', 'Ciputra', 'Modernland', 'Lippo Group', 'Sinarmas Land', 'Bauer Pratama Indonesia', 'Agung Podomoro Land',
  'Paramount Land', 'Summarecon', 'Jaya Kusuma Sarana', 'Meinhardt', 'SMCC Utama Indonesia', 'Hans Jaya Utama', 'Woh Hup', 'APP Sinarmas', 'Gajah Tunggal']
LOGO_GRID.forEach((l, i) => { l.name = NAMES[i] })
export const LOGO_ROWS = [
  { offset: -40, items: Array.from({ length: 16 }, (_, i) => LOGO_GRID[i]) },
  { offset: -170, items: [LOGO_GRID[16], LOGO_GRID[17], ...[
    ['extra-f9806eff.png', 'Pepsi'], ['extra-a2b6c000.png', 'Shopee'], ['extra-046bf13f.png', 'Segari'], ['extra-9e4212b2.png', 'Wuling'],
    ['extra-8b4f8b95.png', 'Lazada'], ['extra-e99f4de3.png', 'Blibli'], ['extra-68ec5cbe.png', 'Jasa Marga'], ['extra-367d4d3a.png', 'PUPR'],
    ['extra-97968eb6.png', 'PLN'], ['extra-35ae7563.png', 'Angkasa Pura'], ['extra-4844d8a6.png', 'Jaya Property'], ['extra-93847877.png', 'Siloam'],
    ['extra-016b652e.png', 'Aoset'], ['extra-202e2de0.jpg', 'Krakatau'],
  ].map(([f, name]) => ({ src: L(f), name }))] },
  { offset: -90, items: [
    ['extra-f8a299f8.jpg', 'United Tractors'], ['extra-71c051b4.png', '2100 Industrial Town'], ['extra-82fcd906.png', 'Total Bangun Persada'], ['extra-91b313fd.png', 'Berca Buana Sakti'],
    ['extra-a9c6eebe.png', 'Park Serpong'], ['extra-985f65d3.png', 'Ikagriya'], ['extra-4abfdab8.jpg', 'Jaya Konstruksi'], ['extra-82ff1464.png', 'Murinda Iron Steel'],
    ['extra-e9ff0ec3.png', 'PIK 2'], ['extra-ef57b77f.jpg', 'Hotel Tentrem'], ['extra-436c90f3.png', 'Jakarta Garden City'], ['extra-3cecfdb2.png', 'Alam Sutera'],
    ['extra-d6f7e91d.png', 'Jagat Konstruksi'], ['extra-74950f53.png', 'Pulau Intan'], ['extra-2881e225.png', 'JCI'],
  ].map(([f, name]) => ({ src: L(f), name })) },
]

export const BLUEPRINT_TEXT = 'Batching plant terkomputerisasi dengan kontrol mutu di setiap batch, untuk beton yang konsisten dari truk pertama hingga terakhir.'
// callout label centres in the 1400 x 660 art box
export const CALLOUTS = [
  { label: 'SILO SEMEN', cx: 302, cy: -8 },
  { label: 'MIXER TOWER', cx: 566, cy: 34 },
  { label: 'KONVEYOR AGREGAT', cx: 906.5, cy: 136 },
  { label: 'BIN AGREGAT', cx: 1196, cy: 176 },
  { label: 'TRUK MIXER BRIK', cx: 662, cy: 644 },
]
export const STAGES = ['FONDASI', 'SILO SEMEN', 'MIXER TOWER', 'KONVEYOR AGREGAT', 'BIN AGREGAT', 'RUANG KONTROL', 'TRUK MIXER BRIK', 'ALIRAN BETON', 'DIMENSI']

export const SPEC_TEXT = 'Super Concrete: beton mutu tinggi dengan mix design terkontrol, untuk elemen struktur kritis dan durabilitas jangka panjang.'
export const SPEC_LIST = ['Kuat tekan tinggi & early strength untuk struktur kritis', 'Uji slump & benda uji di setiap truk yang tiba',
  'Opsi low carbon dengan semen alternatif SCM', 'Laporan mutu terdokumentasi per pengiriman']

export const CATALOG_TITLE = 'Beton untuk setiap tahap proyek, dari pondasi hingga atap.'

export const STEPS = [
  { tab: '01 KONSULTASI', title: 'Konsultasi teknis bersama engineer kami untuk menentukan mutu beton.',
    imgs: [['/images/plant-sunter.jpg', 'PLANT · SUNTER'], ['/images/p2.jpg', 'SURVEI · CITRA CITY'], ['/images/plant-legok.jpg', 'PLANT · LEGOK']] },
  { tab: '02 MIX DESIGN', title: 'Mix design dirancang dan diuji di laboratorium sesuai spesifikasi proyek.',
    imgs: [['/images/plant-cikarang.jpg', 'PLANT · CIKARANG'], ['/images/sup.jpg', 'SUPER CONCRETE · K-500'], ['/images/plant-balaraja.jpg', 'PLANT · BALARAJA']] },
  { tab: '03 PENJADWALAN', title: 'Penjadwalan mandiri dengan dispatch sentral, sehingga beton tiba sesuai urutan zona cor Anda.',
    imgs: [['/images/plant-alam-sutera.jpg', 'PLANT · ALAM SUTERA'], [IMG.pompa, 'POMPA BETON · IRIS'], [IMG.sentul, 'PENGECORAN · SENTUL']] },
  { tab: '04 PENGIRIMAN', title: 'Truk mixer berangkat dari plant terdekat, dipantau hingga tiba di lokasi cor.',
    imgs: [[IMG.fleet, 'ARMADA · TRUK MIXER'], [IMG.hero, 'PENGIRIMAN · IRIS II'], [IMG.p4, 'PENGECORAN · JALAN']] },
  { tab: '05 LAPORAN MUTU', title: 'Hasil uji slump dan benda uji terdokumentasi untuk setiap pengiriman.',
    imgs: [[IMG.mass, 'MASS CONCRETE · RAFT'], ['/images/plant-karawang-barat.jpg', 'PLANT · KARAWANG BARAT'], [IMG.low, 'BETON LOW CARBON']] },
]
export const STEP_DEFAULT = 2

export const SOLUTIONS_E = [
  { idx: '01', title: 'Gedung & High-Rise', desc: 'Suplai stabil untuk pengecoran struktur bertingkat, termasuk cor malam hari.', chips: ['Struktur kolom & balok', 'Pelat lantai & core wall', 'Pompa beton boom'], img: IMG.p1 },
  { idx: '02', title: 'Perumahan & Cluster', desc: 'Pengiriman terjadwal untuk rumah tapak dan cluster, dari volume kecil hingga besar.', chips: ['Pondasi & sloof', 'Dak beton', 'Jalan lingkungan'], img: IMG.p2 },
  { idx: '03', title: 'Industri & Gudang', desc: 'Beton mutu tinggi untuk lantai kerja, pabrik, dan gudang berbeban berat.', chips: ['Lantai gudang', 'Pondasi mesin', 'Rigid pavement'], img: '/images/plant-sentul.jpg' },
  { idx: '04', title: 'Jalan & Infrastruktur', desc: 'Volume besar dan cor tanpa jeda untuk jalan, jembatan, dan saluran.', chips: ['Rigid pavement', 'Box culvert', 'Pile cap jembatan'], img: IMG.p4 },
]

export const PROJECTS = [
  { title: 'IRIS II · 1.200 m³ dalam 14 jam', img: IMG.hero },
  { title: 'Sentul', img: IMG.sentul },
  { title: 'IRIS', img: IMG.p1 },
  { title: 'Citra City', img: IMG.p2 },
]

export const EDITORIAL = {
  title: 'KEJUJURAN DALAM SETIAP KUBIK BETON',
  body: 'Mutu sesuai PO, volume tanpa selisih. Komitmen yang kami produksi di setiap batching plant BRIK.',
}

// Jaringan table (1920 order differs from the smaller frames)
export const ADDRESS = { 'Soekarno Hatta': 'Jl. Soekarno Hatta, Kota Bandung, Jawa Barat 40614' }
export const ORDER_XL = ['Alam Sutera', 'Legok', 'Balaraja', 'Sunter', 'Bekasi Barat', 'Cikarang', 'Karawang Barat', 'Sentul', 'Sawangan', 'Soekarno Hatta']
