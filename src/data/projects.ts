import type { ImageMetadata } from 'astro';

import aura from '../assets/aura.png';
import blooms from '../assets/blooms.png';
import crown from '../assets/crown.png';
import dearme from '../assets/dearme.png';
import kembara from '../assets/kembara.png';
import nusa from '../assets/nusa.png';
import rosenufa from '../assets/rosenufa.png';
import space from '../assets/space.png';

export interface Project {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  description: string;
  image: ImageMetadata;
  alt: string;
}

export const projects: Project[] = [
  {
    id: 'kembara-nusantara',
    title: 'Kembara Nusantara Travel',
    category: 'Travel',
    problem: 'Info Paket Wisata Tercecer',
    solution: 'Katalog Open Trip Terstruktur',
    description:
      'Menata paket open trip dan itinerary dalam satu alur yang rapi, sehingga calon wisatawan bisa membandingkan pilihan dan langsung menghubungi tim tanpa banyak bertanya.',
    image: kembara,
    alt: 'Tampilan beranda website Kembara Nusantara Travel dengan hero pegunungan',
  },
  {
    id: 'dearme-petals',
    title: 'Dearme Petals',
    category: 'Florist',
    problem: 'Terbatas di Format Linktree',
    solution: 'Website Brand Eksklusif',
    description:
      'Naik kelas dari link bio sederhana menjadi website utuh yang menampilkan katalog bunga artifisial, cerita brand, dan alur pemesanan yang jelas.',
    image: dearme,
    alt: 'Tampilan beranda website Dearme Petals dengan rangkaian bunga artifisial',
  },
  {
    id: 'space-craft-studio',
    title: 'Space Craft Studio',
    category: 'Interior',
    problem: 'Portofolio Interior Sulit Diakses',
    solution: 'Landing Page + Kalkulator Biaya',
    description:
      'Memperkenalkan layanan desain interior untuk apartemen studio lewat halaman yang menonjolkan contoh ruang, kalkulator estimasi, dan jadwal survei gratis di Jabodetabek.',
    image: space,
    alt: 'Tampilan beranda website Space Craft Studio dengan foto ruang tamu',
  },
  {
    id: 'nusa-selera-catering',
    title: 'Nusa Selera Catering',
    category: 'Catering',
    problem: 'Menu & Layanan Tersebar',
    solution: 'Company Profile Catering',
    description:
      'Menyatukan paket katering, galeri hidangan, dan alur reservasi dalam satu halaman elegan, memudahkan calon klien melihat kesesuaian menu untuk acara mereka.',
    image: nusa,
    alt: 'Tampilan beranda website Nusa Selera Catering dengan galeri hidangan',
  },
  {
    id: 'rosenufa-florist',
    title: 'Rosenufa Florist',
    category: 'Florist',
    problem: 'Katalog Gambar Berantakan',
    solution: 'Katalog Visual Rapi & Terstruktur',
    description:
      'Menata etalase buket dan bunga papan agar pelanggan dapat memilih berdasarkan jenis acara dengan mudah, lengkap dengan ulasan pelanggan.',
    image: rosenufa,
    alt: 'Tampilan beranda website Rosenufa Florist dengan rangkaian bunga papan',
  },
  {
    id: 'blooms-and-craft',
    title: 'Blooms and Craft',
    category: 'Florist',
    problem: 'Brand Belum Punya Etalase Digital',
    solution: 'Landing Page Artisanal Florist',
    description:
      'Membangun etalase digital untuk rangkaian bunga segar dan dried flowers buatan tangan, dengan alur pesan langsung ke WhatsApp dan informasi same-day delivery.',
    image: blooms,
    alt: 'Tampilan beranda website Blooms and Craft dengan foto florist merangkai bunga',
  },
  {
    id: 'crown-floral-corporate',
    title: 'Crown Floral Corporate',
    category: 'Florist',
    problem: 'Kebutuhan B2B Butuh Kredibilitas',
    solution: 'Website Corporate Florist',
    description:
      'Menampilkan layanan karangan bunga papan dan event perusahaan secara profesional, didukung informasi invoice, faktur pajak, dan SLA pengiriman yang jelas.',
    image: crown,
    alt: 'Tampilan beranda website Crown Floral Corporate dengan hero layanan bunga papan',
  },
  {
    id: 'aura-fleur',
    title: 'Aura Fleur',
    category: 'Florist',
    problem: 'Kesan Premium Belum Tersampaikan',
    solution: 'Website Haute Couture Florist',
    description:
      'Menghadirkan pengalaman visual mewah untuk layanan florist haute couture, lengkap dengan koleksi pilihan, konsultasi bespoke, dan bukti kepuasan klien.',
    image: aura,
    alt: 'Tampilan beranda website Aura Fleur Atelier dengan rangkaian bunga premium',
  },
];
