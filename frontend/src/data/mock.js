// Mock data for DPMPTSP Kota Magelang modern redesign

export const agency = {
  name: "DPMPTSP Kota Magelang",
  fullName: "Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu Kota Magelang",
  tagline: "APIK Melayani",
  motto: "Akuntabel · Profesional · Integritas · Kolaboratif · Melayani",
  address: "Jl. Jend. Sarwo Edhie Wibowo No.2, Kedungsari, Kec. Magelang Utara, Kota Magelang, Jawa Tengah 56114",
  phone: "(0293) 365050",
  email: "dpmptsp@magelangkota.go.id",
  hours: "Senin - Kamis: 07.30 - 15.30 WIB · Jumat: 07.30 - 14.30 WIB",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com/dpmptsp.magelang",
    youtube: "https://youtube.com",
    twitter: "https://twitter.com"
  }
};

export const heroSlides = [
  {
    id: 1,
    eyebrow: "DPMPTSP KOTA MAGELANG",
    title: "APIK Melayani Sepenuh Hati",
    desc: "Akuntabel, Profesional, Integritas, Kolaboratif, dan Melayani — komitmen kami untuk setiap warga dan pelaku usaha Kota Magelang.",
    image: "https://images.unsplash.com/photo-1705905343745-6d901a93e946",
    cta: { label: "Jelajahi Layanan", to: "#layanan" }
  },
  {
    id: 2,
    eyebrow: "TERSERTIFIKASI ISO 9001:2015 & ISO 37001:2016",
    title: "Standar Mutu & Anti Penyuapan Terverifikasi",
    desc: "Setiap proses perizinan kami dijalankan dengan sistem manajemen mutu dan integritas kelas dunia.",
    image: "https://images.unsplash.com/photo-1673168551682-1d7a21c0cfdd",
    cta: { label: "Lihat Sertifikasi", to: "/profil" }
  },
  {
    id: 3,
    eyebrow: "ZONA INTEGRITAS · WBK",
    title: "Wilayah Bebas dari Korupsi",
    desc: "Kami berkomitmen membangun pelayanan yang bersih, transparan, dan bebas pungli demi kepercayaan publik.",
    image: "https://images.unsplash.com/photo-1648430721093-65cce6177901",
    cta: { label: "Pelajari Lebih", to: "/profil" }
  },
  {
    id: 4,
    eyebrow: "BANGGA MELAYANI BANGSA",
    title: "Membangun Bersama, Melayani Sepenuh Hati",
    desc: "Magelang sebagai Kota Perdagangan dan Jasa yang Harmonis, Humanis, Nyaman, dan Berkelanjutan.",
    image: "https://images.unsplash.com/photo-1650440593379-1b90857eeca5",
    cta: { label: "Visi & Misi", to: "/profil" }
  }
];

export const quickActions = [
  { id: 1, title: "Ajukan Izin Online", desc: "Ajukan permohonan melalui SiCANTIK & OSS", icon: "FileSignature", to: "/layanan" },
  { id: 2, title: "Cek Status Permohonan", desc: "Pantau progres permohonan Anda", icon: "Search", to: "/layanan" },
  { id: 3, title: "Konsultasi Perizinan", desc: "Bicara langsung dengan petugas kami", icon: "MessagesSquare", to: "/kontak" },
  { id: 4, title: "Unduh Formulir", desc: "Akses dokumen & SOP resmi", icon: "Download", to: "/unduhan" }
];

export const announcements = [
  {
    id: "a1",
    date: "Apr 2026",
    title: "DPMPTSP Kota Magelang Luncurkan Inovasi SIRANGGE",
    excerpt: "Sistem Informasi Perencanaan, Penganggaran, dan Evaluasi sebagai langkah strategis meningkatkan kualitas tata kelola pemerintahan.",
    slug: "dpmptsp-kota-magelang-luncurkan-inovasi-sirangge"
  },
  {
    id: "a2",
    date: "Apr 2026",
    title: "Tersisa 3 Hari Lagi, Pengusaha Harus Melaporkan LKPM Triwulan 1 2026",
    excerpt: "Batas akhir penyampaian Laporan Kegiatan Penanaman Modal Triwulan I Tahun 2026 melalui sistem OSS.",
    slug: "tersisa-3-hari-lagi-lkpm-triwulan-1-2026"
  },
  {
    id: "a3",
    date: "Mar 2026",
    title: "Pelayanan DPMPTSP & MPP Tutup Sementara pada Cuti Bersama",
    excerpt: "Pelayanan akan kembali dibuka pada hari kerja setelah libur Nyepi dan Idul Fitri.",
    slug: "pelayanan-dpmptsp-tutup-cuti-bersama-nyepi-idul-fitri"
  },
  {
    id: "a4",
    date: "Feb 2026",
    title: "Jadwal Pelayanan Selama Bulan Puasa Ramadhan 1447 H",
    excerpt: "Senin–Kamis 08.00–15.00 WIB, Jumat 08.00–14.00 WIB selama bulan suci Ramadhan.",
    slug: "jadwal-pelayanan-selama-bulan-puasa-ramadhan-1447-h"
  }
];

