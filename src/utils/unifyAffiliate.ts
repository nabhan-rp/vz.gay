export type UnifyPlanCategory = 'personal' | 'edu' | 'organization';
export type UnifyBillingCycle = 'monthly' | 'annual';

export interface UnifyPlanSpec {
  id: string;
  category: UnifyPlanCategory;
  nameId: string;
  nameEn: string;
  subtitleId: string;
  subtitleEn: string;
  monthlyPriceIdr: number;
  annualPriceIdr: number;
  priceUnitId: string;
  priceUnitEn: string;
  annualUnitId: string;
  annualUnitEn: string;
  recommended?: boolean;
  customQuote?: boolean;
  targetId: string;
  targetEn: string;
  convertLimitId: string;
  convertLimitEn: string;
  storageLimitId: string;
  storageLimitEn: string;
  featuresId: string[];
  featuresEn: string[];
}

export const UNIFY_PLANS: UnifyPlanSpec[] = [
  // ================= TAB 1: PERSONAL (6 TIER SUNDA) =================
  {
    id: 'haratis',
    category: 'personal',
    nameId: 'VZ Haratis (Gratis)',
    nameEn: 'VZ Haratis (Free)',
    subtitleId: 'Tier Publik Dasar',
    subtitleEn: 'Base Public Tier',
    monthlyPriceIdr: 0,
    annualPriceIdr: 0,
    priceUnitId: 'Selamanya',
    priceUnitEn: 'Forever',
    annualUnitId: 'Selamanya',
    annualUnitEn: 'Forever',
    targetId: 'Pengguna publik / coba-coba',
    targetEn: 'Public users & casual testing',
    convertLimitId: 'Maks. 192 MB media, 64 MB arsip, 32 MB gambar, 16 MB dokumen (retensi 3 jam)',
    convertLimitEn: 'Max 192 MB media, 64 MB archive, 32 MB image, 16 MB docs (3h retention)',
    storageLimitId: 'Storage dasar gratis',
    storageLimitEn: 'Free base storage',
    featuresId: [
      'Akses dasar 60+ web app ekosistem VZ (dengan iklan ringan)',
      'VZ Desk standar (17 aplikasi kerja & utilitas)',
      'Editor browser dasar studio.vz.gay (WebAssembly / FFmpeg.wasm)',
      'Akses penuh VZ Games, VZ Library (5 portal), & VZ Journal (Open DOI)'
    ],
    featuresEn: [
      'Base access to 60+ VZ web apps (light ad-supported)',
      'Standard VZ Desk (17 productivity & utility apps)',
      'Basic browser editor on studio.vz.gay (WebAssembly / FFmpeg.wasm)',
      'Full access to VZ Games, VZ Library (5 portals), & VZ Journal (Open DOI)'
    ]
  },
  {
    id: 'leutik-teuing',
    category: 'personal',
    nameId: 'VZ Leutik Teuing (Mikro)',
    nameEn: 'VZ Leutik Teuing (Micro)',
    subtitleId: 'Paket Pelajar Hemat',
    subtitleEn: 'Student Micro Plan',
    monthlyPriceIdr: 9000,
    annualPriceIdr: 90000,
    priceUnitId: '/ bulan',
    priceUnitEn: '/ month',
    annualUnitId: '/ tahun (Hemat 2 Bulan)',
    annualUnitEn: '/ year (Save 2 Months)',
    targetId: 'Pelajar / pengguna ringan',
    targetEn: 'Students & light users',
    convertLimitId: 'Maks. 256 MB semua format + prioritas antrean standar',
    convertLimitEn: 'Max 256 MB across all formats + standard queue priority',
    storageLimitId: '5 GB Cloud Storage (VZ Drive & Shares)',
    storageLimitEn: '5 GB Cloud Storage (VZ Drive & Shares)',
    featuresId: [
      'Bebas iklan (Ad-Free) di seluruh ekosistem vz.gay',
      'Pemendek link & QR VZ Links (imy.li) tanpa batas',
      'Akses penuh seluruh 17 aplikasi VZ Desk',
      'Badge pendukung resmi di profil VZ Auth (accounts.vz.gay)'
    ],
    featuresEn: [
      'Ad-Free experience across the entire vz.gay ecosystem',
      'Unlimited VZ Links (imy.li) shortlinks & QR codes',
      'Full access to all 17 VZ Desk applications',
      'Official supporter badge on VZ Auth (accounts.vz.gay) profile'
    ]
  },
  {
    id: 'leutik',
    category: 'personal',
    nameId: 'VZ Leutik (Harian)',
    nameEn: 'VZ Leutik (Daily)',
    subtitleId: 'Produktivitas Harian',
    subtitleEn: 'Daily Productivity',
    monthlyPriceIdr: 25000,
    annualPriceIdr: 250000,
    priceUnitId: '/ bulan',
    priceUnitEn: '/ month',
    annualUnitId: '/ tahun (Hemat 2 Bulan)',
    annualUnitEn: '/ year (Save 2 Months)',
    targetId: 'Mahasiswa & pekerja harian',
    targetEn: 'University students & daily workers',
    convertLimitId: 'Maks. 512 MB (termasuk OCR dokumen & konversi Office/CAD)',
    convertLimitEn: 'Max 512 MB (including document OCR & Office/CAD conversions)',
    storageLimitId: '25 GB Cloud Storage (VZ Drive & Shares)',
    storageLimitEn: '25 GB Cloud Storage (VZ Drive & Shares)',
    featuresId: [
      'Semua fitur VZ Leutik Teuing (Bebas Iklan & VZ Links unlimited)',
      'Kuota harian VZ AI (chat.ai.vz.gay) multi-provider LLM',
      'Ruang rapat VZ RTC (room.vz.gay) tanpa batas durasi waktu',
      'Ekspor kualitas HD di studio.vz.gay (via browser engine)'
    ],
    featuresEn: [
      'All VZ Leutik Teuing features (Ad-Free & unlimited VZ Links)',
      'Daily VZ AI (chat.ai.vz.gay) multi-provider LLM quota',
      'Unlimited meeting duration on VZ RTC (room.vz.gay)',
      'HD quality export on studio.vz.gay (browser engine)'
    ]
  },
  {
    id: 'sedeng',
    category: 'personal',
    nameId: 'VZ Sedeng (Rekomendasi)',
    nameEn: 'VZ Sedeng (Recommended)',
    subtitleId: 'Best Value · Kreator & UMKM Solo',
    subtitleEn: 'Best Value · Creators & Solo SMBs',
    monthlyPriceIdr: 49000,
    annualPriceIdr: 490000,
    priceUnitId: '/ bulan',
    priceUnitEn: '/ month',
    annualUnitId: '/ tahun (Hemat 2 Bulan)',
    annualUnitEn: '/ year (Save 2 Months)',
    recommended: true,
    targetId: 'Kreator, freelancer & UMKM solo',
    targetEn: 'Creators, freelancers & solo business owners',
    convertLimitId: 'Maks. 768 MB penuh (video FFmpeg, RAW, CAD, OCR) + prioritas cepat',
    convertLimitEn: 'Full 768 MB max (FFmpeg video, RAW, CAD, OCR) + fast priority queue',
    storageLimitId: '100 GB Cloud Storage (VZ Drive, Shares & Media)',
    storageLimitEn: '100 GB Cloud Storage (VZ Drive, Shares & Media)',
    featuresId: [
      'Semua fitur VZ Leutik + etalase toko online VZ Business (*.jajanan.online)',
      'Integrasi pembayaran QRIS via VZ Pay + custom domain di VZ Builder',
      'Kuota besar VZ AI & asisten media sosial OmniPost AI',
      'Publikasi langsung dari studio.vz.gay ke photo.vz.gay & video.vz.gay'
    ],
    featuresEn: [
      'All VZ Leutik features + VZ Business online storefront (*.jajanan.online)',
      'QRIS payment integration via VZ Pay + custom domain on VZ Builder',
      'High-volume VZ AI & OmniPost AI social media assistant quota',
      'Direct publishing from studio.vz.gay to photo.vz.gay & video.vz.gay'
    ]
  },
  {
    id: 'badag',
    category: 'personal',
    nameId: 'VZ Badag (Pro / Kreator)',
    nameEn: 'VZ Badag (Pro / Creator)',
    subtitleId: 'Server-Side Render & Batch Engine',
    subtitleEn: 'Server-Side Render & Batch Engine',
    monthlyPriceIdr: 99000,
    annualPriceIdr: 990000,
    priceUnitId: '/ bulan',
    priceUnitEn: '/ month',
    annualUnitId: '/ tahun (Hemat 2 Bulan)',
    annualUnitEn: '/ year (Save 2 Months)',
    targetId: 'Konten kreator berat & power user',
    targetEn: 'Heavy content creators & power users',
    convertLimitId: 'Maks. 768 MB (jalur prioritas warm container + batch convert banyak file sekaligus)',
    convertLimitEn: 'Max 768 MB (warm container priority lane + multi-file batch conversion)',
    storageLimitId: '300 GB Cloud Storage + CDN Mirror Prioritas',
    storageLimitEn: '300 GB Cloud Storage + Priority CDN Mirroring',
    featuresId: [
      'Semua fitur VZ Sedeng + Server-Side Rendering & efek AI di studio.vz.gay (hemat baterai HP/laptop)',
      'Kuota OmniPost AI multi-akun untuk otomatisasi kampanye konten',
      'Streaming HLS kualitas tinggi di video.vz.gay & media.vz.gay',
      'Akses awal (Early Access) ke seluruh fitur & modul beta VZ'
    ],
    featuresEn: [
      'All VZ Sedeng features + Server-Side Rendering & AI effects on studio.vz.gay',
      'Multi-account OmniPost AI quota for automated content campaigns',
      'High-bitrate HLS streaming on video.vz.gay & media.vz.gay',
      'Early Access to all beta VZ features and modules'
    ]
  },
  {
    id: 'badag-pisan',
    category: 'personal',
    nameId: 'VZ Badag Pisan (Developer / Ultimate)',
    nameEn: 'VZ Badag Pisan (Developer / Ultimate)',
    subtitleId: 'Full Stack Cloud & API Powerhouse',
    subtitleEn: 'Full Stack Cloud & API Powerhouse',
    monthlyPriceIdr: 149000,
    annualPriceIdr: 1490000,
    priceUnitId: '/ bulan',
    priceUnitEn: '/ month',
    annualUnitId: '/ tahun (Hemat 2 Bulan)',
    annualUnitEn: '/ year (Save 2 Months)',
    targetId: 'Indie developer, tech enthusiast & heavy user',
    targetEn: 'Indie developers, tech enthusiasts & heavy users',
    convertLimitId: 'Maks. 768 MB+ (prioritas tertinggi + akses penuh REST API convert.vz.gay)',
    convertLimitEn: 'Max 768 MB+ (highest priority + full convert.vz.gay REST API access)',
    storageLimitId: '1 TB Cloud Storage (VZ Drive, Shares & R2 Bucket)',
    storageLimitEn: '1 TB Cloud Storage (VZ Drive, Shares & R2 Bucket)',
    featuresId: [
      'Semua fitur VZ Badag + akses REST API terprogram convert.vz.gay',
      'Kuota produksi UNUL Cloud IDE, NurDB Serverless SQL, & VZ Platform API',
      'Monitoring multi-region VZ Uptime & diskon khusus VPS/Hosting Jajan Server (jajanserver.com)',
      'Jalur dukungan teknis prioritas langsung via VZ Support'
    ],
    featuresEn: [
      'All VZ Badag features + programmatic REST API access to convert.vz.gay',
      'Production quota for UNUL Cloud IDE, NurDB Serverless SQL, & VZ Platform API',
      'Multi-region VZ Uptime monitoring & special Jajan Server (jajanserver.com) discounts',
      'Direct priority technical support lane via VZ Support'
    ]
  },

  // ================= TAB 2: SEKOLAH & KAMPUS (VZ EDU & JOURNAL) =================
  {
    id: 'edu-rintisan',
    category: 'edu',
    nameId: 'VZ Edu Rintisan',
    nameEn: 'VZ Edu Starter',
    subtitleId: 'Bimbel, Kursus & Komunitas Belajar',
    subtitleEn: 'Tutoring Centers, Courses & Learning Hubs',
    monthlyPriceIdr: 249000,
    annualPriceIdr: 2490000,
    priceUnitId: '/ bulan (Flat Institusi)',
    priceUnitEn: '/ month (Flat Institution)',
    annualUnitId: '/ tahun (~Rp 2,5 jt · Hemat 2 Bulan)',
    annualUnitEn: '/ year (~IDR 2.5M · Save 2 Months)',
    targetId: 'Maks. 100 Siswa + 10 Pengajar',
    targetEn: 'Up to 100 Students + 10 Instructors',
    convertLimitId: 'Kuota konversi dokumen & materi ajar pengajar (hingga 512 MB/file)',
    convertLimitEn: 'Instructor document & courseware conversion quota (up to 512 MB/file)',
    storageLimitId: '150 GB Storage Kelas & Modul WiyataxLMS',
    storageLimitEn: '150 GB Class & WiyataxLMS Module Storage',
    featuresId: [
      'Portal WiyataxLMS Cloud (lms.vz.gay atau domain netral wiyataxlms.orgz.top)',
      'Manajemen kelas daring, bank soal kuis interaktif, & verifikasi sertifikat QR',
      'Akses penuh 17 aplikasi VZ Desk untuk seluruh pengajar & peserta didik',
      'Ruang kelas tatap muka virtual VZ RTC (room.vz.gay) tanpa batas waktu'
    ],
    featuresEn: [
      'WiyataxLMS Cloud Portal (lms.vz.gay or neutral domain wiyataxlms.orgz.top)',
      'Online classroom management, interactive quiz bank, & QR certificate verification',
      'Full access to 17 VZ Desk apps for all instructors and learners',
      'Unlimited virtual live classroom sessions via VZ RTC (room.vz.gay)'
    ]
  },
  {
    id: 'edu-sekolah',
    category: 'edu',
    nameId: 'VZ Edu Sekolah',
    nameEn: 'VZ Edu School',
    subtitleId: 'SD / SMP / SMA / SMK / Pesantren',
    subtitleEn: 'Primary, Secondary & Boarding Schools',
    monthlyPriceIdr: 599000,
    annualPriceIdr: 5990000,
    priceUnitId: '/ bulan (Flat Sekolah)',
    priceUnitEn: '/ month (Flat School)',
    annualUnitId: '/ tahun (~Rp 6 jt · Hemat 2 Bulan)',
    annualUnitEn: '/ year (~IDR 6M · Save 2 Months)',
    recommended: true,
    targetId: 'Maks. 600 Siswa + 50 Guru',
    targetEn: 'Up to 600 Students + 50 Teachers',
    convertLimitId: 'Konversi dokumen & OCR massal guru di VZ Convert (768 MB/file)',
    convertLimitEn: 'Bulk teacher document conversion & OCR on VZ Convert (768 MB/file)',
    storageLimitId: '500 GB Storage Institusi & Perpustakaan Digital',
    storageLimitEn: '500 GB Institution & Digital Library Storage',
    featuresId: [
      'Semua fitur VZ Edu Rintisan + Custom Domain sekolah (lms.namasekolah.sch.id / *.orgz.top)',
      'Modul terpadu PPDB Online, Rapor Digital Kurikulum Nasional, & Portal Siswa/Wali',
      'Akses kurasi aman VZ Kids, VZ Library, & VZ Books bebas iklan untuk seluruh siswa',
      'Konversi dokumen/OCR administratif guru di VZ Convert & kolaborasi VZ Desk'
    ],
    featuresEn: [
      'All VZ Edu Starter features + School Custom Domain (lms.schoolname.sch.id / *.orgz.top)',
      'Integrated Online Admissions (PPDB), Digital Report Cards, & Student/Parent Portal',
      'Safe ad-free access to VZ Kids, VZ Library, & VZ Books for all students',
      'Teacher administrative document/OCR conversion on VZ Convert & VZ Desk collaboration'
    ]
  },
  {
    id: 'edu-kampus',
    category: 'edu',
    nameId: 'VZ Edu Kampus',
    nameEn: 'VZ Edu Campus & Research',
    subtitleId: 'Universitas, Politeknik & Lembaga Riset',
    subtitleEn: 'Universities, Polytechnics & Research Institutes',
    monthlyPriceIdr: 1499000,
    annualPriceIdr: 14990000,
    priceUnitId: '/ bulan (Flat Kampus)',
    priceUnitEn: '/ month (Flat Campus)',
    annualUnitId: '/ tahun (~Rp 15 jt · Hemat 2 Bulan)',
    annualUnitEn: '/ year (~IDR 15M · Save 2 Months)',
    targetId: '2.000+ Mahasiswa & Dosen (Kuota Besar)',
    targetEn: '2,000+ University Students & Faculty (High Quota)',
    convertLimitId: 'Prioritas penuh 768 MB+ (LaTeX, PDF/A, OCR Jurnal, & Batch Dataset)',
    convertLimitEn: 'Full 768 MB+ priority (LaTeX, PDF/A, Journal OCR, & Batch Datasets)',
    storageLimitId: '2 TB Storage Akademik, Repositori & Arsip OJS',
    storageLimitEn: '2 TB Academic, Repository & OJS Archive Storage',
    featuresId: [
      'Semua fitur VZ Edu Sekolah + manajemen & kuota terbit jurnal ilmiah VZ Journal (OJS 3.6 ojs.journal.vz.gay)',
      'Indeksasi Open DOI, sitasi BibTeX/RIS otomatis, & AI Research Studio untuk dosen/peneliti',
      'Akses penuh VZ Science & Knowledge, alat statistik VZ Desk (Math & Ekonometrika), & lab coding UNUL Cloud IDE',
      'Custom domain kampus (*.ac.id / *.orgz.top) + Faktur Resmi PT Galbay (siap SPJ/LPJ kampus)'
    ],
    featuresEn: [
      'All VZ Edu School features + academic publishing management on VZ Journal (OJS 3.6 ojs.journal.vz.gay)',
      'Open DOI indexing, automatic BibTeX/RIS citations, & AI Research Studio for faculty/researchers',
      'Full VZ Science & Knowledge access, VZ Desk statistics (Math & Econometrics), & UNUL Cloud IDE coding labs',
      'Campus custom domain (*.ac.id / *.orgz.top) + Official PT Galbay Invoice (ready for university audit/SPJ)'
    ]
  },

  // ================= TAB 3: ORGANISASI & BISNIS =================
  {
    id: 'org-ngo',
    category: 'organization',
    nameId: 'VZ Organisasi / NGO',
    nameEn: 'VZ Organization / NGO',
    subtitleId: 'Yayasan, Ormas, Himpunan & Komunitas',
    subtitleEn: 'Foundations, Non-Profits, Associations & Communities',
    monthlyPriceIdr: 199000,
    annualPriceIdr: 1990000,
    priceUnitId: '/ bulan (Flat s.d. 15 Pengurus)',
    priceUnitEn: '/ month (Flat up to 15 Board Members)',
    annualUnitId: '/ tahun (Rp 1,99 jt · Hemat 2 Bulan)',
    annualUnitEn: '/ year (IDR 1.99M · Save 2 Months)',
    targetId: 'Flat s.d. 15 Pengurus aktif',
    targetEn: 'Flat up to 15 active board members',
    convertLimitId: 'Maks. 768 MB semua format untuk seluruh akun pengurus',
    convertLimitEn: 'Max 768 MB across all formats for all board member accounts',
    storageLimitId: '250 GB Shared Storage Organisasi (VZ Drive & Shares)',
    storageLimitEn: '250 GB Shared Organization Storage (VZ Drive & Shares)',
    featuresId: [
      'Website resmi organisasi di VZ Builder + custom domain (.or.id / .org / .id) & VZ Links (imy.li)',
      'Ruang rapat daring VZ RTC (room.vz.gay) kapasitas 100+ peserta tanpa batas waktu',
      'Publikasi berita/buletin komunitas, forum diskusi internal, & bebas iklan di seluruh ekosistem',
      'Program diskon khusus tambahan untuk organisasi nirlaba & lingkungan (selaras inisiatif VZ Green)'
    ],
    featuresEn: [
      'Official organization website on VZ Builder + custom domain (.or.id / .org / .id) & VZ Links (imy.li)',
      'VZ RTC (room.vz.gay) online conference rooms for 100+ participants with no time limits',
      'Community news/newsletter publishing, internal forums, & ad-free ecosystem access',
      'Special additional discounts for non-profit & environmental organizations (aligned with VZ Green)'
    ]
  },
  {
    id: 'org-tim-bisnis',
    category: 'organization',
    nameId: 'VZ Tim Bisnis',
    nameEn: 'VZ Business Team',
    subtitleId: 'UMKM, Toko Online & Agensi Kreatif',
    subtitleEn: 'SMBs, Online Stores & Creative Agencies',
    monthlyPriceIdr: 79000,
    annualPriceIdr: 790000,
    priceUnitId: '/ anggota / bulan (Min. 3 Anggota)',
    priceUnitEn: '/ member / month (Min. 3 Members)',
    annualUnitId: '/ anggota / tahun (Hemat 2 Bulan)',
    annualUnitEn: '/ member / year (Save 2 Months)',
    recommended: true,
    targetId: 'Tim UMKM & agensi (Min. 3 anggota · Rp 237.000/bln untuk 3 kursi)',
    targetEn: 'SMB & agency teams (Min. 3 members · IDR 237,000/mo for 3 seats)',
    convertLimitId: 'Maks. 768 MB warm container + batch convert untuk setiap anggota tim',
    convertLimitEn: 'Max 768 MB warm container + batch conversion for every team member',
    storageLimitId: '300 GB Storage per Anggota + Workspace Tim Bersama',
    storageLimitEn: '300 GB Storage per Member + Shared Team Workspace',
    featuresId: [
      'Seluruh kapabilitas setara VZ Badag untuk tiap staf dalam 1 tagihan terpusat',
      'Multi-admin etalase VZ Business (*.jajanan.online) + VZ Pay (Tripay QRIS/VA) tanpa biaya platform tambahan',
      'Desain & edit video promosi di VZ Studio (studio.vz.gay) + jadwal auto-post OmniPost AI',
      'Kolaborasi dokumen real-time VZ Desk & akses awal VZ Work (CRM, Kasir POS, & Invoicing)'
    ],
    featuresEn: [
      'Full VZ Badag-level capabilities for every staff member under 1 consolidated invoice',
      'Multi-admin VZ Business storefront (*.jajanan.online) + VZ Pay (Tripay QRIS/VA) with zero extra platform fee',
      'Promotional design & video editing on VZ Studio (studio.vz.gay) + OmniPost AI auto-scheduling',
      'Real-time VZ Desk collaboration & early access to VZ Work (CRM, POS, & Invoicing)'
    ]
  },
  {
    id: 'org-korporat',
    category: 'organization',
    nameId: 'VZ Korporat / Enterprise',
    nameEn: 'VZ Corporate / Enterprise',
    subtitleId: 'Enterprise, Software House & Reseller',
    subtitleEn: 'Enterprise, Software Houses & Resellers',
    monthlyPriceIdr: 1999000,
    annualPriceIdr: 19990000,
    priceUnitId: 'Mulai / bulan (atau Kustom)',
    priceUnitEn: 'Starting / month (or Custom)',
    annualUnitId: 'Mulai / tahun (Rp 19,99 jt · Hemat 2 Bulan)',
    annualUnitEn: 'Starting / year (IDR 19.99M · Save 2 Months)',
    customQuote: true,
    targetId: 'Perusahaan skala besar, software house & mitra reseller',
    targetEn: 'Large enterprises, software houses & reseller partners',
    convertLimitId: 'Dedicated worker container + REST API convert.vz.gay SLA tinggi',
    convertLimitEn: 'Dedicated worker container + high-SLA convert.vz.gay REST API',
    storageLimitId: '5 TB+ Dedicated Cloud Storage & Multi-Mirror VZ Shares',
    storageLimitEn: '5 TB+ Dedicated Cloud Storage & Multi-Mirror VZ Shares',
    featuresId: [
      'Lisensi white-label SkripX Marketplace & SSO kustom VZ Auth (auth.vz.gay / domain korporat)',
      'Kapasitas produksi penuh NurDB Serverless SQL, UNUL Cloud IDE, & VZ Platform API kuota tinggi',
      'Pemantauan infrastruktur VZ Uptime & CDN + bundel VPS / Hosting Advanced Jajan Server (jajanserver.com)',
      'SLA dukungan teknis prioritas VZ Support & Faktur Pajak resmi PT Galbay'
    ],
    featuresEn: [
      'White-label SkripX Marketplace license & custom VZ Auth SSO (auth.vz.gay / corporate domain)',
      'Full production capacity on NurDB Serverless SQL, UNUL Cloud IDE, & high-quota VZ Platform API',
      'VZ Uptime & CDN infrastructure monitoring + bundled Jajan Server (jajanserver.com) Advanced VPS/Hosting',
      'Priority SLA technical support via VZ Support & official PT Galbay Tax Invoice (Faktur Pajak)'
    ]
  }
];

