// Local data for design D (copy as in the Figma frames; extra states written for the interactive bits).
import { IMG, PLANTS } from '../../data/content.js'

export const NAV_LINKS = ['Beranda', 'Tentang Kami', 'Katalog Produk', 'Kalkulator Volume', 'Batching Plant', 'Proyek']

// 1920 logo marquee rows (Figma "Logo Rows")
const L = (h) => `/images/logos/${h}.png`
export const LOGO_ROWS = [
  ['deltamas', 'jababeka', 'adhi', 'ciputra', 'modernland', 'lippo', 'sinarmas', 'bauer', 'podomoro', 'paramount', 'sumarecon', 'jayakusuma', 'meinhardt', 'smcc', 'hansjaya', 'wohhup']
    .map((n, i) => ({ name: n, src: L(`logo-${String(i).padStart(2, '0')}`) })),
  [['app-snrms', 'logo-16'], ['gajahtunggal', 'logo-17'], ['pepsi', 'extra-f9806eff'], ['shopee', 'extra-a2b6c000'], ['segari', 'extra-046bf13f'], ['wuling', 'extra-9e4212b2'],
    ['lazada', 'extra-8b4f8b95'], ['blibli', 'extra-e99f4de3'], ['jasamarga', 'extra-68ec5cbe'], ['pupr', 'extra-367d4d3a'], ['pln', 'extra-97968eb6'], ['angkasa', 'extra-35ae7563'],
    ['jayaproperty', 'extra-4844d8a6'], ['siloam', 'extra-93847877'], ['aoset', 'extra-016b652e'], ['krakatau', 'extra-202e2de0.jpg']]
    .map(([n, f]) => ({ name: n, src: f.endsWith('.jpg') ? `/images/logos/${f}` : L(f) })),
  [['unitedtractors', 'extra-f8a299f8.jpg'], ['2100', 'extra-71c051b4'], ['totalbangunpersada', 'extra-82fcd906'], ['bercabuana', 'extra-91b313fd'], ['parkserpong', 'extra-a9c6eebe'],
    ['ikagriya', 'extra-985f65d3'], ['jayakonstruksi', 'extra-4abfdab8.jpg'], ['murinda', 'extra-82ff1464'], ['pik2', 'extra-e9ff0ec3'], ['hoteltentrem', 'extra-ef57b77f.jpg'],
    ['jakartagc', 'extra-436c90f3'], ['alamsutera', 'extra-3cecfdb2'], ['jagatkonstruksi', 'extra-d6f7e91d'], ['pulauintan', 'extra-74950f53'], ['jci', 'extra-2881e225']]
    .map(([n, f]) => ({ name: n, src: f.endsWith('.jpg') ? `/images/logos/${f}` : L(f) })),
]

export const SOLUTIONS_D = [
  { idx: '01', title: 'Gedung & High-Rise', desc: 'Suplai stabil untuk pengecoran struktur bertingkat, termasuk cor malam hari.', chips: ['Struktur kolom & balok', 'Pelat lantai & core wall', 'Pompa beton boom'], img: IMG.p1 },
  { idx: '02', title: 'Perumahan & Cluster', desc: 'Pengiriman fleksibel untuk pondasi, sloof, dan jalan lingkungan di kawasan hunian.', chips: ['Pondasi & sloof', 'Jalan lingkungan', 'Truk mixer kecil'], img: IMG.p2 },
  { idx: '03', title: 'Industri & Gudang', desc: 'Volume besar untuk lantai kerja dan slab gudang dengan mutu yang konsisten.', chips: ['Lantai kerja rigid', 'Slab & pondasi mesin', 'Cor volume besar'], img: IMG.p3 },
  { idx: '04', title: 'Jalan & Infrastruktur', desc: 'Beton mutu tinggi untuk perkerasan kaku, jembatan, dan saluran drainase.', chips: ['Rigid pavement', 'Box culvert & drainase', 'Mutu K-350 ke atas'], img: IMG.p4 },
]

export const PROJECTS = [
  { key: 'iris2', title: 'IRIS II · 1.200 m³ dalam 14 jam', img: IMG.hero },
  { key: 'sentul', title: 'Sentul', img: IMG.sentul },
  { key: 'iris', title: 'IRIS', img: IMG.p1 },
  { key: 'citra', title: 'Citra City', img: IMG.p2 },
]

export const REGIONS = ['Semua Plant', 'Banten', 'DKI Jakarta', 'Jawa Barat']
export { PLANTS }

export const FEATURES = [
  { icon: 'calculator', title: 'Kalkulator Volume', desc: 'Hitung kebutuhan m³ sebelum memesan, tanpa selisih di lapangan.', link: 'Coba Kalkulator' },
  { icon: 'calendar', title: 'Penjadwalan Mandiri', desc: 'Atur jadwal cor sendiri melalui Portal Pelanggan BRIK.', link: 'Masuk Portal' },
  { icon: 'flask', title: 'Uji Mutu Tiap Truk', desc: 'Slump test dan benda uji terdokumentasi di setiap pengiriman.', link: 'Standar Mutu' },
  { icon: 'leaf', title: 'Opsi Low Carbon', desc: 'Beton dengan SCM untuk proyek yang mengejar target hijau.', link: 'Beton Low Carbon' },
]

export const CONTACTS = [
  { icon: 'wa', title: 'WhatsApp Sales', desc: '+62 882-00-000-1001' },
  { icon: 'clock', title: 'Jam Operasional', desc: 'Senin – Sabtu, 08.00 – 17.00 · Dispatch 24 jam' },
  { icon: 'user', title: 'Portal Pelanggan', desc: 'Pantau pesanan, jadwal cor & invoice' },
  { icon: 'pin', title: 'Plant Terdekat', desc: '10 lokasi di Banten, DKI Jakarta & Jawa Barat' },
]

export const MARQUEE_WORDS = ['Beton Jujur', 'Tiba On Time', 'Low Carbon', '10 Batching Plant']

// featured map cards shown before the visitor interacts (as drawn in the design)
export const MAP_FEATURED = ['Soekarno Hatta', 'Bali Mengwi']
export const PIN_ADDRESS = { 'Soekarno Hatta': 'Jl. Soekarno Hatta, Kota Bandung, Jawa Barat 40614' }
export const PIN_TITLE = { 'Soekarno Hatta': 'Soekarno Hatta, Kota Bandung' }