export const services = [
  { id: "s1", name: "Surat Izin Praktik Mandiri Psikolog Klinis", time: "Maksimal 10 hari kerja", fee: "Rp 0,-", category: "Kesehatan" },
  { id: "s2", name: "Surat Izin Praktik Teknisi Kardiovaskuler", time: "Maksimal 2,5 hari kerja", fee: "Rp 0,-", category: "Kesehatan" },
  { id: "s3", name: "Perizinan Berusaha untuk Menunjang Kegiatan Usaha (PB UMKU)", time: "Menyesuaikan NSPK", fee: "Rp 0,-", category: "Usaha" },
  { id: "s4", name: "Pencabutan Izin Tenaga Kesehatan", time: "Maksimal 2,5 hari kerja", fee: "Rp 0,-", category: "Kesehatan" },
  { id: "s5", name: "Izin Pendirian & Operasional Rumah Sakit Kelas C Milik Pemerintah", time: "Maksimal 28 hari kerja", fee: "Rp 0,-", category: "Kesehatan" },
  { id: "s6", name: "Izin Pendirian & Operasional Rumah Sakit Kelas D Milik Pemerintah", time: "Maksimal 28 hari kerja", fee: "Rp 0,-", category: "Kesehatan" },
  { id: "s7", name: "Surat Keterangan Magang", time: "Maksimal 3 hari kerja", fee: "Rp 0,-", category: "Umum" },
  { id: "s8", name: "Perpanjangan Izin Operasional Taman Bacaan Masyarakat", time: "Maksimal 8,5 hari kerja", fee: "Rp 0,-", category: "Pendidikan" },
  { id: "s9", name: "Perpanjangan Izin Operasional Lembaga Kursus & Pelatihan (LKP)", time: "Maksimal 8,5 hari kerja", fee: "Rp 0,-", category: "Pendidikan" },
  { id: "s10", name: "Izin Operasional Taman Bacaan Masyarakat", time: "Maksimal 4,5 hari kerja", fee: "Rp 0,-", category: "Pendidikan" },
  { id: "s11", name: "Izin Usaha Mikro Kecil (IUMK)", time: "Maksimal 1 hari kerja", fee: "Rp 0,-", category: "Usaha" },
  { id: "s12", name: "Tanda Daftar Gudang (TDG)", time: "Maksimal 5 hari kerja", fee: "Rp 0,-", category: "Usaha" }
];

export const stats = [
  { id: 1, label: "Izin Terbit Tahun Ini", value: 2847, suffix: "", icon: "FileCheck2" },
  { id: 2, label: "Pemohon Terdaftar", value: 15420, suffix: "", icon: "Users" },
  { id: 3, label: "Jenis Layanan", value: 132, suffix: "", icon: "Layers" },
  { id: 4, label: "Indeks Kepuasan", value: 94.2, suffix: "%", icon: "Smile" }
];