export const AFFILIATE_CREDIT_RATES: Record<UnifyPlanCategory, number> = {
  personal: 0.05,     // 5%
  edu: 0.025,         // 2.5%
  organization: 0.10  // 10%
};

export interface AffiliateSimulationInput {
  planId: string;
  billingCycle: UnifyBillingCycle;
  seatCount?: number; // relevant for org-tim-bisnis (min 3)
  referralsInCurrentWeek: number; // >= 1
  priorFreeWeekClaimsInMonth: number; // 0, 1, or 2 (max 2 users/claims per month)
  hasActiveAffiliateSubscription: boolean; // whether an affiliate-granted free week is currently active
}

export interface AffiliateSimulationResult {
  plan: UnifyPlanSpec;
  effectiveCheckoutAmountIdr: number;
  creditRatePercent: number;
  freeDaysGranted: number;
  freeWeekClaimCountAfter: number;
  creditConvertedReferralsCount: number;
  affiliateCreditIdr: number;
  activationStatus: 'not_applicable_edu' | 'cap_reached_credit_only' | 'immediate_activation' | 'queued_after_active_affiliate_ends' | 'free_tier_no_paid_checkout';
  ruleBranchCode: string;
  explanationId: string;
  explanationEn: string;
}

export function getEffectivePlanCheckoutIdr(
  plan: UnifyPlanSpec,
  billingCycle: UnifyBillingCycle,
  seatCount = 3
): number {
  const basePrice = billingCycle === 'annual' ? plan.annualPriceIdr : plan.monthlyPriceIdr;
  if (plan.id === 'org-tim-bisnis') {
    const seats = Math.max(3, Math.floor(seatCount || 3));
    return basePrice * seats;
  }
  return basePrice;
}

