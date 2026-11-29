export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  name: string;
  badge: string;
  price: string;
  period: string;
  desc: string;
  isPopular: boolean;
  features: PricingFeature[];
  ctaText: string;
  href: string;
}

export interface Faq {
  q: string;
  a: string;
}

const waLink = (plan: string) =>
  `https://wa.me/628982177722?text=${encodeURIComponent(
    `Halo Studion Web, saya tertarik dengan paket ${plan}`
  )}`;

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    badge: 'Kebutuhan Dasar',
    price: 'Rp 800.000',
    period: 'sekali bayar',
    desc: 'Solusi hemat untuk kebutuhan profil bisnis dasar yang simpel dan cepat tayang.',
    isPopular: false,
    features: [
      { text: 'Basic Domain (1 tahun pertama)', included: true },
      { text: 'Hosting (Shared)', included: true },
      { text: '1 Halaman Utama + 1 Halaman Detail', included: true },
      { text: 'SSL & Keamanan Website', included: true },
      { text: 'Responsive Design (HP & Desktop)', included: true },
      { text: 'WhatsApp Direct CTA', included: true },
      { text: '1x Revisi Layout & Konten', included: true },
      { text: 'Garansi Maintenance 7 Hari', included: true },
      { text: 'Custom Domain (.com / .id)', included: false },
      { text: 'Penulisan Copywriting Persuasif', included: false },
      { text: 'Basic SEO & Google Search Console', included: false },
      { text: 'Form Booking Otomatis ke WA', included: false },
    ],
    ctaText: 'Pilih Starter',
    href: waLink('Starter'),
  },
  {
    name: 'Professional',
    badge: 'Best Value',
    price: 'Rp 1.200.000',
    period: 'sekali bayar',
    desc: 'Pilihan paling ideal untuk membangun kepercayaan brand, lengkap dengan domain resmi dan optimasi dasar agar mudah ditemukan di Google.',
    isPopular: true,
    features: [
      { text: 'Custom Domain (.com / .id) (Aktif 1 Tahun)', included: true },
      { text: 'Hosting (Shared)', included: true },
      { text: '3 Halaman Utama + Halaman Detail', included: true },
      { text: 'SSL & Keamanan Website', included: true },
      { text: 'Responsive Design (HP & Desktop)', included: true },
      { text: 'WhatsApp Direct CTA', included: true },
      { text: 'Custom Design sesuai Branding', included: true },
      { text: 'Bantuan Penulisan Copywriting Persuasif', included: true },
      { text: 'Basic SEO & Setup Google Search Console', included: true },
      { text: '2x Revisi Layout & Konten', included: true },
      { text: 'Garansi Maintenance 14 Hari', included: true },
      { text: 'Form Booking Otomatis ke WA', included: false },
    ],
    ctaText: 'Pilih Professional',
    href: waLink('Professional'),
  },
  {
    name: 'Premium',
    badge: 'Fitur & Tampilan Maksimal',
    price: 'Rp 1.900.000',
    period: 'sekali bayar',
    desc: 'Paket lengkap untuk performa bisnis maksimal, siap ditemukan di Google, dengan fitur interaktif dan prioritas penuh.',
    isPopular: false,
    features: [
      { text: 'Custom Domain (.com / .id) (Aktif 1 Tahun)', included: true },
      { text: 'Hosting', included: true },
      { text: 'Hingga 5 Halaman Utama + Halaman Detail', included: true },
      { text: 'SSL & Keamanan Website', included: true },
      { text: 'Responsive Design (HP & Desktop)', included: true },
      { text: 'WhatsApp Direct CTA', included: true },
      { text: 'Custom Design Interaktif & Animasi Halus', included: true },
      { text: 'Copywriting Lengkap & Mendalam', included: true },
      { text: 'Basic SEO & Setup Google Search Console', included: true },
      { text: 'Integrasi Peta Lokasi (Google Maps)', included: true },
      { text: 'Form Booking / Pemesanan Otomatis ke WA', included: true },
      { text: '3x Revisi Layout & Konten', included: true },
      { text: 'Garansi Maintenance 30 Hari', included: true },
    ],
    ctaText: 'Pilih Premium',
    href: waLink('Premium'),
  },
];

export const faqs: Faq[] = [
  {
    q: 'Apakah harga di atas sudah termasuk Domain dan Hosting?',
    a: 'Sudah. Semua paket sudah mencakup setup hosting dan bantuan konfigurasi domain sesuai paket yang dipilih, tanpa biaya tersembunyi.',
  },
  {
    q: 'Berapa lama proses pengerjaan websitenya?',
    a: 'Rata-rata pengerjaan memakan waktu 3–7 hari kerja tergantung dari kelengkapan materi dan kompleksitas paket yang dipilih.',
  },
  {
    q: 'Bagaimana jika saya memiliki alokasi anggaran khusus?',
    a: 'Sangat fleksibel. Anda dapat mendiskusikannya langsung via WhatsApp untuk penyesuaian ruang lingkup fitur sesuai anggaran yang disiapkan.',
  },
];