export const news = [
  {
    id: "n1",
    category: "Perizinan",
    title: "DPMPTSP Lakukan Pemantauan Perizinan Berusaha Apotek, Pastikan Kepatuhan dan Kualitas Layanan",
    author: "Humas DPMPTSP",
    date: "27 April 2026",
    excerpt: "Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP) Kota Magelang melaksanakan kegiatan pemantauan perizinan berusaha apotek sebagai bagian dari upaya pengawasan rutin guna menjamin legalitas usaha.",
    image: "https://images.unsplash.com/photo-1580795479172-6c29db0fd7c4",
    slug: "pemantauan-perizinan-berusaha-apotek"
  },
  {
    id: "n2",
    category: "Perizinan",
    title: "Sinergi Lintas Sektor, Rakor Perizinan Klinik Bahas Regulasi dan Proses Perizinan",
    author: "Humas DPMPTSP",
    date: "27 April 2026",
    excerpt: "Rapat Koordinasi Perizinan Klinik digelar untuk menyelaraskan regulasi dan mempercepat proses penerbitan perizinan di sektor kesehatan.",
    image: "https://images.pexels.com/photos/8296953/pexels-photo-8296953.jpeg",
    slug: "sinergi-lintas-sektor-rakor-perizinan-klinik"
  },
  {
    id: "n3",
    category: "Perizinan",
    title: "Pelayanan Jempol Keren di Pasar Rejowinangun, Permudah Perizinan bagi Pelaku Usaha",
    author: "Humas DPMPTSP",
    date: "23 April 2026",
    excerpt: "Inovasi pelayanan Jempol Keren menghadirkan perizinan langsung ke pasar agar pelaku usaha lebih mudah mengurus legalitas usaha.",
    image: "https://images.pexels.com/photos/33341626/pexels-photo-33341626.jpeg",
    slug: "pelayanan-jempol-keren-pasar-rejowinangun"
  },
  {
    id: "n4",
    category: "Penanaman Modal",
    title: "Penjaringan LOI di The Aloon-Aloon Kota Magelang, Dorong Minat Investasi Daerah",
    author: "Humas DPMPTSP",
    date: "23 April 2026",
    excerpt: "Kegiatan penjaringan Letter of Intent sebagai upaya strategis menarik minat investasi dan memperkuat pertumbuhan ekonomi daerah.",
    image: "https://images.unsplash.com/photo-1625645262499-c2a1e2eb09a7",
    slug: "penjaringan-loi-the-aloon-aloon-magelang"
  },
  {
    id: "n5",
    category: "Umum",
    title: "Rakor POK Triwulan I Tahun 2026, Perkuat Evaluasi dan Sinkronisasi Program",
    author: "Humas DPMPTSP",
    date: "23 April 2026",
    excerpt: "Rapat koordinasi ini bertujuan untuk melakukan evaluasi capaian kinerja dan realisasi kegiatan tiga bulan pertama tahun anggaran.",
    image: "https://images.unsplash.com/photo-1648430721093-65cce6177901",
    slug: "rakor-pok-triwulan-i-2026"
  },
  {
    id: "n6",
    category: "Umum",
    title: "Apel Sore DPMPTSP: Perkuat Disiplin dan Sinergi Pelayanan Publik",
    author: "Humas DPMPTSP",
    date: "22 April 2026",
    excerpt: "Kegiatan apel sore sebagai bagian dari upaya penguatan disiplin dan peningkatan kinerja aparatur sipil negara.",
    image: "https://images.unsplash.com/photo-1673168551682-1d7a21c0cfdd",
    slug: "apel-sore-dpmptsp-disiplin-sinergi"
  }
];

export const faqs = {
  sicantik: [
    {
      q: "Apa itu SiCANTIK Cloud?",
      a: "SiCANTIK (Aplikasi Cerdas Layanan Perizinan Terpadu untuk Publik) adalah sistem cloud berbasis web yang dapat digunakan instansi pemerintah secara GRATIS untuk pelayanan perizinan terpadu. Dapat diakses di sicantik.go.id."
    },
    {
      q: "Apa saja fitur utama SiCANTIK Cloud?",
      a: "Tanda Tangan Elektronik (TTE) dengan BSRE, Survei Kepuasan Masyarakat, rating pelayanan, input NPWP & koordinat peta, penomoran otomatis, soft delete izin, status aktif/inaktif, hingga unduh produk izin secara mandiri."
    },
    {
      q: "Siapa saja pengguna SiCANTIK Cloud?",
      a: "Organisasi Perangkat Daerah yang memberikan layanan perizinan (DPMPTSP) serta masyarakat yang memerlukan perizinan daerah."
    },
    {
      q: "Bagaimana cara membuat akun di SiCANTIK?",
      a: "Siapkan nomor HP aktif, email valid, dan kartu identitas. Kunjungi sicantik.go.id, klik 'Silahkan buat akun anda disini', isi data, lalu cek email untuk menerima username & password."
    }
  ],
  oss: [
    {
      q: "Apa itu Online Single Submission (OSS)?",
      a: "OSS adalah sistem informasi layanan perizinan berusaha yang diterbitkan oleh Lembaga OSS kepada Pelaku Usaha melalui sistem elektronik yang terintegrasi."
    },
    {
      q: "Siapa yang dapat menggunakan OSS?",
      a: "Pelaku usaha perseorangan dan Badan Usaha (PT, Perusahaan Umum, BUMN, Yayasan, Koperasi, CV, Firma, Persekutuan Perdata) termasuk UMKM serta pelaku usaha yang berdiri sebelum OSS."
    },
    {
      q: "Apa manfaat menggunakan OSS?",
      a: "Pengurusan perizinan berusaha terpadu, terkoneksi dengan satgas nasional/daerah, perolehan izin cepat dengan komitmen, dan mendukung percepatan kemudahan berusaha."
    },
    {
      q: "Apa itu Nomor Induk Berusaha (NIB)?",
      a: "NIB adalah identitas Pelaku Usaha dalam rangka kegiatan berusaha, sekaligus berlaku sebagai TDP, Angka Pengenal Impor (API), dan Akses Kepabeanan."
    }
  ],
  mpp: [
    {
      q: "Apa itu Mal Pelayanan Publik (MPP)?",
      a: "Berdasarkan Permen PANRB No. 23/2017, MPP adalah tempat berlangsungnya kegiatan penyelenggaraan pelayanan publik atas barang, jasa dan/atau pelayanan administrasi yang merupakan perluasan fungsi pelayanan terpadu pusat maupun daerah serta BUMN/BUMD dan Swasta."
    },
    {
      q: "Layanan apa saja yang tersedia di MPP Kota Magelang?",
      a: "Layanan perizinan OPD, Samsat, BPN, BPJS, Imigrasi, Kepolisian, Dukcapil, Perbankan, dan banyak instansi lain dalam satu lokasi yang nyaman."
    },
    {
      q: "Jam operasional MPP Kota Magelang?",
      a: "Senin–Kamis 08.00–15.00 WIB dan Jumat 08.00–14.00 WIB. Tutup pada hari libur nasional dan cuti bersama."
    }
  ]
};