/**
 * Evaluates the VZ Unify Affiliate "Buy 1 Get 1 for 1 Week in 1 Month" rule engine:
 * - Edu plans: NEVER get free 1-week (+7 days) subscription; immediately earn 2.5% Affiliate Credit even from the 1st referral.
 * - Personal & Organization plans:
 *   - 1st referral in a 1-week window (if priorFreeWeekClaimsInMonth < 2) grants +7 days (1 week) free subscription of the same plan.
 *   - Max 2 free-week users/claims in 1 month.
 *   - If the referrer gets a 2nd free-week claim in a later week within the same month OR already has an active affiliate-granted subscription running,
 *     the +7 days bonus is queued and activates ONLY AFTER there is truly no active affiliate subscription running.
 *   - If > 1 referrals occur within the same 1-week window (2nd, 3rd, etc. referral in that week), OR if the 2-user monthly cap is already reached,
 *     those referrals convert into Affiliate Credit: Personal 5%, Edu 2.5%, Organization 10%.
 */
export function evaluateAffiliateReferral(input: AffiliateSimulationInput): AffiliateSimulationResult {
  const plan = UNIFY_PLANS.find((p) => p.id === input.planId) || UNIFY_PLANS[3]; // default VZ Sedeng
  const referrals = Math.max(1, Math.floor(input.referralsInCurrentWeek || 1));
  const priorClaims = Math.min(2, Math.max(0, Math.floor(input.priorFreeWeekClaimsInMonth || 0)));
  const effectiveCheckoutAmountIdr = getEffectivePlanCheckoutIdr(plan, input.billingCycle, input.seatCount);
  const rate = AFFILIATE_CREDIT_RATES[plan.category];
  const creditRatePercent = rate * 100;

  // Branch 0: Haratis (Rp 0) - no paid checkout
  if (effectiveCheckoutAmountIdr === 0) {
    return {
      plan,
      effectiveCheckoutAmountIdr: 0,
      creditRatePercent,
      freeDaysGranted: 0,
      freeWeekClaimCountAfter: priorClaims,
      creditConvertedReferralsCount: 0,
      affiliateCreditIdr: 0,
      activationStatus: 'free_tier_no_paid_checkout',
      ruleBranchCode: 'if (plan.price === 0) -> requires paid plan checkout',
      explanationId:
        'VZ Haratis adalah tier gratis (Rp 0). Program Affiliate Buy 1 Get 1 (1 Minggu) & Kredit Affiliate berlaku saat referral melakukan checkout pada paket berbayar.',
      explanationEn:
        'VZ Haratis is the free tier (IDR 0). The Buy 1 Get 1 (1 Week) Affiliate Program & Affiliate Credits apply when a referral checks out a paid plan.'
    };
  }

  // Branch 1: VZ Edu -> Never gets free 1-week subscription; always 2.5% Affiliate Credit from referral #1
  if (plan.category === 'edu') {
    const affiliateCreditIdr = Math.round(referrals * effectiveCheckoutAmountIdr * rate);
    return {
      plan,
      effectiveCheckoutAmountIdr,
      creditRatePercent,
      freeDaysGranted: 0,
      freeWeekClaimCountAfter: priorClaims,
      creditConvertedReferralsCount: referrals,
      affiliateCreditIdr,
      activationStatus: 'not_applicable_edu',
      ruleBranchCode: 'if (plan.category === "edu") -> 0 free days, 100% converted to 2.5% Affiliate Credit',
      explanationId: `Paket kategori VZ Edu tidak mendapatkan bonus langganan gratis 1 minggu (+7 hari). Seluruh ${referrals} referral langsung dikonversi menjadi Kredit Affiliate 2,5% senilai Rp ${affiliateCreditIdr.toLocaleString('id-ID')}.`,
      explanationEn: `VZ Edu plans are not eligible for the 1-week (+7 days) free subscription bonus. All ${referrals} referral(s) are immediately converted into 2.5% Affiliate Credit worth IDR ${affiliateCreditIdr.toLocaleString('id-ID')}.`
    };
  }

  // Branch 2: Personal or Organization, but monthly cap of 2 free-week users is already reached
  if (priorClaims >= 2) {
    const affiliateCreditIdr = Math.round(referrals * effectiveCheckoutAmountIdr * rate);
    return {
      plan,
      effectiveCheckoutAmountIdr,
      creditRatePercent,
      freeDaysGranted: 0,
      freeWeekClaimCountAfter: 2,
      creditConvertedReferralsCount: referrals,
      affiliateCreditIdr,
      activationStatus: 'cap_reached_credit_only',
      ruleBranchCode: `else if (monthlyFreeWeekClaims >= 2) -> monthly cap (max 2 users/month) reached, all ${referrals} referral(s) converted to ${creditRatePercent}% Affiliate Credit`,
      explanationId: `Batas maksimal klaim gratis mingguan (maks. 2 user/bulan) telah tercapai pada bulan ini. Seluruh ${referrals} referral baru otomatis dikonversi menjadi Kredit Affiliate ${creditRatePercent}% senilai Rp ${affiliateCreditIdr.toLocaleString('id-ID')}.`,
      explanationEn: `The monthly free-week limit (max 2 users/month) has already been reached this month. All ${referrals} new referral(s) automatically convert into ${creditRatePercent}% Affiliate Credit worth IDR ${affiliateCreditIdr.toLocaleString('id-ID')}.`
    };
  }

  // Branch 3: Personal or Organization with available monthly free-week slot (priorClaims is 0 or 1)
  // The 1st referral in this 1-week window grants +7 days free of the same plan.
  // Any additional referrals (> 1) within the SAME 1-week window convert to Affiliate Credit (5% Personal / 10% Organization).
  const freeDaysGranted = 7;
  const freeWeekClaimCountAfter = priorClaims + 1;
  const creditConvertedReferralsCount = Math.max(0, referrals - 1);
  const affiliateCreditIdr = Math.round(creditConvertedReferralsCount * effectiveCheckoutAmountIdr * rate);

  const mustQueueSequential = input.hasActiveAffiliateSubscription || priorClaims >= 1;
  const activationStatus = mustQueueSequential
    ? 'queued_after_active_affiliate_ends'
    : 'immediate_activation';

  const ruleBranchCode =
    creditConvertedReferralsCount > 0
      ? `else if (referralsInWeek > 1 && monthlyFreeWeekClaims < 2) -> Referral #1 grants +7 Days (${mustQueueSequential ? 'queued non-stacking' : 'immediate'}), Remaining ${creditConvertedReferralsCount} referral(s) convert to ${creditRatePercent}% Credit`
      : `else (referralsInWeek === 1 && monthlyFreeWeekClaims < 2) -> Referral #1 grants +7 Days Same Plan (${mustQueueSequential ? 'queued until active affiliate sub ends' : 'immediate activation'})`;

  const queueExplanationId = mustQueueSequential
    ? 'Karena ini klaim minggu ke-2 dalam 1 bulan atau masih ada langganan asal affiliate yang sedang aktif, bonus +7 hari ini masuk antrean dan baru aktif setelah benar-benar tidak ada langganan asal affiliate yang sedang berjalan.'
    : 'Karena belum ada langganan asal affiliate yang sedang berjalan, bonus +7 hari paket yang sama langsung diaktifkan.';

  const queueExplanationEn = mustQueueSequential
    ? 'Because this is the 2nd weekly claim in 1 month or an affiliate-granted subscription is currently active, this +7 days bonus is queued and activates only after no affiliate-granted subscription is actively running.'
    : 'Since no affiliate-granted subscription is currently active, the +7 days free subscription of the same plan activates immediately.';

  const creditAddonId =
    creditConvertedReferralsCount > 0
      ? ` Sementara ${creditConvertedReferralsCount} referral tambahan di minggu yang sama dikonversi menjadi Kredit Affiliate ${creditRatePercent}% senilai Rp ${affiliateCreditIdr.toLocaleString('id-ID')}.`
      : '';

  const creditAddonEn =
    creditConvertedReferralsCount > 0
      ? ` Meanwhile, the ${creditConvertedReferralsCount} additional referral(s) within the same week convert into ${creditRatePercent}% Affiliate Credit worth IDR ${affiliateCreditIdr.toLocaleString('id-ID')}.`
      : '';

  return {
    plan,
    effectiveCheckoutAmountIdr,
    creditRatePercent,
    freeDaysGranted,
    freeWeekClaimCountAfter,
    creditConvertedReferralsCount,
    affiliateCreditIdr,
    activationStatus,
    ruleBranchCode,
    explanationId: `Referral ke-1 minggu ini memberikan gratis langganan paket ${plan.nameId} selama 1 minggu (+7 hari · klaim ${freeWeekClaimCountAfter}/2 bulan ini). ${queueExplanationId}${creditAddonId}`,
    explanationEn: `The 1st referral this week grants a 1-week (+7 days) free subscription of ${plan.nameEn} (claim ${freeWeekClaimCountAfter}/2 this month). ${queueExplanationEn}${creditAddonEn}`
  };
}

