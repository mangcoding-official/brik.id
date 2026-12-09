// Shared BRIK content used by both landing pages (copy taken from the Figma designs).
export const COLORS = {
  navy: '#161C2D', navy2: '#1D242D', navy3: '#2F3A4F', red: '#C81F1E', red5: '#E32726', yellow: '#FFCD03',
  slate6: '#546881', slate4: '#8A98AB', slate3: '#A9B4C4', slate2: '#C9D1DC', n300: '#E4E7EC', n100: '#F5F6F8', white: '#FFFFFF', ink: '#212121',
}

export const IMG = {
  hero: '/images/hero.jpg', heroE: '/images/heroE.jpg', rmc: '/images/rmc.jpg', sup: '/images/sup.jpg', mass: '/images/mass.jpg',
  low: '/images/low.jpg', fleet: '/images/fleet.jpg', p1: '/images/p1.jpg', p2: '/images/p2.jpg', p3: '/images/p3.jpg', p4: '/images/p4.jpg',
  sentul: '/images/sentul.jpg', pompa: '/images/pompa.jpg', alsut: '/images/alsut.jpg',
}

export const LOGOS = Array.from({ length: 18 }, (_, i) => `/images/logos/logo-${String(i).padStart(2, '0')}.png`)

export const PLANTS = [
  { name: 'Alam Sutera', area: 'Kota Tangerang Selatan', region: 'Banten', img: '/images/plant-alam-sutera.jpg' },
  { name: 'Legok', area: 'Kab. Tangerang', region: 'Banten', img: '/images/plant-legok.jpg' },
  { name: 'Balaraja', area: 'Kab. Tangerang', region: 'Banten', img: '/images/plant-balaraja.jpg' },
  { name: 'Bekasi Barat', area: 'Kota Bekasi', region: 'Jawa Barat', img: '/images/plant-bekasi-barat.jpg' },
  { name: 'Cikarang', area: 'Kab. Bekasi', region: 'Jawa Barat', img: '/images/plant-cikarang.jpg' },
  { name: 'Sentul', area: 'Kab. Bogor', region: 'Jawa Barat', img: '/images/plant-sentul.jpg' },
  { name: 'Sunter', area: 'Jakarta Utara', region: 'DKI Jakarta', img: '/images/plant-sunter.jpg' },
  { name: 'Karawang Barat', area: 'Kab. Karawang', region: 'Jawa Barat', img: '/images/plant-karawang-barat.jpg' },
  { name: 'Sawangan', area: 'Kota Depok', region: 'Jawa Barat', img: '/images/plant-sawangan.jpg' },
  { name: 'Soekarno Hatta', area: 'Kota Bandung', region: 'Jawa Barat', img: '/images/plant-soekarno-hatta.jpg' },
]

export const SOON = [
  { name: 'Bandung Barat', region: 'Jawa Barat' }, { name: 'Semarang', region: 'Jawa Tengah' }, { name: 'Semarang Kendal', region: 'Jawa Tengah' },
  { name: 'Bali Mengwi', region: 'Bali' }, { name: 'Bali Sesetan', region: 'Bali' },
]

export const LOCATION_GROUPS = [
  { name: 'Jabodetabek Utara', cities: ['Sunter, Jakarta Utara'] },
  { name: 'Jabodetabek Barat', cities: ['Balaraja, Kab. Tangerang', 'Legok, Kab. Tangerang', 'Alam Sutera, Kota Tangerang'] },
  { name: 'Jabodetabek Selatan', cities: ['Sentul, Kab. Bogor', 'Sawangan, Kota Depok'] },
  { name: 'Jabodetabek Timur', cities: ['Bekasi Barat, Kota Bekasi', 'Cikarang, Kab. Bekasi'] },
  { name: 'Jawa Barat', cities: ['Karawang Barat, Kab. Karawang', 'Soetta, Kota Bandung'] },
]

export const PRODUCTS = [
  { idx: '01', tag: 'K-100 – K-500', title: 'Ready-Mix Concrete', desc: 'Struktur & non-struktur dengan mix design terkontrol.', img: IMG.rmc },
  { idx: '02', tag: 'MUTU TINGGI', title: 'Super Concrete', desc: 'Untuk elemen struktur kritis & early strength.', img: IMG.sup },
  { idx: '03', tag: 'VOLUME BESAR', title: 'Mass Concrete', desc: 'Raft foundation & pile cap, cor tanpa jeda.', img: IMG.mass },
  { idx: '04', tag: 'SCM', title: 'Beton Low Carbon', desc: 'Semen alternatif ramah lingkungan.', img: IMG.low },
]

export const SOLUTIONS = [
  { idx: '01', title: 'Gedung & High-Rise', desc: 'Suplai stabil untuk pengecoran struktur bertingkat, termasuk cor malam hari.', chips: ['Struktur kolom & balok', 'Pelat lantai & core wall', 'Pompa beton boom'], img: IMG.p1 },
  { idx: '02', title: 'Perumahan & Cluster', img: IMG.p2 },
  { idx: '03', title: 'Industri & Gudang', img: IMG.p3 },
  { idx: '04', title: 'Jalan & Infrastruktur', img: IMG.p4 },
]

export const PHONE = '+62 882-00-000-1001'
export const EMAIL = 'hello@brik.id'