export const downloads = [
  { id: "d1", name: "Formulir Permohonan Izin Umum", type: "PDF", size: "245 KB", date: "2026-03-15" },
  { id: "d2", name: "SOP Pelayanan DPMPTSP Kota Magelang", type: "PDF", size: "1.2 MB", date: "2026-02-10" },
  { id: "d3", name: "Standar Pelayanan Publik 2026", type: "PDF", size: "3.4 MB", date: "2026-01-20" },
  { id: "d4", name: "Panduan Pelaporan LKPM", type: "PDF", size: "780 KB", date: "2026-01-05" },
  { id: "d5", name: "Peraturan Walikota No. 12 Tahun 2025", type: "PDF", size: "560 KB", date: "2025-12-15" },
  { id: "d6", name: "Laporan Kinerja Instansi 2025", type: "PDF", size: "4.1 MB", date: "2025-12-01" },
  { id: "d7", name: "Survei Kepuasan Masyarakat Q4 2025", type: "XLSX", size: "320 KB", date: "2025-11-30" },
  { id: "d8", name: "Daftar Jenis Layanan Perizinan", type: "PDF", size: "1.8 MB", date: "2025-10-12" }
];

export const structure = [
  { name: "Kepala Dinas", person: "Drs. Agus Setiyana, M.Si" },
  { name: "Sekretaris", person: "Ir. Retno Wulandari, M.M" },
  { name: "Kabid Penanaman Modal", person: "Budi Santoso, S.E., M.M" },
  { name: "Kabid Perizinan", person: "Dr. Siti Aminah, S.H., M.Si" },
  { name: "Kabid Pengaduan & Pengawasan", person: "Ahmad Fauzi, S.STP, M.Si" }
];

export const ppidData = {
  desc: "Pejabat Pengelola Informasi dan Dokumentasi (PPID) DPMPTSP Kota Magelang berkomitmen menyediakan informasi publik yang akurat, transparan, dan mudah diakses sesuai UU No. 14 Tahun 2008.",
  categories: [
    { id: 1, title: "Informasi Berkala", desc: "Profil, laporan keuangan, kinerja, dan informasi wajib tersedia secara berkala.", icon: "CalendarClock" },
    { id: 2, title: "Informasi Serta Merta", desc: "Informasi yang dapat mengancam hajat hidup orang banyak dan ketertiban umum.", icon: "AlertTriangle" },
    { id: 3, title: "Informasi Setiap Saat", desc: "Daftar informasi publik yang tersedia setiap saat.", icon: "Clock" },
    { id: 4, title: "Informasi Dikecualikan", desc: "Informasi yang dikecualikan berdasarkan UU Keterbukaan Informasi Publik.", icon: "ShieldOff" }
  ]
};
