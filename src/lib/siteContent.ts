// Site Content for Hartanah Maju
// All copy, data, and content centralized here

export const siteContent = {
  meta: {
    title: "Hartanah Maju - Platform Hartanah Terpercaya Malaysia",
    description: "Senarai lengkap rumah, pangsapuri, dan hartanah komersial di Lembah Klang, Penang, Johor Bahru. Harga jelas, proses pantas, ejen berpengalaman.",
    phone: "+60 12-345 6789",
    whatsapp: "60123456789",
    email: "info@hartanahmaju.my",
  },

  header: {
    logo: "Hartanah Maju",
    nav: [
      { label: "Senarai Hartanah", href: "#properties" },
      { label: "Kenapa Kami", href: "#why-us" },
      { label: "Cara Kerja", href: "#how-it-works" },
      { label: "Testimoni", href: "#testimonials" },
    ],
    cta: "Hubungi Kami",
  },

  hero: {
    badge: "🏡 Platform Hartanah Terpercaya Malaysia",
    heading: {
      before: "Cari ",
      highlight: "Hartanah Impian",
      after: " Anda Dengan ",
      highlightEnd: "Mudah",
    },
    subtext: "Senarai lengkap rumah, pangsapuri, dan hartanah komersial di Lembah Klang, Penang, Johor Bahru. Harga jelas, proses pantas, ejen berpengalaman.",
    cta: {
      primary: "Tempah Perbincangan Percuma",
      whatsapp: "Chat Sekarang",
    },
    searchCard: {
      heading: "Cari Hartanah",
      propertyType: {
        label: "Jenis Hartanah",
        options: ["Rumah", "Pangsapuri", "Kedai", "Tanah"],
      },
      location: {
        label: "Lokasi",
        options: ["Lembah Klang", "Penang", "Johor Bahru", "Melaka", "Lain-lain"],
      },
      priceRange: {
        label: "Harga",
        min: 100000,
        max: 2000000,
      },
      submitButton: "Cari Sekarang",
    },
  },

  featuredProperties: {
    overline: "Hartanah Pilihan",
    heading: "Senarai Terkini Untuk Anda",
    subtext: "Hartanah terpilih dengan harga terbaik di lokasi utama.",
    properties: [
      {
        id: 1,
        title: "Rumah Banglo Mewah",
        location: "Damansara Heights, KL",
        price: "RM 1,850,000",
        beds: 5,
        baths: 4,
        sqft: "3,800",
        type: "Rumah",
        status: "Untuk Dijual",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
        featured: true,
      },
      {
        id: 2,
        title: "Pangsapuri Kondominium",
        location: "KLCC, Kuala Lumpur",
        price: "RM 950,000",
        beds: 3,
        baths: 2,
        sqft: "1,450",
        type: "Pangsapuri",
        status: "Untuk Dijual",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
        featured: false,
      },
      {
        id: 3,
        title: "Rumah Teres 2 Tingkat",
        location: "Subang Jaya, Selangor",
        price: "RM 680,000",
        beds: 4,
        baths: 3,
        sqft: "2,100",
        type: "Rumah",
        status: "Untuk Dijual",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
        featured: false,
      },
      {
        id: 4,
        title: "Pangsapuri Serviced",
        location: "Georgetown, Penang",
        price: "RM 520,000",
        beds: 2,
        baths: 2,
        sqft: "980",
        type: "Pangsapuri",
        status: "Untuk Disewa",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
        featured: false,
      },
      {
        id: 5,
        title: "Kedai Pejabat 3 Tingkat",
        location: "Johor Bahru",
        price: "RM 1,200,000",
        beds: 0,
        baths: 3,
        sqft: "2,800",
        type: "Kedai",
        status: "Untuk Dijual",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
        featured: true,
      },
      {
        id: 6,
        title: "Villa Tepi Pantai",
        location: "Port Dickson, N. Sembilan",
        price: "RM 2,300,000",
        beds: 6,
        baths: 5,
        sqft: "4,500",
        type: "Rumah",
        status: "Untuk Dijual",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
        featured: false,
      },
    ],
  },

  whyUs: {
    overline: "Kenapa Pilih Kami",
    heading: "Kami Permudahkan Pencarian Anda",
    subtext: "Pengalaman lebih 15 tahun membantu ribuan keluarga Malaysia menemui rumah impian mereka.",
    features: [
      {
        icon: "Shield",
        title: "100% Selamat & Sah",
        description: "Setiap hartanah disahkan dengan dokumen lengkap. Kami hanya senarai hartanah yang sah dan bebas dari masalah undang-undang.",
      },
      {
        icon: "Clock",
        title: "Proses Pantas 7 Hari",
        description: "Dari perbincangan pertama hingga lawatan hartanah, kami pastikan anda dapat keputusan dalam masa 7 hari bekerja.",
      },
      {
        icon: "Users",
        title: "Ejen Berpengalaman",
        description: "Pasukan ejen berlesen dengan pengalaman lebih 15 tahun di pasaran hartanah Malaysia. Nasihat percuma, tiada caj tersembunyi.",
      },
      {
        icon: "MapPin",
        title: "Liputan Seluruh Malaysia",
        description: "Senarai hartanah di semua negeri utama: Lembah Klang, Penang, Johor, Melaka, dan lebih banyak lagi.",
      },
      {
        icon: "Calculator",
        title: "Kalkulator Pinjaman",
        description: "Gunakan kalkulator kami untuk kira ansuran bulanan anda. Kami juga bantu urus pinjaman dengan bank-bank utama.",
      },
      {
        icon: "Award",
        title: "Pemenang Anugerah 2023",
        description: "Diiktiraf sebagai Agensi Hartanah Terbaik Malaysia 2023 oleh Persatuan Ejen Hartanah & Pengurus Harta Malaysia.",
      },
    ],
  },

  howItWorks: {
    overline: "Cara Kerja",
    heading: "4 Langkah Mudah Ke Hartanah Impian",
    subtext: "Proses yang telus dan mudah difahami. Tiada kos tersembunyi.",
    steps: [
      {
        number: "01",
        title: "Hubungi Kami",
        description: "WhatsApp atau telefon kami. Beritahu kehendak anda: jenis hartanah, lokasi, bajet, dan bila anda nak mula.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Terima Cadangan",
        description: "Dalam 24 jam, kami hantar senarai hartanah yang sesuai dengan kehendak anda. Lengkap dengan gambar, harga, dan lokasi.",
        icon: "FileText",
      },
      {
        number: "03",
        title: "Lawat Hartanah",
        description: "Pilih hartanah yang anda suka, kami aturkan lawatan. Ejen kami akan teman dan terang semua butiran penting.",
        icon: "Home",
      },
      {
        number: "04",
        title: "Selesai Urusan",
        description: "Kami bantu anda dari rundingan harga, pinjaman bank, hingga serah kunci. Anda hanya perlu duduk dan tunggu kunci rumah baru.",
        icon: "Key",
      },
    ],
  },

  testimonials: {
    overline: "Testimoni",
    heading: "Apa Kata Pelanggan Kami",
    subtext: "Lebih 2,000 keluarga Malaysia percaya pada kami.",
    reviews: [
      {
        id: 1,
        name: "Ahmad Hisham",
        role: "Pemilik Rumah, Subang Jaya",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        text: "Proses sangat lancar dan telus. Ejen sangat membantu, dari mula hingga akhir. Dalam masa 2 minggu saya dah dapat rumah impian saya di Subang Jaya. Harga pun berpatutan, tiada caj tersembunyi. Highly recommended!",
      },
      {
        id: 2,
        name: "Siti Nurhaliza",
        role: "Pembeli Pangsapuri, KLCC",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        text: "Saya first time beli hartanah, sangat nervous. Tapi team Hartanah Maju buat semua jadi mudah. Mereka explain step-by-step, tolong urus loan, dan sentiasa update progress. Sekarang saya dah duduk dalam condo impian saya!",
      },
      {
        id: 3,
        name: "Rajesh Kumar",
        role: "Pelabur Hartanah, Penang",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        text: "Saya beli 3 unit pangsapuri melalui Hartanah Maju untuk pelaburan. Service mereka sangat professional, harga competitive, dan ROI calculation sangat accurate. Saya akan terus guna service mereka untuk property investment saya.",
      },
      {
        id: 4,
        name: "Lisa Tan",
        role: "Pemilik Kedai Pejabat, JB",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        text: "Cari commercial property memang tricky, but Hartanah Maju really knows their stuff. Mereka bantu saya jumpa shoplot yang perfect untuk business saya, dan location pun strategic. Dapat nego harga lagi! Worth every sen.",
      },
    ],
  },

  ctaBanner: {
    overline: "Jom Mulakan",
    heading: "Siap Untuk Hartanah Impian Anda?",
    subtext: "Bercakap dengan ejen kami hari ini. Perbincangan percuma, tiada kewajipan.",
    cta: {
      primary: "Tempah Perbincangan Percuma",
      secondary: "WhatsApp Kami",
    },
  },

  footer: {
    brand: {
      logo: "Hartanah Maju",
      tagline: "Platform hartanah terpercaya Malaysia sejak 2008. Membantu ribuan keluarga menemui rumah impian mereka.",
    },
    quickLinks: {
      title: "Pautan Pantas",
      links: [
        { label: "Senarai Hartanah", href: "#properties" },
        { label: "Kenapa Kami", href: "#why-us" },
        { label: "Cara Kerja", href: "#how-it-works" },
        { label: "Testimoni", href: "#testimonials" },
        { label: "Blog & Artikel", href: "#blog" },
        { label: "Kalkulator Pinjaman", href: "#calculator" },
      ],
    },
    contact: {
      title: "Hubungi Kami",
      phone: "+60 12-345 6789",
      email: "info@hartanahmaju.my",
      address: "Menara Hartanah, Jalan Ampang, 50450 Kuala Lumpur",
      hours: "Isnin - Jumaat: 9 pagi - 6 petang\nSabtu: 10 pagi - 3 petang",
    },
    social: {
      title: "Ikuti Kami",
      links: [
        { platform: "Facebook", icon: "Facebook", url: "#" },
        { platform: "Instagram", icon: "Instagram", url: "#" },
        { platform: "LinkedIn", icon: "Linkedin", url: "#" },
      ],
    },
    legal: {
      copyright: "© 2024 Hartanah Maju. Hak cipta terpelihara.",
      links: [
        { label: "Terma & Syarat", href: "#terms" },
        { label: "Dasar Privasi", href: "#privacy" },
      ],
    },
  },
} as const;

export type SiteContent = typeof siteContent;