export const AFFILIATE_LOGIC_PSEUDOCODE = `// Mesin Aturan Affiliate VZ Unify ("Buy 1 Get 1 for 1 Week in 1 Month")
function processAffiliateCheckout(referrer, referralCheckout) {
  const { planCategory, checkoutAmountIdr } = referralCheckout;

  // 1. Pengecualian VZ Edu: Langsung konversi ke Kredit Affiliate 2,5% sejak orang ke-1
  if (planCategory === 'edu') {
    return grantAffiliateCredit(referrer, checkoutAmountIdr * 0.025); // 2,5% Kredit
  }

  // 2. Paket Personal (5%) & Organisasi/Bisnis (10%)
  const creditRate = planCategory === 'organization' ? 0.10 : 0.05;

  if (referrer.referralsInCurrentWeek === 1 && referrer.freeWeekClaimsInMonth < 2) {
    // Maksimal 2 user (2x klaim +7 hari) dalam 1 bulan
    referrer.freeWeekClaimsInMonth += 1;

    if (referrer.hasActiveAffiliateSubscription) {
      // Aturan Non-Stacking: Jika klaim minggu ke-2 dalam 1 bulan / masih ada sub affiliate aktif
      return queueFreeWeekAfterActiveAffiliateEnds(referrer, referralCheckout.planId, '+7_DAYS');
    } else {
      // Langsung aktifkan gratis 1 minggu (+7 hari) plan yang sama (termasuk plan Organisasi)
      return activateFreeSubscriptionNow(referrer, referralCheckout.planId, '+7_DAYS');
    }
  } else if (referrer.referralsInCurrentWeek > 1 || referrer.freeWeekClaimsInMonth >= 2) {
    // Lebih dari 1 orang dalam kurun 1 minggu ATAU kuota 2 user/bulan sudah penuh -> Jadi Kredit Affiliate
    return grantAffiliateCredit(referrer, checkoutAmountIdr * creditRate);
    // Kredit bisa ditukar ke: (1) Credit Cloud, (2) Tabungan Langganan VZ Unify,
    // atau (3) Diskon / Koin ala GoPay Coins untuk order di jajanserver.com
  }
}`;
