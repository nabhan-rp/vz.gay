export type ServiceStatus = 'live' | 'development' | 'coming_soon';

export type ServiceCategory =
  | 'web_business'
  | 'media_content'
  | 'developer_cloud'
  | 'productivity'
  | 'education'
  | 'system_community';

export type ServiceIconName =
  | 'search'
  | 'layout-grid'
  | 'globe'
  | 'pen-line'
  | 'file-up'
  | 'store'
  | 'gamepad-2'
  | 'code-2'
  | 'cloud'
  | 'webhook'
  | 'sparkles'
  | 'mail'
  | 'film'
  | 'music'
  | 'image'
  | 'credit-card'
  | 'graduation-cap'
  | 'database'
  | 'feather'
  | 'smile'
  | 'compass'
  | 'heart-handshake'
  | 'briefcase'
  | 'box'
  | 'palette'
  | 'clapperboard'
  | 'pen-tool'
  | 'clipboard-list'
  | 'file-text'
  | 'presentation'
  | 'table-2'
  | 'calculator'
  | 'trending-up'
  | 'bar-chart-3'
  | 'notebook-pen'
  | 'newspaper'
  | 'git-branch'
  | 'message-square'
  | 'users'
  | 'contact'
  | 'book-open'
  | 'library'
  | 'book-marked'
  | 'layers'
  | 'link-2'
  | 'user-circle'
  | 'wrench'
  | 'megaphone'
  | 'server'
  | 'headphones'
  | 'messages-square'
  | 'shield-alert'
  | 'activity'
  | 'building-2'
  | 'eye-off'
  | 'heart-pulse'
  | 'sun'
  | 'video'
  | 'leaf'
  | 'phone-call'
  | 'arrow-left-right'
  | 'terminal'
  | 'utensils'
  | 'map'
  | 'atom'
  | 'baby'
  | 'trophy';

export interface LiveChildApp {
  name: string;
  domain: string;
  altDomain?: string;
  kind: 'app' | 'game' | 'demo';
  description: {
    id: string;
    en: string;
  };
}

export interface RedirectRule {
  from: string;
  to: string;
  code: 301;
}

export interface ServiceHighlight {
  label: {
    id: string;
    en: string;
  };
  value: {
    id: string;
    en: string;
  };
}

export interface ComplianceNotice {
  title: {
    id: string;
    en: string;
  };
  items: {
    id: string;
    en: string;
  }[];
}

export interface VzService {
  id: string;
  primaryDomain: string;
  launchUrl?: string;
  internalRoute?: string;
  openModalBeforeLaunch?: boolean;
  altDomains?: string[];
  category: ServiceCategory;
  secondaryCategories?: ServiceCategory[];
  status: ServiceStatus;
  iconName: ServiceIconName;
  ageRestricted?: boolean;
  name: {
    id: string;
    en: string;
  };
  shortType: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  architectureNotes?: {
    id: string;
    en: string;
  };
  highlights?: ServiceHighlight[];
  complianceNotice?: ComplianceNotice;
  clientDomainPatterns?: string[];
  redirectRules?: RedirectRule[];
  liveChildren?: LiveChildApp[];
  sponsor?: string;
}

export type VzDeskGroupId =
  | 'documents_publishing'
  | 'visual_3d'
  | 'analytics_math'
  | 'communication';

export interface VzDeskTool {
  id: string;
  domain: string;
  group: VzDeskGroupId;
  iconName: ServiceIconName;
  name: {
    id: string;
    en: string;
  };
  reference: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  formatNote: {
    id: string;
    en: string;
  };
}

export const VZ_DESK_APPS: VzDeskTool[] = [
  // Documents & Publishing
  {
    id: 'desk-docs',
    domain: 'docs.vz.gay',
    group: 'documents_publishing',
    iconName: 'file-text',
    name: { id: 'VZ Docs', en: 'VZ Docs' },
    reference: {
      id: 'Pengolah Kata & Dokumen (Ekspor DOC/DOCX, PDF, .md)',
      en: 'Word Processor & Documents (Export DOC/DOCX, PDF, .md)',
    },
    description: {
      id: 'Editor dokumen kolaboratif ringan berbasis teks polos (.md) dengan kompresi media WebP/AVIF, autosave SSO, serta dukungan ekspor langsung ke format dokumen kantor DOC/DOCX, ODT, dan PDF.',
      en: 'Lightweight collaborative document editor built on plain text (.md) with WebP/AVIF media compression, SSO autosave, and direct export to office document formats DOC/DOCX, ODT, and PDF.',
    },
    formatNote: {
      id: 'Sumber .md + ekspor DOC/DOCX & PDF · Bundel offline terenkripsi .enc (MyVault)',
      en: '.md source + DOC/DOCX & PDF export · Offline encrypted .enc bundle (MyVault)',
    },
  },
  {
    id: 'desk-sheets',
    domain: 'sheets.vz.gay',
    group: 'documents_publishing',
    iconName: 'table-2',
    name: { id: 'VZ Sheets', en: 'VZ Sheets' },
    reference: {
      id: 'Lembar Kerja & Spreadsheet (Ekspor XLS/XLSX, CSV)',
      en: 'Spreadsheet & Tabular Data (Export XLS/XLSX, CSV)',
    },
    description: {
      id: 'Lembar kerja data tabular berkecepatan tinggi berbasis .csv yang mendukung impor dan ekspor langsung ke format spreadsheet kantor XLS/XLSX, ODS, maupun PDF.',
      en: 'High-speed tabular spreadsheet workspace backed by lightweight .csv storage with full import and export support for office spreadsheet formats XLS/XLSX, ODS, and PDF.',
    },
    formatNote: {
      id: 'Sumber .csv ringan · Ekspor/impor XLS/XLSX & rencana integrasi NurDB (Segera Hadir)',
      en: 'Lightweight .csv source · XLS/XLSX export/import & planned NurDB sync (Coming Soon)',
    },
  },
  {
    id: 'desk-presentations',
    domain: 'presentations.vz.gay',
    group: 'documents_publishing',
    iconName: 'presentation',
    name: { id: 'VZ Presentations', en: 'VZ Presentations' },
    reference: {
      id: 'Slide Presentasi (Ekspor PPT/PPTX, PDF)',
      en: 'Slide Decks & Presentations (Export PPT/PPTX, PDF)',
    },
    description: {
      id: 'Pembuat slide presentasi modern berbasis struktur teks polos yang ringan, siap ditampilkan layar penuh di browser, serta dapat diekspor ke format presentasi kantor PPT/PPTX dan PDF.',
      en: 'Modern plain-text-backed slide deck creator with fullscreen browser presenter view and direct export to office presentation formats PPT/PPTX and PDF.',
    },
    formatNote: {
      id: 'Slide berbasis teks polos (---) · Ekspor PPT/PPTX, PDF & visual WebP/AVIF',
      en: 'Plain-text slide decks (---) · Export to PPT/PPTX, PDF & WebP/AVIF visuals',
    },
  },
  {
    id: 'desk-forms',
    domain: 'forms.vz.gay',
    group: 'documents_publishing',
    iconName: 'clipboard-list',
    name: { id: 'VZ Forms', en: 'VZ Forms' },
    reference: {
      id: 'Formulir & Survei Online (Ekspor CSV, XLS/XLSX)',
      en: 'Online Forms & Surveys (Export CSV, XLS/XLSX)',
    },
    description: {
      id: 'Pembuat formulir survei, pendaftaran, dan kuesioner publik dengan validasi kolom otomatis yang menyimpan respons ke VZ Sheets serta dapat diunduh dalam format CSV maupun XLS/XLSX.',
      en: 'Public survey, registration, and questionnaire builder with automated field validation that streams responses to VZ Sheets and exports to CSV or XLS/XLSX.',
    },
    formatNote: {
      id: 'Formulir publik instan · Ekspor respons ke VZ Sheets, CSV & XLS/XLSX',
      en: 'Instant public forms · Export responses to VZ Sheets, CSV & XLS/XLSX',
    },
  },
  {
    id: 'desk-diary',
    domain: 'diary.vz.gay',
    group: 'documents_publishing',
    iconName: 'notebook-pen',
    name: { id: 'VZ Diary', en: 'VZ Diary' },
    reference: {
      id: 'Buku Catatan & Jurnal Digital (Ekspor .md, DOCX, PDF)',
      en: 'Digital Notebooks & Journals (Export .md, DOCX, PDF)',
    },
    description: {
      id: 'Ruang buku catatan multi-bab, kliping ide, dan jurnal pribadi dengan penandaan YAML frontmatter, tautan silang antar catatan, serta ekspor ke DOC/DOCX, PDF, atau arsip terenkripsi .enc.',
      en: 'Multi-section digital notebooks, idea clippings, and personal journals with YAML metadata, cross-note backlinks, and export to DOC/DOCX, PDF, or encrypted .enc archives.',
    },
    formatNote: {
      id: 'Markdown + YAML Frontmatter · Ekspor DOCX/PDF & arsip offline .enc (MyVault)',
      en: 'Markdown + YAML Frontmatter · DOCX/PDF export & offline .enc vaults (MyVault)',
    },
  },
  {
    id: 'desk-press',
    domain: 'press.vz.gay',
    group: 'documents_publishing',
    iconName: 'newspaper',
    name: { id: 'VZ Press', en: 'VZ Press' },
    reference: {
      id: 'Tata Letak Cetak & Publikasi (Ekspor PDF Cetak, DOCX)',
      en: 'Desktop Publishing & Print Layout (Export Print PDF, DOCX)',
    },
    description: {
      id: 'Alat tata letak publikasi desktop untuk menyusun brosur, buletin, pamflet, zine, dan dokumen siap cetak berpresisi tinggi dengan ekspor PDF resolusi cetak serta DOC/DOCX.',
      en: 'Precision desktop publishing workspace for brochures, newsletters, pamphlets, and print-ready layouts with press-grade PDF and DOC/DOCX export.',
    },
    formatNote: {
      id: 'Sumber tata letak ringan (.typ / HTML+CSS) · Ekspor PDF siap cetak & DOCX',
      en: 'Lightweight layout source (.typ / HTML+CSS) · Print-ready PDF & DOCX output',
    },
  },

  // Visual, 3D & Diagrams
  {
    id: 'desk-craft',
    domain: 'craft.vz.gay',
    group: 'visual_3d',
    iconName: 'box',
    name: { id: 'VZ Craft', en: 'VZ Craft' },
    reference: {
      id: 'Studio Pemodelan Objek 3D (Ekspor .obj, .stl, .gltf)',
      en: '3D Object Modeling Studio (Export .obj, .stl, .gltf)',
    },
    description: {
      id: 'Studio pemodelan 3D berbasis browser untuk merancang, menginspeksi mesh, dan mengekspor aset objek 3D (.obj, .stl, .gltf) secara langsung tanpa instalasi perangkat lunak berat.',
      en: 'Browser-native 3D modeling workspace to design, inspect meshes, and export 3D object (.obj, .stl, .gltf) assets directly online without heavy desktop software.',
    },
    formatNote: {
      id: 'Ekspor standar .obj / .stl / .gltf · Ringan dijalankan langsung di browser',
      en: 'Standard .obj / .stl / .gltf export · Runs smoothly in the browser',
    },
  },
  {
    id: 'desk-design',
    domain: 'design.vz.gay',
    group: 'visual_3d',
    iconName: 'palette',
    name: { id: 'VZ Design', en: 'VZ Design' },
    reference: {
      id: 'Studio Desain Grafis & Olah Gambar (WebP, AVIF, PNG, SVG, PDF)',
      en: 'Graphic Design & Image Editor (WebP, AVIF, PNG, SVG, PDF)',
    },
    description: {
      id: 'Studio desain grafis berbasis layer dan penyuntingan foto di browser untuk membuat poster, materi publikasi, serta aset visual dengan ekspor ke WebP, AVIF, PNG, JPG, SVG, dan PDF.',
      en: 'Layer-based graphic design studio and raster/vector image editor in the browser for posters, visual layouts, and social assets with export to WebP, AVIF, PNG, JPG, SVG, and PDF.',
    },
    formatNote: {
      id: 'Ekspor multi-format WebP/AVIF, PNG, SVG & PDF · Terhubung dengan media.vz.gay',
      en: 'Multi-format WebP/AVIF, PNG, SVG & PDF export · Integrated with media.vz.gay',
    },
  },
  {
    id: 'desk-motion',
    domain: 'motion.vz.gay',
    group: 'visual_3d',
    iconName: 'clapperboard',
    name: { id: 'VZ Motion', en: 'VZ Motion' },
    reference: {
      id: 'Pembuat & Editor Animasi (Ekspor SVG, WebM, MP4, GIF)',
      en: 'Animation Maker & Timeline Editor (Export SVG, WebM, MP4, GIF)',
    },
    description: {
      id: 'Studio animasi berbasis timeline keyframe di browser untuk menyusun motion graphics, animasi vektor, dan klip interaktif dengan ekspor ke SVG animasi, WebM, MP4, atau GIF.',
      en: 'Keyframe timeline animation studio in the browser for motion graphics, vector animations, and interactive clips with export to animated SVG, WebM, MP4, or GIF.',
    },
    formatNote: {
      id: 'Timeline keyframe ringan · Ekspor SVG animasi, WebM, MP4, atau GIF',
      en: 'Lightweight keyframe timeline · Export animated SVG, WebM, MP4, or GIF',
    },
  },
  {
    id: 'desk-draw',
    domain: 'draw.vz.gay',
    group: 'visual_3d',
    iconName: 'pen-tool',
    name: { id: 'VZ Draw', en: 'VZ Draw' },
    reference: {
      id: 'Kanvas Gambar & Ilustrasi Vektor (Ekspor .svg, PNG, PDF)',
      en: 'Vector Drawing & Illustration Canvas (Export .svg, PNG, PDF)',
    },
    description: {
      id: 'Kanvas gambar vektor bebas berbasis SVG/JSON ringan untuk membuat ilustrasi garis, sketsa teknis, dan bagan visual yang dapat diekspor ke .svg, PNG, PDF, atau disematkan ke VZ Docs & Presentations.',
      en: 'Freeform vector drawing canvas stored as lightweight SVG/JSON for line illustrations, technical sketches, and visual callouts with .svg, PNG, and PDF export.',
    },
    formatNote: {
      id: 'Vektor murni .svg / JSON · Ekspor PNG/PDF & sematkan langsung ke dokumen',
      en: 'Pure .svg / JSON vector format · PNG/PDF export & direct document embedding',
    },
  },
  {
    id: 'desk-flowcharts',
    domain: 'flowcharts.vz.gay',
    group: 'visual_3d',
    iconName: 'git-branch',
    name: { id: 'VZ Flowcharts', en: 'VZ Flowcharts' },
    reference: {
      id: 'Diagram Alur & Arsitektur Sistem (Ekspor SVG, PNG, PDF)',
      en: 'Flowcharts & System Architecture Diagrams (Export SVG, PNG, PDF)',
    },
    description: {
      id: 'Perangkat pembuat diagram alur kerja (flowchart), peta jaringan, ERD basis data, dan arsitektur sistem yang memadukan editor node visual dengan kode deklaratif serta ekspor ke SVG, PNG, dan PDF.',
      en: 'Workflow flowchart, network topology, database ERD, and system architecture diagramming tool combining a visual node canvas with declarative syntax and SVG, PNG, and PDF export.',
    },
    formatNote: {
      id: 'Kanvas node visual + sintaks deklaratif · Ekspor SVG, PNG & PDF presisi',
      en: 'Visual node canvas + declarative syntax · Crisp SVG, PNG & PDF export',
    },
  },

  // Analytics & Quantitative
  {
    id: 'desk-math',
    domain: 'math.vz.gay',
    group: 'analytics_math',
    iconName: 'calculator',
    name: { id: 'VZ Math', en: 'VZ Math' },
    reference: {
      id: 'Kalkulator Ilmiah & Editor Persamaan (LaTeX, MathML, CSV)',
      en: 'Scientific Calculator & Equation Workbench (LaTeX, MathML, CSV)',
    },
    description: {
      id: 'Kalkulator ilmiah online, pembuat grafik fungsi multi-variabel, serta penyusun notasi persamaan matematika yang dapat diekspor ke LaTeX, MathML, SVG, atau disisipkan ke VZ Docs.',
      en: 'Online scientific calculator, multi-variable function plotter, and mathematical equation workbench with export to LaTeX, MathML, SVG, and VZ Docs.',
    },
    formatNote: {
      id: 'Ekspor notasi LaTeX / MathML & grafik SVG · Siap disematkan ke VZ Docs',
      en: 'LaTeX / MathML notation & SVG plot export · Ready to embed into VZ Docs',
    },
  },
  {
    id: 'desk-ekonometrics',
    domain: 'ekonometrics.vz.gay',
    group: 'analytics_math',
    iconName: 'trending-up',
    name: { id: 'VZ Ekonometrics', en: 'VZ Ekonometrics' },
    reference: {
      id: 'Analisis Ekonometrika & Statistik (Impor/Ekspor CSV, XLS/XLSX)',
      en: 'Econometrics & Statistical Analysis (Import/Export CSV, XLS/XLSX)',
    },
    description: {
      id: 'Perangkat analisis ekonometrika, regresi linier/panel, pemodelan deret waktu, dan uji hipotesis statistik di browser dengan dukungan impor/ekspor dataset CSV, XLS/XLSX, serta laporan PDF.',
      en: 'Browser-based econometrics, regression, time-series modeling, and statistical hypothesis suite supporting CSV and XLS/XLSX dataset import/export and PDF reports.',
    },
    formatNote: {
      id: 'Impor/ekspor dataset .csv & XLS/XLSX · Rencana integrasi NurDB (Segera Hadir)',
      en: 'Import/export .csv & XLS/XLSX datasets · Planned NurDB pipeline (Coming Soon)',
    },
  },
  {
    id: 'desk-metrics',
    domain: 'metrics.vz.gay',
    group: 'analytics_math',
    iconName: 'bar-chart-3',
    name: { id: 'VZ Metrics', en: 'VZ Metrics' },
    reference: {
      id: 'Analitik Trafik Web & Telemetri (Ekspor Laporan CSV, XLS/XLSX, PDF)',
      en: 'Web Traffic & Product Telemetry Analytics (Export CSV, XLS/XLSX, PDF)',
    },
    description: {
      id: 'Dasbor analitik kunjungan situs web, pemantauan konversi, peta interaksi halaman, dan metrik performa aplikasi yang ringan serta ramah privasi dengan ekspor laporan ke CSV, XLS/XLSX, dan PDF.',
      en: 'Lightweight, privacy-conscious web traffic analytics, conversion funnel tracking, and application performance metrics with report exports to CSV, XLS/XLSX, and PDF.',
    },
    formatNote: {
      id: 'Skrip telemetri ringan · Ekspor laporan CSV/XLSX & rencana sinkronisasi NurDB',
      en: 'Minimal telemetry script · CSV/XLSX report export & planned NurDB sync',
    },
  },

  // Communication & People
  {
    id: 'desk-chat',
    domain: 'chat.vz.gay',
    group: 'communication',
    iconName: 'message-square',
    name: { id: 'VZ Chat', en: 'VZ Chat' },
    reference: {
      id: 'Pesan Instan & Ruang Kolaborasi Tim (Terhubung VZ Mail)',
      en: 'Instant Messaging & Team Channels (Connected to VZ Mail)',
    },
    description: {
      id: 'Layanan pesan instan, kanal diskusi proyek, dan kolaborasi tim real-time yang terhubung langsung dengan utas surat elektronik di mail.vz.gay serta akun SSO.',
      en: 'Real-time instant messaging, project channels, and team collaboration workspace directly bridged with email threads on mail.vz.gay and SSO identity.',
    },
    formatNote: {
      id: 'Terhubung langsung dengan mail.vz.gay · Ekspor riwayat obrolan ke .txt / .json',
      en: 'Directly bridged with mail.vz.gay · Export chat archives to .txt / .json',
    },
  },
  {
    id: 'desk-groups',
    domain: 'groups.vz.gay',
    group: 'communication',
    iconName: 'users',
    name: { id: 'VZ Groups', en: 'VZ Groups' },
    reference: {
      id: 'Milis, Forum Diskusi Tim & Manajemen Hak Akses',
      en: 'Mailing Lists, Team Forums & Access Groups',
    },
    description: {
      id: 'Pengelolaan grup diskusi, milis komunitas, dan pengaturan hak akses kolaborasi dokumen tim secara terpusat untuk seluruh layanan di dalam VZ Desk.',
      en: 'Centralized discussion groups, mailing lists, and team document permission management across all VZ Desk applications.',
    },
    formatNote: {
      id: 'Sinkron dengan mail.vz.gay, chat.vz.gay & izin berbagi berkas VZ Desk',
      en: 'Synced with mail.vz.gay, chat.vz.gay & VZ Desk file sharing permissions',
    },
  },
  {
    id: 'desk-contacts',
    domain: 'contacts.vz.gay',
    group: 'communication',
    iconName: 'contact',
    name: { id: 'VZ Contacts', en: 'VZ Contacts' },
    reference: {
      id: 'Buku Alamat & Direktori Kontak (Ekspor/Impor .vcf, .csv, XLSX)',
      en: 'Address Book & Contact Directory (Export/Import .vcf, .csv, XLSX)',
    },
    description: {
      id: 'Buku alamat dan direktori kontak pribadi maupun organisasi berbasis standar terbuka vCard (.vcf) dengan fitur impor/ekspor ke CSV serta XLS/XLSX yang tersinkron dengan VZ Mail & VZ Chat.',
      en: 'Personal and organizational address book built on open vCard (.vcf) standards with CSV and XLS/XLSX import/export, synced across VZ Mail and VZ Chat.',
    },
    formatNote: {
      id: 'Standar terbuka .vcf + ekspor/impor CSV & XLSX · Rencana sinkronisasi NurDB',
      en: 'Open .vcf standard + CSV & XLSX export/import · Planned NurDB directory sync',
    },
  },
];

export function deskToolToService(tool: VzDeskTool): VzService {
  return {
    id: tool.id,
    primaryDomain: tool.domain,
    category: 'productivity',
    status: 'live',
    iconName: tool.iconName,
    name: tool.name,
    shortType: tool.reference,
    description: tool.description,
    architectureNotes: {
      id: `Sudah aktif (Live) sebagai bagian dari suite VZ Desk (desk.vz.gay). ${tool.formatNote.id}. Mendukung ekspor ke format standar industri & perkantoran (DOC/DOCX, XLS/XLSX, PPT/PPTX, PDF, CSV, SVG), publikasi UGC publik ke view.vz.gay dan pub.vz.gay, autentikasi SSO (accounts.vz.gay), enkripsi offline .enc lewat myvault.app.vz.gay, serta rencana integrasi dengan NurDB (nurdb.vz.gay — Segera Hadir / Belum Tersedia).`,
      en: `Live as part of the VZ Desk suite (desk.vz.gay). ${tool.formatNote.en}. Supports industry and office file exports (DOC/DOCX, XLS/XLSX, PPT/PPTX, PDF, CSV, SVG), public UGC publishing via view.vz.gay and pub.vz.gay, SSO autosave (accounts.vz.gay), optional offline .enc encryption via myvault.app.vz.gay, and future integration with NurDB (nurdb.vz.gay — Coming Soon / Not Yet Available).`,
    },
    highlights: [
      {
        label: { id: 'Payung Suite & Publikasi UGC', en: 'Parent Suite & Public UGC Publishing' },
        value: {
          id: 'VZ Desk (desk.vz.gay) · Publikasi publik via view.vz.gay & pub.vz.gay',
          en: 'VZ Desk (desk.vz.gay) · Public publishing via view.vz.gay & pub.vz.gay',
        },
      },
      {
        label: { id: 'Format & Ekspor', en: 'Formats & Export' },
        value: tool.formatNote,
      },
      {
        label: { id: 'Rencana Integrasi', en: 'Planned Integrations' },
        value: {
          id: 'MyVault (.enc) · VZ Media · NurDB (nurdb.vz.gay — Segera Hadir)',
          en: 'MyVault (.enc) · VZ Media · NurDB (nurdb.vz.gay — Coming Soon)',
        },
      },
    ],
  };
}

export type VzEduModuleGroupId = 'lms_academic' | 'learning_hub';

export interface VzEduModule {
  id: string;
  domain: string;
  livePreviewDomain?: string;
  livePreviewAltDomain?: string;
  group: VzEduModuleGroupId;
  status: ServiceStatus;
  iconName: ServiceIconName;
  name: {
    id: string;
    en: string;
  };
  reference: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  scopeNote: {
    id: string;
    en: string;
  };
}

export const VZ_EDU_MODULES: VzEduModule[] = [
  {
    id: 'edu-wiyataxlms',
    domain: 'lms.vz.gay',
    livePreviewDomain: 'wiyataxlms.code.vz.gay',
    livePreviewAltDomain: 'wiyataxlms.orgz.top',
    group: 'lms_academic',
    status: 'coming_soon',
    iconName: 'graduation-cap',
    name: {
      id: 'WiyataxLMS (Edisi SaaS VZ Edu)',
      en: 'WiyataxLMS (VZ Edu SaaS Edition)',
    },
    reference: {
      id: 'Portal Akademik & LMS Multi-Tenant di Dalam VZ Edu',
      en: 'Multi-Tenant Academic Portal & LMS Inside VZ Edu',
    },
    description: {
      id: 'Edisi SaaS Cloud terkelola dari WiyataxLMS di dalam payung VZ Edu (lms.vz.gay) yang menghimpun PPDB Online, Rapor Digital, Portal Siswa & Guru, Theme Studio white-label, AI FAQ, serta Open API. Demo aktif & versi kode mandiri sudah tersedia di wiyataxlms.code.vz.gay.',
      en: 'Managed Cloud SaaS edition of WiyataxLMS inside the VZ Edu umbrella (lms.vz.gay), uniting Online Admissions (PPDB), Digital Gradebook, Student & Faculty Portal, white-label Theme Studio, AI FAQ, and Open API. The live demo & self-hosted preview is already accessible at wiyataxlms.code.vz.gay.',
    },
    scopeNote: {
      id: 'SaaS lms.vz.gay: Segera Hadir · Demo aktif: wiyataxlms.code.vz.gay & wiyataxlms.orgz.top',
      en: 'lms.vz.gay SaaS: Coming Soon · Live preview: wiyataxlms.code.vz.gay & wiyataxlms.orgz.top',
    },
  },
  {
    id: 'edu-institutions',
    domain: 'edu.vz.gay/console',
    group: 'lms_academic',
    status: 'coming_soon',
    iconName: 'building-2',
    name: {
      id: 'Konsol Institusi & Multi-Tenant',
      en: 'Institutional Console & Multi-Tenant',
    },
    reference: {
      id: 'Manajemen Sekolah, Kampus, Peran & Domain Kustom (*.edu.vz.gay)',
      en: 'School & Campus Provisioning, Roles & Custom Domains (*.edu.vz.gay)',
    },
    description: {
      id: 'Konsol onboarding terpadu bagi sekolah, kampus, dan lembaga pelatihan untuk memprovisikan tenant WiyataxLMS, mengatur domain kustom (*.edu.vz.gay), serta mengelola hak akses Admin, Guru, Siswa, dan Orang Tua berbasis Auth0 SSO.',
      en: 'Centralized onboarding console for schools, campuses, and training centers to provision WiyataxLMS tenants, map custom subdomains (*.edu.vz.gay), and manage Admin, Teacher, Student, and Guardian roles via Auth0 SSO.',
    },
    scopeNote: {
      id: 'Isolasi data per institusi · Autentikasi accounts.vz.gay & cadangan terenkripsi',
      en: 'Per-institution tenant isolation · accounts.vz.gay SSO & encrypted backups',
    },
  },
  {
    id: 'edu-courses',
    domain: 'edu.vz.gay/courses',
    group: 'learning_hub',
    status: 'coming_soon',
    iconName: 'book-marked',
    name: {
      id: 'Kurikulum & Kelas Terbuka VZ Edu',
      en: 'VZ Edu Courses & Open Curriculum',
    },
    reference: {
      id: 'Jalur Belajar Mandiri, Modul Interaktif & Kuis Terpadu',
      en: 'Self-Paced Learning Tracks, Modular Lessons & Quizzes',
    },
    description: {
      id: 'Ruang penyusunan silabus, modul pembelajaran modular, dan kuis interaktif lintas bidang yang terhubung dengan dokumen VZ Docs, presentasi VZ Presentations, serta katalog VZ Books & VZ Library.',
      en: 'Structured syllabus builder, modular courseware, and interactive assessments integrated with VZ Docs notes, VZ Presentations decks, and VZ Books & VZ Library catalogs.',
    },
    scopeNote: {
      id: 'Sinkronisasi materi VZ Desk (.md, PDF, slide) & publikasi terbuka',
      en: 'Synced with VZ Desk courseware (.md, PDF, decks) & open publishing',
    },
  },
  {
    id: 'edu-credentials',
    domain: 'edu.vz.gay/verify',
    group: 'learning_hub',
    status: 'coming_soon',
    iconName: 'clipboard-list',
    name: {
      id: 'Sertifikat & Verifikasi Akademik',
      en: 'Certificates & Academic Verification',
    },
    reference: {
      id: 'Penerbitan Sertifikat Digital, Transkrip PDF & Tautan Validasi',
      en: 'Digital Certificates, PDF Transcripts & Public Verification Links',
    },
    description: {
      id: 'Layanan penerbitan sertifikat kelulusan, rapor digital, dan transkrip pembelajaran yang dapat diverifikasi secara publik melalui tautan pendek beridentitas institusi.',
      en: 'Digital course completion certificates, academic gradebook reports, and verifiable credential pages backed by institutional validation links.',
    },
    scopeNote: {
      id: 'Ekspor PDF/CSV standar · Terhubung dengan rapor WiyataxLMS & VZ Edu',
      en: 'Standard PDF/CSV exports · Connected with WiyataxLMS gradebook & VZ Edu',
    },
  },
];

export function eduModuleToService(mod: VzEduModule): VzService {
  const liveChildren: LiveChildApp[] | undefined = mod.livePreviewDomain
    ? [
        {
          name: 'WiyataxLMS (Live Demo & Self-Hosted Preview)',
          domain: mod.livePreviewDomain,
          altDomain: mod.livePreviewAltDomain,
          kind: 'demo',
          description: {
            id: 'Demo aktif WiyataxLMS di bawah ekosistem VZ Edu & Codeplace yang sudah dapat dicoba sekarang',
            en: 'Live interactive WiyataxLMS preview under VZ Edu & Codeplace ready to explore right now',
          },
        },
      ]
    : undefined;

  return {
    id: mod.id,
    primaryDomain: mod.domain,
    altDomains: mod.livePreviewDomain
      ? [mod.livePreviewDomain, ...(mod.livePreviewAltDomain ? [mod.livePreviewAltDomain] : [])]
      : undefined,
    internalRoute: '/edu',
    category: 'education',
    status: mod.status,
    iconName: mod.iconName,
    name: mod.name,
    shortType: mod.reference,
    description: mod.description,
    liveChildren,
    architectureNotes: {
      id: `STATUS: SEGERA HADIR (COMING SOON) sebagai bagian dari payung VZ Edu (edu.vz.gay). ${mod.scopeNote.id}. Terintegrasi dengan identitas tunggal accounts.vz.gay dan direncanakan terhubung penuh dengan suite VZ Desk serta layanan edukasi ekosistem vz.gay.`,
      en: `STATUS: COMING SOON as part of the VZ Edu umbrella (edu.vz.gay). ${mod.scopeNote.en}. Planned to integrate with unified accounts.vz.gay SSO, the VZ Desk productivity suite, and connected education apps across vz.gay.`,
    },
    highlights: [
      {
        label: { id: 'Payung Layanan & Status', en: 'Parent Hub & Status' },
        value: {
          id: 'VZ Edu (edu.vz.gay) · Status: Segera Hadir (Belum Tersedia)',
          en: 'VZ Edu (edu.vz.gay) · Status: Coming Soon (Not Yet Available)',
        },
      },
      {
        label: { id: 'Cakupan & Integrasi', en: 'Scope & Integration' },
        value: mod.scopeNote,
      },
    ],
  };
}

export const VZ_SERVICES: VzService[] = [
  {
    id: 'search',
    primaryDomain: 'search.vz.gay',
    category: 'productivity',
    status: 'live',
    iconName: 'search',
    name: {
      id: 'VZ Search',
      en: 'VZ Search',
    },
    shortType: {
      id: 'Mesin Pencari Web & Integrasi OpenSearch',
      en: 'Web Search Engine & OpenSearch Integration',
    },
    description: {
      id: 'Mesin pencari web utama di ekosistem vz.gay untuk menelusuri informasi dan layanan lintas web secara cepat, dilengkapi panduan integrasi OpenSearch peramban serta catatan rilis (changelog).',
      en: 'Primary web search engine in the vz.gay ecosystem for fast discovery across the open web and network services, complete with a browser OpenSearch tutorial and release changelog.',
    },
    architectureNotes: {
      id: 'Sudah aktif dan terhubung langsung dengan bilah pencarian utama di halaman beranda vz.gay serta mendukung pemasangan sebagai mesin pencari bawaan browser melalui protokol OpenSearch.',
      en: 'Live in production, integrated directly with the main search bar on the vz.gay home portal, and installable as a native browser search engine via the OpenSearch specification.',
    },
  },
  {
    id: 'files',
    primaryDomain: 'files.vz.gay',
    altDomains: ['file.vz.gay'],
    category: 'productivity',
    status: 'live',
    iconName: 'file-up',
    name: {
      id: 'VZ Files',
      en: 'VZ Files',
    },
    shortType: {
      id: 'Transfer File Sementara & Recycle Bin 14 Hari',
      en: 'Ephemeral File Transfer & 14-Day Recycle Bin',
    },
    description: {
      id: 'Layanan berbagi dan transfer file sementara menggunakan API VikingFiles tanpa menyimpan berkas permanen di server vz.gay, kini dilengkapi sistem Recycle Bin retensi 14 hari untuk memulihkan atau menghapus permanen riwayat transfer.',
      en: 'Temporary file transfer powered by the VikingFiles API without permanent file storage on vz.gay servers, now featuring a 14-day Recycle Bin retention system to restore or permanently purge transfer history.',
    },
    architectureNotes: {
      id: 'Sudah aktif dengan URL kanonik SEO https://files.vz.gay dan alias file.vz.gay. Seluruh unggahan ditangani melalui API VikingFiles dengan manajemen riwayat berpaginasi serta Recycle Bin 14 hari.',
      en: 'Live with SEO canonical https://files.vz.gay and alias file.vz.gay. All uploads are delegated cleanly to the VikingFiles API with paginated history management and a 14-day Recycle Bin.',
    },
  },
  {
    id: 'convert',
    primaryDomain: 'convert.vz.gay',
    category: 'productivity',
    secondaryCategories: ['developer_cloud'],
    status: 'live',
    iconName: 'arrow-left-right',
    name: {
      id: 'VZ Convert',
      en: 'VZ Convert',
    },
    shortType: {
      id: 'Konverter File 245 Ekstensi (12 Kategori · OCR · Paket .vz*)',
      en: '245-Extension File Converter (12 Categories · OCR · .vz* Packages)',
    },
    description: {
      id: 'Layanan konversi berkas multi-ekstensi aktif di convert.vz.gay yang mendukung 245 ekstensi lintas 12 kategori (Dokumen, Gambar & RAW, Video, Audio, Spreadsheet, Slide PPTX, E-book, Arsip, Vektor, CAD, Fon & paket .vz*) lengkap dengan dukungan OCR, retensi server 3 jam, dan API antrean konversi.',
      en: 'Live multi-extension file conversion platform at convert.vz.gay supporting 245 file extensions across 12 categories (Documents, Images & RAW, Video, Audio, Spreadsheets, PPTX Slides, E-books, Archives, Vectors, CAD, Fonts & native .vz* packages) with OCR extraction, 3-hour server retention, and job API endpoints.',
    },
    clientDomainPatterns: [
      'convert.vz.gay',
      'convert.vz.gay/api/v1',
      'convert.vz.gay/api/v1/convert/jobs',
    ],
    architectureNotes: {
      id: 'Sudah aktif (Live · HTTP 200) di convert.vz.gay. Menangani konversi 245 ekstensi di 12 kategori termasuk ekstraksi teks OCR dan paket bawaan ekosistem .vz* (.vzdoc, .vzsheet, .vzslide, .vzcraft, .vzdesign, .vzdraw, .vzflow, .vzmath, .vzpress, .vzbuilder, .vzbk) dengan retensi berkas sementara 3 jam di server serta endpoint API convert.vz.gay/api/v1.',
      en: 'Live in production (HTTP 200) at convert.vz.gay. Handles 245 file extensions across 12 categories including OCR extraction and native .vz* ecosystem packages (.vzdoc, .vzsheet, .vzslide, .vzcraft, .vzdesign, .vzdraw, .vzflow, .vzmath, .vzpress, .vzbuilder, .vzbk) with 3-hour ephemeral server retention and REST endpoints at convert.vz.gay/api/v1.',
    },
    highlights: [
      {
        label: { id: 'Status Produksi', en: 'Production Status' },
        value: {
          id: 'Aktif (Live · HTTPS 200) di convert.vz.gay — Siap digunakan langsung & lewat API v1',
          en: 'Live (HTTPS 200) at convert.vz.gay — Ready for direct web use & v1 job API',
        },
      },
      {
        label: { id: '245 Ekstensi · 12 Kategori Format', en: '245 Extensions · 12 Format Categories' },
        value: {
          id: 'Dokumen · Gambar & RAW · Video · Audio · Spreadsheet · Slide PPTX · E-book · Arsip · Vektor · CAD · Fon · Paket .vz*',
          en: 'Documents · Images & RAW · Video · Audio · Spreadsheets · PPTX Slides · E-books · Archives · Vectors · CAD · Fonts · .vz* Packages',
        },
      },
      {
        label: { id: 'Dukungan OCR & Paket Ekosistem .vz*', en: 'OCR & Native .vz* Package Support' },
        value: {
          id: 'Ekstraksi teks OCR + konversi lintas format ekosistem VZ Desk & Builder (.vzdoc, .vzsheet, .vzslide, .vzcraft, .vzdesign, .vzbuilder, dll.)',
          en: 'OCR text recognition + bidirectional support for VZ Desk & Builder packages (.vzdoc, .vzsheet, .vzslide, .vzcraft, .vzdesign, .vzbuilder, etc.)',
        },
      },
      {
        label: { id: 'Retensi 3 Jam & API Konversi', en: '3-Hour Retention & Conversion API' },
        value: {
          id: 'Berkas sementara otomatis dibersihkan setelah retensi 3 jam · Endpoint REST convert.vz.gay/api/v1/convert/jobs',
          en: 'Temporary files expire automatically after 3-hour server retention · REST endpoint convert.vz.gay/api/v1/convert/jobs',
        },
      },
    ],
  },
  {
    id: 'demo-jajanan',
    primaryDomain: 'demo.jajanan.online',
    category: 'developer_cloud',
    secondaryCategories: ['web_business'],
    status: 'live',
    iconName: 'store',
    name: {
      id: 'SkripX Marketplace & Reseller Code',
      en: 'SkripX Marketplace & Reseller Code',
    },
    shortType: {
      id: 'Source Code Self-Hosted Marketplace & SaaS Reseller',
      en: 'Self-Hosted Marketplace & SaaS Reseller Code',
    },
    description: {
      id: 'Source code platform marketplace & portal reseller multi-tenant siap Self-Hosted (termasuk layanan pengecekan dokumen & kemiripan AI). Menggunakan domain tunggal demo.jajanan.online untuk edisi kode mandiri, sedangkan *.jajanan.online dialokasikan khusus untuk edisi SaaS.',
      en: 'Self-hosted multi-tenant marketplace and reseller portal source code (featuring document checking & AI similarity business modules). Hosted on the single domain demo.jajanan.online for the self-hosted code edition, while *.jajanan.online is reserved for the SaaS edition.',
    },
    clientDomainPatterns: ['demo.jajanan.online'],
    sponsor: 'jajanserver.com',
    architectureNotes: {
      id: 'Ditampilkan pada kategori Developer & Cloud (Codeplace) sekaligus Web & Bisnis. Hanya memiliki 1 domain demo resmi (demo.jajanan.online) untuk paket kode self-hosting, terpisah dari domain wildcard *.jajanan.online milik versi SaaS.',
      en: 'Indexed under both Developer & Cloud (Codeplace) and Web & Business. Uses the single dedicated domain demo.jajanan.online for self-hosted code buyers, distinct from the *.jajanan.online wildcard used by the managed SaaS platform.',
    },
  },
  {
    id: 'omnipostai',
    primaryDomain: 'omnipostai.code.vz.gay',
    category: 'developer_cloud',
    secondaryCategories: ['web_business'],
    status: 'live',
    iconName: 'sparkles',
    name: {
      id: 'OmniPost AI',
      en: 'OmniPost AI',
    },
    shortType: {
      id: 'Otomasi Konten & Penerbitan Multi-Kanal AI',
      en: 'AI Multi-Channel Content & Publishing Suite',
    },
    description: {
      id: 'Platform otomasi pembuatan konten, penjadwalan, dan penerbitan lintas kanal berbasis kecerdasan buatan yang berjalan aktif di bawah ekosistem Codeplace (*.code.vz.gay).',
      en: 'AI-driven content creation, scheduling, and multi-channel publishing platform live under the Codeplace (*.code.vz.gay) ecosystem.',
    },
    architectureNotes: {
      id: 'Sudah aktif dan dapat diakses langsung melalui omnipostai.code.vz.gay.',
      en: 'Live and directly accessible at omnipostai.code.vz.gay.',
    },
  },
  {
    id: 'lovelogicai',
    primaryDomain: 'lovelogicai.kopi.pw',
    launchUrl: 'https://lovelogicai.kopi.pw',
    category: 'media_content',
    secondaryCategories: ['developer_cloud'],
    status: 'live',
    iconName: 'heart-handshake',
    name: {
      id: 'LoveLogic AI',
      en: 'LoveLogic AI',
    },
    shortType: {
      id: 'Aplikasi Web Analisis Relasi & Logika AI',
      en: 'AI Relationship & Logic Analysis Web App',
    },
    description: {
      id: 'Aplikasi web interaktif berbasis AI untuk eksplorasi perspektif komunikasi, kompatibilitas, dan penalaran logis dalam dinamika relasi.',
      en: 'Interactive AI-powered web application exploring communication dynamics, compatibility insights, and logical reasoning in relationships.',
    },
    architectureNotes: {
      id: 'Sudah aktif dan dapat langsung diakses melalui domain klien lovelogicai.kopi.pw.',
      en: 'Live and directly accessible via client domain lovelogicai.kopi.pw.',
    },
  },
  {
    id: 'edu',
    primaryDomain: 'edu.vz.gay',
    altDomains: ['lms.vz.gay'],
    internalRoute: '/edu',
    category: 'education',
    status: 'coming_soon',
    iconName: 'graduation-cap',
    name: {
      id: 'VZ Edu',
      en: 'VZ Edu',
    },
    shortType: {
      id: 'Payung Edukasi, Pembelajaran & WiyataxLMS SaaS (Segera Hadir)',
      en: 'Education Hub, Learning Suite & WiyataxLMS SaaS (Coming Soon)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Payung layanan edukasi dan pembelajaran terpadu di edu.vz.gay yang menaungi WiyataxLMS edisi SaaS terkelola (lms.vz.gay), kurikulum & kelas daring, verifikasi sertifikat, konsol institusi multi-tenant, serta tautan lintas aplikasi edukasi vz.gay.',
      en: '[COMING SOON — NOT YET AVAILABLE] Unified education and learning umbrella at edu.vz.gay housing the managed WiyataxLMS SaaS edition (lms.vz.gay), open courses & curriculum tools, verifiable academic credentials, a multi-tenant institutional console, and connected vz.gay learning platforms.',
    },
    clientDomainPatterns: [
      'edu.vz.gay',
      'lms.vz.gay',
      '*.edu.vz.gay',
      'wiyataxlms.code.vz.gay',
      'wiyataxlms.orgz.top',
    ],
    liveChildren: [
      {
        name: 'WiyataxLMS',
        domain: 'wiyataxlms.code.vz.gay',
        altDomain: 'wiyataxlms.orgz.top',
        kind: 'demo',
        description: {
          id: 'Portal akademik & LMS white-label multi-tenant di dalam VZ Edu (PPDB Online, Rapor Digital, Portal Siswa, Theme Studio, AI FAQ, Open API) — demo aktif tersedia sembari edisi SaaS lms.vz.gay disiapkan',
          en: 'Multi-tenant white-label academic portal & LMS inside VZ Edu (Online PPDB, Digital Gradebook, Student Portal, Theme Studio, AI FAQ, Open API) — live preview available while lms.vz.gay SaaS is in preparation',
        },
      },
    ],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia secara penuh di edu.vz.gay dan lms.vz.gay). VZ Edu dirancang sebagai payung utama ekosistem edukasi vz.gay yang mengintegrasikan WiyataxLMS (lms.vz.gay untuk SaaS terkelola, dengan pratinjau aktif di wiyataxlms.code.vz.gay / wiyataxlms.orgz.top), konsol sekolah/kampus (*.edu.vz.gay), kurikulum terbuka, sertifikat terverifikasi, serta koneksi ke VZ Science & Knowledge (science.vz.gay), VZ Kids (kids.vz.gay), Mari Menulis, VZ Green, VZ Books, VZ Library, VZ Journal, dan VZ Desk.',
      en: 'STATUS: COMING SOON (not yet publicly launched on edu.vz.gay or lms.vz.gay). VZ Edu is planned as the unified vz.gay education hub uniting WiyataxLMS (lms.vz.gay managed SaaS, with its live preview already running at wiyataxlms.code.vz.gay / wiyataxlms.orgz.top), institutional workspaces (*.edu.vz.gay), open courses, verifiable credentials, and connected education platforms including VZ Science & Knowledge (science.vz.gay), VZ Kids (kids.vz.gay), Mari Menulis, VZ Green, VZ Books, VZ Library, VZ Journal, and VZ Desk.',
    },
    highlights: [
      {
        label: { id: 'Status Ketersediaan', en: 'Availability Status' },
        value: {
          id: 'Segera Hadir (Coming Soon) — edu.vz.gay & lms.vz.gay sedang dalam tahap cetak biru; pratinjau WiyataxLMS sudah dapat dicoba langsung',
          en: 'Coming Soon — edu.vz.gay & lms.vz.gay are in blueprint phase; the live WiyataxLMS preview is available to explore now',
        },
      },
      {
        label: { id: 'WiyataxLMS di Dalam VZ Edu', en: 'WiyataxLMS Inside VZ Edu' },
        value: {
          id: 'lms.vz.gay (SaaS terkelola, Segera Hadir) · Pratinjau aktif di wiyataxlms.code.vz.gay & wiyataxlms.orgz.top (PPDB, Rapor Digital, CMS, AI FAQ, Open API)',
          en: 'lms.vz.gay (Managed SaaS, Coming Soon) · Live preview at wiyataxlms.code.vz.gay & wiyataxlms.orgz.top (PPDB, Gradebook, CMS, AI FAQ, Open API)',
        },
      },
      {
        label: { id: 'Modul Payung VZ Edu', en: 'Planned VZ Edu Umbrella Modules' },
        value: {
          id: 'WiyataxLMS SaaS · Konsol Institusi (*.edu.vz.gay) · Kurikulum & Kelas Terbuka · Sertifikat & Verifikasi Akademik',
          en: 'WiyataxLMS SaaS · Institutional Console (*.edu.vz.gay) · Open Courses & Curriculum · Verifiable Academic Credentials',
        },
      },
      {
        label: { id: 'Koneksi Ekosistem & SSO', en: 'Ecosystem & SSO Integration' },
        value: {
          id: 'Autentikasi tunggal accounts.vz.gay · Terhubung dengan VZ Science & Knowledge, VZ Kids, VZ Desk, Mari Menulis, VZ Green, VZ Books, VZ Library & VZ Journal',
          en: 'Unified accounts.vz.gay SSO · Connected with VZ Science & Knowledge, VZ Kids, VZ Desk, Mari Menulis, VZ Green, VZ Books, VZ Library & VZ Journal',
        },
      },
    ],
  },
  {
    id: 'wiyataxlms',
    primaryDomain: 'wiyataxlms.code.vz.gay',
    altDomains: ['wiyataxlms.orgz.top'],
    category: 'education',
    status: 'live',
    iconName: 'graduation-cap',
    name: {
      id: 'WiyataxLMS',
      en: 'WiyataxLMS',
    },
    shortType: {
      id: 'Portal Akademik & LMS Multi-Tenant',
      en: 'Multi-Tenant Academic Portal & LMS',
    },
    description: {
      id: 'Template portal akademik & sistem manajemen pembelajaran (LMS) white-label multi-tenant siap Self-Hosted maupun SaaS Cloud dengan modul PPDB Online, Rapor Digital, Portal Siswa, CMS, AI FAQ, dan Open API.',
      en: 'Multi-tenant white-label academic portal & LMS platform ready for Self-Hosted or SaaS Cloud with Online Admissions (PPDB), Digital Gradebook, Student Portal, Theme Studio, AI FAQ, and Open API.',
    },
    architectureNotes: {
      id: 'Demo aktif di *.code.vz.gay dengan domain alias wiyataxlms.orgz.top. Merupakan bagian inti dari ekosistem VZ Edu (edu.vz.gay) dengan rencana edisi SaaS Cloud terkelola di lms.vz.gay (Segera Hadir).',
      en: 'Active demo service under *.code.vz.gay with live alias domain wiyataxlms.orgz.top. Part of the upcoming VZ Edu umbrella (edu.vz.gay) with a planned managed Cloud SaaS edition at lms.vz.gay (Coming Soon).',
    },
  },
  {
    id: 'marimenulis',
    primaryDomain: 'marimenulis.web.id',
    launchUrl: 'https://www.marimenulis.web.id/',
    category: 'education',
    status: 'live',
    iconName: 'feather',
    name: {
      id: 'Mari Menulis',
      en: 'Mari Menulis',
    },
    shortType: {
      id: 'Platform Literasi & Kepenulisan',
      en: 'Writing & Literacy Portal',
    },
    description: {
      id: 'Platform ekosistem edukasi dan literasi kepenulisan Indonesia. Saat ini sudah online pada tahap awal (rilis fondasi 0) dan terus dikembangkan secara bertahap.',
      en: 'Indonesian writing and digital literacy ecosystem platform. Live in its initial foundation stage (release 0) with ongoing editorial expansion.',
    },
    architectureNotes: {
      id: 'Tersedia di marimenulis.web.id (www.marimenulis.web.id) sebagai bagian dari ekosistem edukasi dan literasi vz.gay.',
      en: 'Live at marimenulis.web.id (www.marimenulis.web.id) as part of the vz.gay education and literacy network.',
    },
  },
  {
    id: 'republikjomokerto',
    primaryDomain: 'republikjomokerto.vercel.app',
    category: 'media_content',
    status: 'live',
    iconName: 'smile',
    name: {
      id: 'Republik Jomokerto',
      en: 'Republik Jomokerto',
    },
    shortType: {
      id: 'Portal Komunitas Hiburan',
      en: 'Community & Entertainment Portal',
    },
    description: {
      id: 'Portal warga & komunitas hiburan Republik Jomokerto dengan Kartu Tanda Penjomok (KTP), link-in-bio, timeline teks dan gambar, chat real-time, serta peta hybrid Ngawi dan dunia game.',
      en: 'Republik Jomokerto entertainment community portal featuring digital citizen cards (KTP), link-in-bio, text/image timeline, real-time chat, and hybrid maps.',
    },
    architectureNotes: {
      id: 'Sudah aktif dan dapat langsung diakses di republikjomokerto.vercel.app.',
      en: 'Live and directly accessible at republikjomokerto.vercel.app.',
    },
  },
  {
    id: 'desk',
    primaryDomain: 'desk.vz.gay',
    altDomains: ['view.vz.gay', 'pub.vz.gay'],
    category: 'productivity',
    status: 'live',
    iconName: 'briefcase',
    name: {
      id: 'VZ Desk',
      en: 'VZ Desk',
    },
    shortType: {
      id: 'Suite Produktivitas & Kreatif (17 Layanan + View/Pub)',
      en: 'Productivity & Creative Suite (17 Apps + View/Pub)',
    },
    description: {
      id: 'Meja kerja digital terpadu yang sudah aktif bersama 17 sub-aplikasinya (Docs, Sheets, Presentations, Craft 3D, Design, Motion, Draw, Forms, Math, Ekonometrics, Metrics, Diary, Press, Flowcharts, Chat, Groups, Contacts) serta subdomain publikasi UGC view.vz.gay dan pub.vz.gay dengan dukungan ekspor format perkantoran (DOC/DOCX, XLS/XLSX, PPT/PPTX, PDF, CSV, SVG, OBJ, VCF).',
      en: 'Live unified cloud workspace uniting all 17 active productivity, creative, analytics, and communication apps plus public UGC publishing domains view.vz.gay and pub.vz.gay, backed by plain-text storage and full office format exports (DOC/DOCX, XLS/XLSX, PPT/PPTX, PDF, CSV, SVG, OBJ, VCF).',
    },
    clientDomainPatterns: [
      'view.vz.gay',
      'pub.vz.gay',
      'docs.vz.gay',
      'sheets.vz.gay',
      'presentations.vz.gay',
      'craft.vz.gay',
      'design.vz.gay',
      'motion.vz.gay',
      'draw.vz.gay',
      'forms.vz.gay',
      'math.vz.gay',
      'ekonometrics.vz.gay',
      'metrics.vz.gay',
      'diary.vz.gay',
      'press.vz.gay',
      'flowcharts.vz.gay',
      'chat.vz.gay',
      'groups.vz.gay',
      'contacts.vz.gay',
    ],
    liveChildren: [
      {
        name: 'VZ Desk View (UGC Viewer)',
        domain: 'view.vz.gay',
        kind: 'app',
        description: {
          id: 'Subdomain publik untuk membaca dan menampilkan hasil karya atau dokumen VZ Desk secara publik',
          en: 'Public viewer subdomain for sharing and displaying published VZ Desk creations and documents',
        },
      },
      {
        name: 'VZ Desk Pub (UGC Publishing)',
        domain: 'pub.vz.gay',
        kind: 'app',
        description: {
          id: 'Subdomain penerbitan konten buatan pengguna (UGC) langsung dari seluruh aplikasi VZ Desk',
          en: 'User-generated content (UGC) publishing endpoint for instant sharing from VZ Desk apps',
        },
      },
    ],
    architectureNotes: {
      id: 'Sudah aktif di desk.vz.gay beserta seluruh 17 sub-aplikasi dan 2 domain publikasi UGC (view.vz.gay & pub.vz.gay). Kini dilengkapi pemeriksa ejaan Hunspell (spellcheck bergaris bawah bergelombang) di VZ Docs, integrasi pemendek tautan kustom berautentikasi SSO dengan links.vz.gay, penyimpanan hemat ruang (.md, .csv, .svg, .typ, .vcf) dengan ekspor DOC/DOCX, XLS/XLSX, PPT/PPTX, PDF, serta enkripsi offline .enc via myvault.app.vz.gay.',
      en: 'Live at desk.vz.gay along with all 17 sub-apps and 2 public UGC publishing subdomains (view.vz.gay & pub.vz.gay). Now equipped with Hunspell-based wavy-underline spellcheck in VZ Docs, SSO-authenticated custom shortlink integration with links.vz.gay, compact plain-text source storage (.md, .csv, .svg, .typ, .vcf) with DOC/DOCX, XLS/XLSX, PPT/PPTX, PDF exports, and offline .enc encryption via myvault.app.vz.gay.',
    },
    highlights: [
      {
        label: { id: '17 Sub-Aplikasi, Hunspell & Shortlink SSO', en: '17 Live Sub-Apps, Hunspell & SSO Shortlinks' },
        value: {
          id: '17 sub-aplikasi produktivitas aktif + view.vz.gay & pub.vz.gay · Pemeriksa ejaan Hunspell di Docs & tautan pendek links.vz.gay',
          en: 'All 17 productivity sub-apps live + view.vz.gay & pub.vz.gay · Hunspell spellcheck in Docs & custom links.vz.gay shortlinks',
        },
      },
      {
        label: { id: 'Ekspor Format Kantor & Standar', en: 'Office & Open Format Exports' },
        value: {
          id: 'DOC/DOCX · XLS/XLSX · PPT/PPTX · PDF · CSV · SVG · OBJ · VCF · WebP/AVIF',
          en: 'DOC/DOCX · XLS/XLSX · PPT/PPTX · PDF · CSV · SVG · OBJ · VCF · WebP/AVIF',
        },
      },
      {
        label: { id: 'Mode Web & Offline (.enc)', en: 'Web & Offline Modes (.enc)' },
        value: {
          id: 'Autosave SSO di browser + kontainer terenkripsi AES .enc via myvault.app.vz.gay',
          en: 'Browser SSO autosave + encrypted .enc containers via myvault.app.vz.gay',
        },
      },
    ],
  },
  {
    id: 'app',
    primaryDomain: 'app.vz.gay',
    category: 'productivity',
    status: 'live',
    iconName: 'layout-grid',
    name: {
      id: 'VZ App Hub',
      en: 'VZ App Hub',
    },
    shortType: {
      id: 'Peluncur Aplikasi Web (*.app.vz.gay)',
      en: 'Web App Launcher (*.app.vz.gay)',
    },
    description: {
      id: 'Pusat aplikasi web terpadu yang sudah aktif untuk mengakses berbagai utilitas harian dan aplikasi mandiri di bawah namespace *.app.vz.gay bersama VZ Play.',
      en: 'Live unified web application launcher for accessing daily utility tools and standalone web apps under *.app.vz.gay alongside VZ Play.',
    },
    clientDomainPatterns: ['*.app.vz.gay', '*.game.vz.gay'],
    architectureNotes: {
      id: 'Sudah aktif di app.vz.gay dan bersinergi dengan play.vz.gay untuk mengindeks aplikasi utilitas *.app.vz.gay.',
      en: 'Live at app.vz.gay and paired with play.vz.gay for indexing *.app.vz.gay utility applications.',
    },
  },
  {
    id: 'mail',
    primaryDomain: 'mail.vz.gay',
    category: 'productivity',
    status: 'live',
    iconName: 'mail',
    name: {
      id: 'VZ Mail',
      en: 'VZ Mail',
    },
    shortType: {
      id: 'Email Privat Antarmuka Percakapan',
      en: 'Offline-First Conversational Email',
    },
    description: {
      id: 'Klien surat elektronik dengan tampilan gelembung percakapan cepat yang terhubung dengan chat.vz.gay. Data disimpan lokal di perangkat tanpa retensi kotak surat di server.',
      en: 'Email client with a fast conversational bubble interface connected to chat.vz.gay. Messages live locally on your device with zero server mailbox retention.',
    },
    architectureNotes: {
      id: 'Sudah aktif di mail.vz.gay dengan prinsip privasi maksimal tanpa penyimpanan email di server. Sinkronisasi antar perangkat dilakukan melalui ekspor & impor berkas cadangan terenkripsi (.eml, .mbox, .enc).',
      en: 'Live at mail.vz.gay with a privacy-first local-device architecture and zero server mailbox storage; cross-device sync works via encrypted backup files (.eml, .mbox, .enc).',
    },
  },
  {
    id: 'builder',
    primaryDomain: 'builder.vz.gay',
    category: 'web_business',
    status: 'live',
    iconName: 'globe',
    name: {
      id: 'VZ Builder',
      en: 'VZ Builder',
    },
    shortType: {
      id: 'Studio Website Modular, Go-Blog & Marketplace Hub',
      en: 'Modular Website Studio, Go-Blog & Marketplace Hub',
    },
    description: {
      id: 'Studio pembuat situs web, blog, dan etalase toko berbasis cloud yang sudah aktif di builder.vz.gay dengan 60 template kreatif + mode DIY dari nol, editor mobile 3-mode (Kanvas, Blok, Edit & Tema), pemilih warna kustom (HEX/RGB/Slider), unggah font kustom & pemeriksa ejaan kamus Hunspell LibreOffice, tab SEO & Open Graph khusus, Audit Log terisolasi per akun, serta modul & blok kanvas opt-in per-situs (Flipbook 3D + Audio, Kuis Edukatif, Booking & Portfolio Lightbox, Kalender & Unduhan Multi-CDN, Ulasan Bintang, Tiket Bantuan TKT-..., REST API v1 X-API-Key, dan 5-Mode Backup SHA-256).',
      en: 'Live cloud website, blog, and storefront studio at builder.vz.gay featuring 60 creative templates + Start-from-Scratch DIY mode, a mobile-optimized 3-mode Studio Editor (Canvas, Blocks, Edit & Theme), custom color picker (HEX/RGB/sliders), custom font uploader & Hunspell LibreOffice dictionary spellcheck, dedicated SEO & Open Graph studio, per-account isolated Audit Log, and per-site opt-in canvas blocks & modules (3D Flipbook + Web Audio, Educational Quiz, Service Booking & Portfolio Lightbox, Calendar & Multi-CDN Downloads, Star Reviews, TKT-... Customer Support Tickets, Open REST API v1 X-API-Key, and 5-Mode SHA-256 Backup/Restore).',
    },
    clientDomainPatterns: [
      '*.orgz.top',
      '*.kopi.pw',
      '*.jajanan.online',
      '*.kaca.blog',
      '*.web.vz.gay',
      '*.site.vz.gay',
    ],
    liveChildren: [
      {
        name: 'LoveLogic AI',
        domain: 'lovelogicai.kopi.pw',
        kind: 'app',
        description: {
          id: 'Aplikasi web interaktif analisis relasi & penalaran logis berbasis AI',
          en: 'Interactive AI relationship dynamics and logical reasoning web app',
        },
      },
      {
        name: 'UNUL — Dokumentasi Bahasa & Enki Engine',
        domain: 'wisatamasalalu.kaca.blog',
        kind: 'app',
        description: {
          id: 'Dokumentasi resmi bahasa pemrograman UNUL & Enki Engine C (sintaksis Indonesia, UI OTIM/SNUL, database Imah · Playground kompiler daring 2-Worker via Service Bindings + Cloudflare Containers GCC non-root tanpa sudo: Segera Hadir / Coming Soon)',
          en: 'Official documentation for the UNUL programming language & Enki Engine C (Indonesian syntax, OTIM/SNUL UI, Imah DB · 2-Worker Service Bindings + Cloudflare Containers non-root GCC online compiler sandbox: Coming Soon)',
        },
      },
      {
        name: 'UNUL AI — Pelatihan Model & Obrolan Bahasa UNUL',
        domain: 'ai.wisatamasalalu.kaca.blog',
        kind: 'app',
        description: {
          id: 'Pusat pelatihan dataset ChatML tervalidasi Enki & ruang obrolan multibahasa UNUL (Indonesia, Arab, Jawa, Sunda, Hindi)',
          en: 'Enki-validated ChatML dataset factory & multi-language UNUL AI chat hub (Indonesian, Arabic, Javanese, Sundanese, Hindi)',
        },
      },
    ],
    architectureNotes: {
      id: 'Berjalan di Cloudflare D1 + R2 + KV dengan isolasi penuh per-situs (seluruh modul tambahan dari InkFrame Flipbook, LensaStudio, WiyataxLMS, dan Republik Jomokerto bersifat opt-in per situs agar portal utama tetap bersih). Dilengkapi sanitasi ketat pada Canonical/Open Graph URL, importer WordPress XML (WXR)/JSON/MD/HTML, serta Recycle Bin 14 hari.',
      en: 'Powered by Cloudflare D1 + R2 + KV with strict per-site tenant isolation (all capabilities adopted from InkFrame Flipbook, LensaStudio, WiyataxLMS, and Republik Jomokerto are per-site opt-in modules and canvas blocks so the main portal stays clean). Includes strict Canonical/Open Graph sanitization, WordPress XML (WXR)/JSON/MD/HTML importing, and a 14-day Recycle Bin.',
    },
    highlights: [
      {
        label: {
          id: 'Studio Visual Mobile 3-Mode, Warna/Font Kustom & Hunspell',
          en: '3-Mode Mobile Studio, Custom Color/Font & Hunspell',
        },
        value: {
          id: 'Sakelar Kanvas/Blok/Tema ramah ponsel · Color Picker (HEX/Slider) · Upload Font Kustom ke Aset · Kamus Ejaan Hunspell LibreOffice',
          en: 'Mobile 3-mode Canvas/Blocks/Theme switcher · Color Picker (HEX/Sliders) · Custom Font Asset Uploader · Hunspell LibreOffice Spellcheck',
        },
      },
      {
        label: {
          id: 'Blok Kanvas & Modul Situs Opt-In (Per-Situs Client)',
          en: 'Per-Site Opt-In Canvas Blocks & Public Add-on Modules',
        },
        value: {
          id: '+ Flipbook 3D & Audio · + Kuis Edukatif · + Booking & Lightbox · + Kalender Multi-CDN · Ulasan Bintang · Tiket TKT-... · REST API v1 (X-API-Key)',
          en: '+ 3D Flipbook & Audio · + Interactive Quiz · + Booking & Lightbox · + Multi-CDN Calendar · Star Reviews · TKT-... Tickets · REST API v1 (X-API-Key)',
        },
      },
      {
        label: {
          id: 'SEO & Open Graph Studio, Audit Log & 5-Mode Backup SHA-256',
          en: 'SEO & Open Graph Studio, Audit Log & 5-Mode SHA-256 Backup',
        },
        value: {
          id: 'Editor Meta/Canonical/OG/Twitter Card · Audit Log terisolasi per akun · Importer WordPress XML/MD/HTML · 5-Mode Backup & Skin Tema JSON/XML',
          en: 'Meta/Canonical/OG/Twitter Card configurator · Isolated per-account Audit Log · WordPress XML/MD/HTML Importer · 5-Mode Backup & Theme Skin JSON/XML',
        },
      },
    ],
  },
  {
    id: 'go-blog',
    primaryDomain: 'go-blog.vz.gay',
    altDomains: ['goblog.vz.gay'],
    category: 'web_business',
    status: 'live',
    iconName: 'pen-line',
    name: {
      id: 'Go-Blog',
      en: 'Go-Blog',
    },
    shortType: {
      id: 'Platform Penerbitan Blog, Importer WordPress & *.kaca.blog',
      en: 'Blog Publishing, WordPress Importer & *.kaca.blog Network',
    },
    description: {
      id: 'Platform penerbitan blog dan manajemen artikel modern yang sudah aktif di go-blog.vz.gay dan goblog.vz.gay dengan editor Markdown/WYSIWYG berpemeriksa ejaan Hunspell, importer arsip WordPress XML (WXR)/JSON & dokumen (.md/.html/.txt), konfigurasi SEO/Open Graph per situs, modul opt-in ulasan pembaca bersarang & kuis interaktif, serta subdomain penulis *.kaca.blog.',
      en: 'Live blog and article publishing platform at go-blog.vz.gay and goblog.vz.gay featuring Markdown/WYSIWYG editing with Hunspell spellcheck, WordPress XML (WXR)/JSON and document (.md/.html/.txt) importing, per-site SEO/Open Graph controls, opt-in nested reader reviews and interactive quizzes, and writer subdomains under *.kaca.blog.',
    },
    clientDomainPatterns: ['*.kaca.blog', 'wisatamasalalu.kaca.blog', 'ai.wisatamasalalu.kaca.blog'],
    liveChildren: [
      {
        name: 'UNUL — Dokumentasi Bahasa & Enki Engine',
        domain: 'wisatamasalalu.kaca.blog',
        kind: 'app',
        description: {
          id: 'Dokumentasi resmi bahasa pemrograman UNUL & Enki Engine C di *.kaca.blog (Playground kompiler C/UNUL 2-Worker Service Bindings + Cloudflare Containers GCC non-root berbatas ulimit & timeout: Segera Hadir / Coming Soon)',
          en: 'Official UNUL programming language & Enki Engine C documentation on *.kaca.blog (2-Worker Service Bindings + Cloudflare Containers non-root GCC online compiler sandbox with ulimit & timeout isolation: Coming Soon)',
        },
      },
      {
        name: 'UNUL AI — Pelatihan Model & Obrolan Bahasa UNUL',
        domain: 'ai.wisatamasalalu.kaca.blog',
        kind: 'app',
        description: {
          id: 'Portal pelatihan dataset ChatML Enki & ruang obrolan multibahasa UNUL (Indonesia, Arab, Jawa, Sunda, Hindi)',
          en: 'Enki ChatML dataset training hub & multi-language UNUL AI conversational portal',
        },
      },
    ],
    redirectRules: [{ from: 'kaca.blog', to: 'https://go-blog.vz.gay', code: 301 }],
    architectureNotes: {
      id: 'Sudah aktif di go-blog.vz.gay dan goblog.vz.gay. Domain root kaca.blog diarahkan permanen (HTTP 301) ke go-blog.vz.gay, sedangkan blog.vz.gay berdiri sendiri sebagai blog resmi VZ. Mendukung kuota fair-use harian, 5-mode backup SHA-256, dan Open REST API v1 per blog.',
      en: 'Live at go-blog.vz.gay and goblog.vz.gay. Root domain kaca.blog redirects (HTTP 301) to go-blog.vz.gay, while blog.vz.gay operates independently as the official VZ Blog. Supports daily fair-use publishing quotas, 5-mode SHA-256 backups, and per-blog Open REST API v1.',
    },
  },
  {
    id: 'blog',
    primaryDomain: 'blog.vz.gay',
    category: 'web_business',
    secondaryCategories: ['media_content'],
    status: 'live',
    iconName: 'newspaper',
    name: {
      id: 'VZ Official Blog',
      en: 'VZ Official Blog',
    },
    shortType: {
      id: 'Blog Resmi & Catatan Rilis Ekosistem',
      en: 'Official Ecosystem Blog & Release Notes',
    },
    description: {
      id: 'Publikasi resmi ekosistem vz.gay untuk pengumuman rilis layanan, artikel arsitektur teknis, panduan pengguna, dan pembaruan produk tanpa subdomain klien tingkat dua.',
      en: 'Official vz.gay publication for platform release announcements, engineering notes, user guides, and ecosystem updates on a clean dedicated domain without level-2 client subdomains.',
    },
    architectureNotes: {
      id: 'Sudah aktif di blog.vz.gay sebagai blog resmi internal VZ (tidak lagi dialihkan ke Go-Blog maupun memakai *.blog.vz.gay karena batas SSL wildcard Cloudflare pada subdomain tingkat 2).',
      en: 'Live at blog.vz.gay as the official VZ blog (no longer redirecting to Go-Blog or using *.blog.vz.gay due to Cloudflare level-2 wildcard SSL limitations).',
    },
  },
  {
    id: 'business',
    primaryDomain: 'business.vz.gay',
    category: 'web_business',
    status: 'live',
    iconName: 'store',
    name: {
      id: 'VZ Business',
      en: 'VZ Business',
    },
    shortType: {
      id: 'Generator Marketplace SaaS, 6-Channel Checkout & QRIS Dinamis',
      en: 'SaaS Marketplace Generator, 6-Channel Checkout & Dynamic QRIS',
    },
    description: {
      id: 'Generator marketplace dan etalase toko online SaaS yang sudah aktif di business.vz.gay dengan subdomain bisnis instan (*.jajanan.online, *.biz.orgz.top). Kini dilengkapi Mesin Pembayaran & Checkout Mandiri 6-Kanal (QRIS Statis & EMVCo QRIS Dinamis CRC-16 otomatis, Opsi Bayar DP vs Lunas, Transfer Bank/E-Wallet, Checkout & Pengingat Multi-Gateway WhatsApp, Tautan/API Pembayaran Eksternal Tripay/Midtrans/Xendit/Mayar, COD, Cetak Invoice Toko PDF INV-..., serta pratinjau VZ Pay pay.vz.gay).',
      en: 'Live turnkey SaaS marketplace and online storefront generator at business.vz.gay with instant merchant subdomains (*.jajanan.online, *.biz.orgz.top). Now equipped with a 6-Channel Merchant Payment & Checkout Engine (Static & automated EMVCo Dynamic QRIS CRC-16, Down Payment DP vs Full Payment, Manual Bank/E-Wallet, Multi-Gateway WhatsApp Checkout & Reminders, External Payment Links/APIs for Tripay/Midtrans/Xendit/Mayar, COD, Printable Store Invoice PDFs INV-..., and VZ Pay pay.vz.gay preview).',
    },
    clientDomainPatterns: ['*.jajanan.online', '*.biz.orgz.top'],
    liveChildren: [
      {
        name: 'SkripX Self-Hosted Marketplace Demo',
        domain: 'demo.jajanan.online',
        kind: 'demo',
        description: {
          id: 'Demo tunggal source code marketplace & portal reseller self-hosted (edisi SaaS menggunakan *.jajanan.online)',
          en: 'Single-domain demo for the self-hosted marketplace & reseller portal code (SaaS edition uses *.jajanan.online)',
        },
      },
      {
        name: 'Jajanan Online SaaS & Qiospay/QRIS Bridge',
        domain: 'jajanan.online',
        kind: 'app',
        description: {
          id: 'Portal utama jaringan etalase toko SaaS *.jajanan.online dengan konfigurasi QRIS kustom & mode jembatan pembayaran',
          en: 'Primary network hub for *.jajanan.online SaaS merchant storefronts with custom QRIS and payment bridge support',
        },
      },
    ],
    sponsor: 'jajanserver.com',
    architectureNotes: {
      id: 'Sudah aktif di business.vz.gay dengan dukungan sponsor jajanserver.com. Menyediakan 3 mode alur checkout keranjang, blok opsional Booking Jadwal Layanan & Portfolio Lightbox maupun Katalog Flipbook 3D, ringkasan finansial merchant, serta audit log perubahan pembayaran yang terisolasi per toko.',
      en: 'Live at business.vz.gay and sponsored by jajanserver.com. Offers 3 selectable buyer cart checkout flows, optional Service Booking & Portfolio Lightbox and 3D Flipbook Catalog blocks, merchant financial summaries, and per-store isolated payment audit logging.',
    },
    highlights: [
      {
        label: {
          id: 'Matriks 6 Kanal Pembayaran & EMVCo QRIS Dinamis (CRC-16)',
          en: '6-Channel Payment Matrix & EMVCo Dynamic QRIS (CRC-16)',
        },
        value: {
          id: 'QRIS Statis & Konversi QRIS Dinamis CRC-16 otomatis · Bank/E-Wallet · WhatsApp · Link/API Eksternal (Midtrans/Xendit/Tripay) · COD · Pratinjau VZ Pay',
          en: 'Static & automated EMVCo Dynamic QRIS CRC-16 · Bank/E-Wallet · WhatsApp · External Links/APIs (Midtrans/Xendit/Tripay) · COD · VZ Pay Preview',
        },
      },
      {
        label: {
          id: '3 Mode Checkout, Opsi Down Payment (DP) & Invoice PDF',
          en: '3 Checkout Modes, Down Payment (DP) & Printable Invoice PDF',
        },
        value: {
          id: 'Pilihan bayar DP (% / nominal IDR) atau Lunas · Halaman Invoice Toko (INV-...) dengan unggah bukti bayar & Cetak PDF · Multi-Gateway WA (wa.me, Fonnte, Wablas, WA Cloud)',
          en: 'Selectable DP (% or fixed IDR) vs Full Payment · Store Invoice (INV-...) with proof upload & Print to PDF · Multi-Gateway WA (wa.me, Fonnte, Wablas, WA Cloud)',
        },
      },
      {
        label: {
          id: 'Modul Toko Opt-In (Booking, Flipbook 3D, Ulasan & Tiket TKT-...)',
          en: 'Opt-In Storefront Modules (Booking, 3D Flipbook, Reviews & Tickets)',
        },
        value: {
          id: 'Blok Booking Jadwal & Portfolio Lightbox · Katalog Flipbook 3D · Ulasan Bintang (1–5) · Widget Tiket Bantuan Pelanggan (TKT-YYYY-...)',
          en: 'Service Booking & Portfolio Lightbox block · 3D Flipbook Catalog · 1–5 Star Customer Reviews · Customer Support Ticket Widget (TKT-YYYY-...)',
        },
      },
    ],
  },
  {
    id: 'pay',
    primaryDomain: 'pay.vz.gay',
    category: 'web_business',
    status: 'development',
    iconName: 'credit-card',
    name: {
      id: 'VZ Pay',
      en: 'VZ Pay',
    },
    shortType: {
      id: 'Gerbang Pembayaran & Integrasi Tripay',
      en: 'Payment Gateway & Tripay Integration',
    },
    description: {
      id: 'Layanan pembayaran digital, faktur otomatis, dan manajemen transaksi terpadu untuk layanan vz.gay serta toko klien (*.jajanan.online) dengan rencana dukungan gerbang pembayaran Tripay dan ekspor mutasi CSV/XLSX.',
      en: 'Unified digital payment, automated invoicing, and transaction management service for vz.gay tools and merchant storefronts (*.jajanan.online) with planned Tripay payment gateway integration and CSV/XLSX ledger exports.',
    },
    architectureNotes: {
      id: 'Saat ini sedang dalam pengembangan (pratinjau katalog channel VZ Pay via Tripay sudah terpasang di panel pembayaran VZ Builder & VZ Business).',
      en: 'Currently in development (the VZ Pay via Tripay automated channel catalog preview is already integrated into the VZ Builder & VZ Business payment panel).',
    },
  },
  {
    id: 'links',
    primaryDomain: 'links.vz.gay',
    category: 'web_business',
    status: 'live',
    iconName: 'link-2',
    name: {
      id: 'VZ Links',
      en: 'VZ Links',
    },
    shortType: {
      id: 'SaaS Link-in-Bio & Pemendek Tautan Lintas Ekosistem',
      en: 'Link-in-Bio & Cross-Ecosystem URL Shortener',
    },
    description: {
      id: 'Platform SaaS untuk membuat halaman tautan profil (link-in-bio), pemendek URL kustom cepat, pembuatan kode QR, dan statistik klik yang kini terhubung langsung dengan autentikasi SSO lintas layanan VZ Desk dan VZ Builder.',
      en: 'SaaS platform for customizable link-in-bio pages, custom short URLs, QR generation, and click analytics, now natively bridged with cross-service SSO authentication from VZ Desk and VZ Builder.',
    },
    architectureNotes: {
      id: 'Sudah aktif di links.vz.gay dengan pengikatan shortlink lintas-tenant yang aman (memvalidasi Origin, header identitas aktor SSO, dan target URL ekosistem *.vz.gay).',
      en: 'Live at links.vz.gay with secure cross-tenant shortlink binding (validating Origin, SSO actor identity headers, and trusted *.vz.gay ecosystem target URLs).',
    },
  },
  {
    id: 'ads',
    primaryDomain: 'ads.vz.gay',
    category: 'web_business',
    status: 'live',
    iconName: 'megaphone',
    name: {
      id: 'VZ Ads',
      en: 'VZ Ads',
    },
    shortType: {
      id: 'Gerbang & Sandbox Lelang Jaringan Periklanan Ekosistem VZ',
      en: 'Official Gateway & Ad Auction Sandbox for the VZ Ad Network',
    },
    description: {
      id: 'Halaman pengantar resmi dan Sandbox Lelang & Pratinjau Iklan Langsung yang sudah aktif di ads.vz.gay untuk jaringan periklanan kontekstual ekosistem vz.gay (CPC, CPM, & House Sponsor), dilengkapi validator sintaks ads.txt / tag <meta> serta skema bagi hasil transparan 75% Penerbit · 25% Operasional Jaringan (pendaftaran akun mandiri penerbit/pengiklan menyusul, serupa dengan rilis gerbang ai.vz.gay).',
      en: 'Official landing gateway and interactive Live Ad Auction & Rendering Sandbox live at ads.vz.gay for the vz.gay contextual ad network (CPC, CPM, & House Sponsor), featuring an instant ads.txt / <meta> syntax validator and a transparent 75% Publisher · 25% Network Operations revenue split (self-serve account onboarding will follow in the next rollout phase, similar to ai.vz.gay).',
    },
    clientDomainPatterns: ['ads.vz.gay'],
    architectureNotes: {
      id: 'Sudah aktif (HTTP 200) di ads.vz.gay menggunakan Cloudflare Pages Functions dengan kriptografi edge untuk penandatanganan token tayangan/klik, skema database properti penerbit & moderasi keamanan konten, serta integrasi ke panel iklan di VZ Builder dan pencairan VZ Pay.',
      en: 'Live (HTTP 200) at ads.vz.gay backed by Cloudflare Pages Functions with edge cryptography for impression/click token signing, publisher property and content moderation database schemas, and planned payout bridging to VZ Pay.',
    },
    highlights: [
      {
        label: {
          id: 'Landing Gateway & Sandbox Lelang Langsung (Aktif di ads.vz.gay)',
          en: 'Landing Gateway & Live Auction Sandbox (Live at ads.vz.gay)',
        },
        value: {
          id: 'Simulasi lelang kampanye CPC/CPM/House Sponsor & validator sintaks ads.txt (<meta>) interaktif (pendaftaran mandiri segera dibuka)',
          en: 'Interactive CPC/CPM/House Sponsor auction simulator & instant ads.txt (<meta>) syntax validator (self-serve onboarding opening next)',
        },
      },
      {
        label: {
          id: 'Skema Bagi Hasil Transparan & Anti-Fraud Edge',
          en: 'Transparent Revenue Split & Edge Anti-Fraud',
        },
        value: {
          id: '75% Pendapatan Penerbit · 25% Operasional Jaringan · 0% Biaya House Backfill · Penandatanganan token kriptografi di Cloudflare Edge',
          en: '75% Publisher Revenue · 25% Network Operations · 0% House Backfill Fee · Edge cryptographic impression/click token signing',
        },
      },
    ],
  },
  {
    id: 'nurdb',
    primaryDomain: 'nurdb.vz.gay',
    category: 'developer_cloud',
    status: 'coming_soon',
    iconName: 'database',
    name: {
      id: 'NurDB',
      en: 'NurDB',
    },
    shortType: {
      id: 'Native Universal Rapid Databases (Segera Hadir / Belum Tersedia)',
      en: 'Native Universal Rapid Databases (Coming Soon / Not Yet Available)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Native Universal Rapid Databases — terinspirasi dari makna "Nur" (cahaya), rancangan basis data multi-model (Dokumen JSON + Relasional) berkecepatan tinggi dalam satu kontainer portabel (.nur) untuk self-host maupun managed cloud di masa mendatang.',
      en: '[COMING SOON — NOT YET AVAILABLE] Native Universal Rapid Databases — inspired by "Nur" (light), a planned high-velocity multi-model database engine (JSON Document + Relational) packaged in a single portable .nur vault for future self-hosted and managed cloud deployments.',
    },
    clientDomainPatterns: [
      'nurdb.vz.gay/docs',
      'cloud.vz.gay/nurdb',
      'cloud.vz.gay/console/nurdb',
      '[vault-id]-nurdb.vz.gay',
      'nurdb.vz.gay/v1/[vault-id]',
    ],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia dan belum masuk tahap rilis pengembangan publik). Cetak biru arsitektur mencakup dokumen JSON fleksibel (Schema-on-Read), pemodelan relasi visual antartabel, isolasi multi-vault .nur per proyek, instant CoW branching, sinkronisasi local-first, TTL ephemeral micro-DB, ekspor/impor CSV/JSON/SQL, serta rencana Fase 3 Polymorphic Query Engine.',
      en: 'STATUS: COMING SOON (not yet available and not yet in active public development release). Architectural blueprint covers schemaless JSON documents, visual relational modeling, isolated per-project multi-vault .nur packaging, instant CoW branching, local-first sync, TTL ephemeral micro-DBs, CSV/JSON/SQL import-export, and a Phase 3 Polymorphic Query Engine.',
    },
    highlights: [
      {
        label: { id: 'Status Ketersediaan', en: 'Availability Status' },
        value: {
          id: 'Segera Hadir (Coming Soon) — Saat ini belum tersedia; masih berupa rancangan arsitektur masa depan ekosistem vz.gay',
          en: 'Coming Soon — Not yet available; currently an upcoming architectural blueprint for the vz.gay ecosystem',
        },
      },
      {
        label: { id: 'Rancangan NURDB Studio', en: 'Planned NURDB Studio' },
        value: {
          id: 'Grids (Tables) · Synapse (Relations) · Lenses (Queries) · Portals (Forms) · Canvas (Reports) · Flows (Triggers)',
          en: 'Grids (Tables) · Synapse (Relations) · Lenses (Queries) · Portals (Forms) · Canvas (Reports) · Flows (Triggers)',
        },
      },
      {
        label: { id: 'Target Inovasi Inti', en: 'Planned Core Innovations' },
        value: {
          id: 'Instant Branching (<50ms) · Bundel Portabel .nur (Data + UI + Logic) · Ekspor CSV/JSON/XLSX · Auto-Expire TTL Vaults',
          en: 'Instant Branching (<50ms) · Portable .nur Bundles (Data + UI + Logic) · CSV/JSON/XLSX Export · Auto-Expire TTL Vaults',
        },
      },
      {
        label: { id: 'Rencana Keamanan Fase 3', en: 'Phase 3 Security Blueprint' },
        value: {
          id: 'Polymorphic Query Engine dengan Custom Dictionary / Tokenizer per-tenant (C/Rust/LLVM)',
          en: 'Polymorphic Query Engine with per-tenant Custom Dictionary / Tokenizer (C/Rust/LLVM)',
        },
      },
    ],
  },
  {
    id: 'codeplace',
    primaryDomain: 'codeplace.vz.gay',
    category: 'developer_cloud',
    status: 'live',
    iconName: 'code-2',
    name: {
      id: 'VZ Codeplace',
      en: 'VZ Codeplace',
    },
    shortType: {
      id: 'Katalog Source Code & Template Aplikasi',
      en: 'Source Code & App Template Marketplace',
    },
    description: {
      id: 'Pusat distribusi template aplikasi dan source code siap pakai berbasis Node.js, TypeScript, PHP, hingga aplikasi Android Kotlin yang sudah aktif di codeplace.vz.gay dan dilengkapi demo langsung.',
      en: 'Live source code and application template marketplace at codeplace.vz.gay for Node.js, TypeScript, PHP, and Kotlin Android projects, each paired with an interactive preview.',
    },
    clientDomainPatterns: ['*.code.vz.gay', 'demo.jajanan.online'],
    liveChildren: [
      {
        name: 'Lensa Studio',
        domain: 'lensastudio.code.vz.gay',
        kind: 'demo',
        description: {
          id: 'Demo aplikasi & showcase template kreatif aktif',
          en: 'Live creative studio application & template showcase',
        },
      },
      {
        name: 'WiyataxLMS',
        domain: 'wiyataxlms.code.vz.gay',
        altDomain: 'wiyataxlms.orgz.top',
        kind: 'demo',
        description: {
          id: 'Portal akademik & LMS white-label multi-tenant (PPDB Online, Rapor, CMS, AI FAQ, Open API)',
          en: 'Multi-tenant white-label academic portal & LMS (Online PPDB, Gradebook, CMS, AI FAQ, Open API)',
        },
      },
      {
        name: 'OmniPost AI',
        domain: 'omnipostai.code.vz.gay',
        kind: 'demo',
        description: {
          id: 'Platform otomasi konten & penerbitan multi-kanal berbasis AI',
          en: 'AI-powered multi-channel content creation & publishing platform',
        },
      },
      {
        name: 'SkripX Marketplace Code',
        domain: 'demo.jajanan.online',
        kind: 'demo',
        description: {
          id: 'Source code self-hosted marketplace & portal reseller multi-tenant (1 domain demo khusus kode mandiri)',
          en: 'Self-hosted multi-tenant marketplace & reseller portal code (single dedicated demo domain)',
        },
      },
    ],
    architectureNotes: {
      id: 'Sudah aktif di codeplace.vz.gay. Setiap paket kode atau template aplikasi memiliki lingkungan pratinjau langsung di bawah *.code.vz.gay atau domain demo khusus seperti demo.jajanan.online.',
      en: 'Live at codeplace.vz.gay. Every template or self-hosted code package includes a live preview environment under *.code.vz.gay or dedicated demo hostnames such as demo.jajanan.online.',
    },
  },
  {
    id: 'cloud',
    primaryDomain: 'cloud.vz.gay',
    category: 'developer_cloud',
    status: 'coming_soon',
    iconName: 'cloud',
    name: {
      id: 'VZ Cloud',
      en: 'VZ Cloud',
    },
    shortType: {
      id: 'Layanan Infrastruktur Cloud (Segera Hadir)',
      en: 'Cloud Infrastructure (Coming Soon)',
    },
    description: {
      id: '[SEGERA HADIR] Payung layanan komputasi, hosting aplikasi, konsol manajemen proyek (cloud.vz.gay/console), dan rencana Managed NurDB Cloud.',
      en: '[COMING SOON] Managed cloud umbrella for compute, app hosting, centralized project console (cloud.vz.gay/console), and future Managed NurDB Cloud.',
    },
    clientDomainPatterns: ['cloud.vz.gay/nurdb', 'cloud.vz.gay/console/nurdb'],
    sponsor: 'jajanserver.com',
    architectureNotes: {
      id: 'Berstatus Segera Hadir (Coming Soon) melalui kolaborasi infrastruktur bersama sponsor jajanserver.com.',
      en: 'Status: Coming Soon in infrastructure partnership with sponsor jajanserver.com.',
    },
  },
  {
    id: 'platform',
    primaryDomain: 'platform.vz.gay',
    category: 'developer_cloud',
    status: 'development',
    iconName: 'webhook',
    name: {
      id: 'VZ Platform API',
      en: 'VZ Platform API',
    },
    shortType: {
      id: 'Gerbang REST API & Webhook',
      en: 'REST API & Webhook Gateway',
    },
    description: {
      id: 'Gerbang endpoint REST API, manajemen kunci akses (API Key), dan webhook terpadu untuk mengintegrasikan seluruh layanan vz.gay—didampingi dokumentasi pengembang di dev.vz.gay serta komunitas developer di community.dev.vz.gay.',
      en: 'Unified REST API gateway, API key management, and webhook endpoints connecting the vz.gay ecosystem—documented in full at dev.vz.gay with community support at community.dev.vz.gay.',
    },
    clientDomainPatterns: [
      'platform.vz.gay',
      'platform.vz.gay/v1/ai/responses',
      'dev.vz.gay',
      'community.dev.vz.gay',
    ],
    architectureNotes: {
      id: 'Menyediakan endpoint REST API standar dengan pertukaran payload JSON dan skema OpenAPI. Seluruh panduan integrasi, referensi endpoint, dan contoh SDK dipusatkan di dev.vz.gay, sementara forum tanya-jawab pengembang tersedia di community.dev.vz.gay.',
      en: 'Provides standard REST API endpoints with JSON payload exchange and OpenAPI schemas. Complete integration guides, endpoint references, and SDK examples live at dev.vz.gay, paired with developer discussions at community.dev.vz.gay.',
    },
    highlights: [
      {
        label: { id: 'Dokumentasi API Resmi', en: 'Official API Documentation' },
        value: {
          id: 'dev.vz.gay — Referensi OpenAPI/JSON, panduan autentikasi, dan contoh integrasi endpoint platform.vz.gay',
          en: 'dev.vz.gay — OpenAPI/JSON reference, authentication guides, and platform.vz.gay endpoint walkthroughs',
        },
      },
      {
        label: { id: 'Komunitas Pengembang', en: 'Developer Community' },
        value: {
          id: 'community.dev.vz.gay — Ruang diskusi teknis, showcase integrasi, dan tanya-jawab API',
          en: 'community.dev.vz.gay — Technical Q&A, integration showcases, and API troubleshooting',
        },
      },
    ],
  },
  {
    id: 'dev',
    primaryDomain: 'dev.vz.gay',
    altDomains: ['community.dev.vz.gay'],
    category: 'developer_cloud',
    secondaryCategories: ['system_community'],
    status: 'development',
    iconName: 'terminal',
    name: {
      id: 'VZ Developers',
      en: 'VZ Developers',
    },
    shortType: {
      id: 'Dokumentasi API platform.vz.gay & Komunitas Developer',
      en: 'platform.vz.gay API Docs & Developer Community',
    },
    description: {
      id: 'Portal dokumentasi resmi pengembang di dev.vz.gay yang menjelaskan seluruh arsitektur, autentikasi, webhook, dan referensi REST API dari platform.vz.gay, terhubung langsung dengan ruang komunitas pengembang di community.dev.vz.gay.',
      en: 'Official developer documentation hub at dev.vz.gay detailing endpoints, authentication flows, webhooks, and OpenAPI references for platform.vz.gay, connected directly with the developer community at community.dev.vz.gay.',
    },
    clientDomainPatterns: [
      'dev.vz.gay',
      'platform.vz.gay',
      'community.dev.vz.gay',
    ],
    architectureNotes: {
      id: 'Memisahkan dokumentasi teknis (dev.vz.gay) dari runtime API produksi (platform.vz.gay) dan forum komunitas pengembang (community.dev.vz.gay) agar referensi OpenAPI, changelog, panduan SDK, serta diskusi developer mudah ditelusuri.',
      en: 'Cleanly separates technical documentation (dev.vz.gay) from the production API gateway (platform.vz.gay) and the developer community space (community.dev.vz.gay) for fast discovery of OpenAPI specs, changelogs, SDK guides, and peer discussions.',
    },
    highlights: [
      {
        label: { id: 'Penjelasan & Referensi API (platform.vz.gay)', en: 'API Reference & Guides (platform.vz.gay)' },
        value: {
          id: 'Dokumentasi lengkap endpoint REST JSON, skema OpenAPI, batas kuota, webhook, serta contoh request/response platform.vz.gay',
          en: 'Comprehensive REST JSON endpoint reference, OpenAPI specs, rate limits, webhooks, and request/response examples for platform.vz.gay',
        },
      },
      {
        label: { id: 'Autentikasi & Panduan Integrasi', en: 'Authentication & Integration Guides' },
        value: {
          id: 'Panduan pengelolaan API Key (X-API-Key), Auth0 SSO (accounts.vz.gay), serta contoh integrasi lintas layanan vz.gay',
          en: 'Guides for API Key (X-API-Key) management, Auth0 SSO (accounts.vz.gay), and cross-service vz.gay integrations',
        },
      },
      {
        label: { id: 'Komunitas Developer (community.dev.vz.gay)', en: 'Developer Community (community.dev.vz.gay)' },
        value: {
          id: 'Kanal diskusi pengembang, berbagi plugin/template, laporan bug SDK, dan dukungan sesama developer ekosistem',
          en: 'Dedicated developer discussions, plugin/template showcases, SDK issue tracking, and peer engineering support',
        },
      },
    ],
  },
  {
    id: 'tools',
    primaryDomain: 'tools.vz.gay',
    category: 'developer_cloud',
    status: 'development',
    iconName: 'wrench',
    name: {
      id: 'VZ Dev Tools',
      en: 'VZ Dev Tools',
    },
    shortType: {
      id: 'Utilitas Publik Developer & Konverter Format',
      en: 'Public Developer Utilities & Format Converters',
    },
    description: {
      id: 'Kumpulan alat bantu publik serbaguna untuk developer (formatter JSON/YAML/SQL, encoder/decoder, validator, inspektor payload, serta konverter dokumen & tabel CSV/JSON/XLSX cepat).',
      en: 'Collection of fast public developer utilities including JSON/YAML/SQL formatters, encoders, validators, payload inspectors, and quick CSV/JSON/XLSX format converters.',
    },
    architectureNotes: {
      id: 'Dirancang berjalan ringan langsung di browser agar instan dipakai tanpa login wajib.',
      en: 'Designed to run lightweight directly in the browser for instant access without friction.',
    },
  },
  {
    id: 'ai',
    primaryDomain: 'ai.vz.gay',
    category: 'developer_cloud',
    secondaryCategories: ['productivity'],
    status: 'live',
    iconName: 'sparkles',
    name: {
      id: 'VZ AI',
      en: 'VZ AI',
    },
    shortType: {
      id: 'Gerbang Resmi VZ AI & Pratinjau Interaktif chat.ai.vz.gay',
      en: 'Official VZ AI Gateway & Interactive chat.ai.vz.gay Preview',
    },
    description: {
      id: 'Halaman pengantar resmi VZ AI yang sudah aktif di ai.vz.gay dengan kotak pratinjau (sandbox) interaktif lokal di browser, sementara portal percakapan penuh sedang dikembangkan secara terpisah di chat.ai.vz.gay dengan dukungan Auth0 SSO (accounts.vz.gay), asisten dokumen & tabel VZ Desk (DOC/DOCX, CSV, XLS/XLSX), serta gerbang API platform.vz.gay.',
      en: 'Official VZ AI gateway live at ai.vz.gay featuring a 100% in-browser interactive preview sandbox, while the full conversational workspace is being built on chat.ai.vz.gay with Auth0 SSO (accounts.vz.gay), VZ Desk document and spreadsheet assistance (DOC/DOCX, CSV, XLS/XLSX), and the platform.vz.gay API gateway.',
    },
    clientDomainPatterns: [
      'ai.vz.gay',
      'chat.ai.vz.gay',
      'platform.vz.gay/v1/ai/responses',
    ],
    architectureNotes: {
      id: 'Sudah aktif (HTTP 200) di ai.vz.gay sebagai landing page statis murni di Cloudflare Pages (.pages.dev) dengan konsumsi 0 kuota Workers dan dilengkapi mesin pratinjau lokal di browser serta pendaftaran akses awal. Mengikuti pemisahan domain modern: ai.vz.gay berperan sebagai gerbang pengantar aktif, sedangkan antarmuka obrolan penuh ditempatkan di subdomain terdedikasi chat.ai.vz.gay (Dalam Pengembangan) dan REST API di platform.vz.gay/v1/ai/responses.',
      en: 'Live (HTTP 200) at ai.vz.gay as a pure static landing gateway on Cloudflare Pages (.pages.dev) with zero Workers quota usage, complete with a local in-browser preview engine and early-access registration. Follows a clean domain split: ai.vz.gay serves as the live front door, while the full conversational workspace lives on chat.ai.vz.gay (In Development) and the REST API on platform.vz.gay/v1/ai/responses.',
    },
    highlights: [
      {
        label: {
          id: 'Gerbang Statis & Sandbox Lokal (Aktif di ai.vz.gay)',
          en: 'Static Gateway & In-Browser Sandbox (Live at ai.vz.gay)',
        },
        value: {
          id: 'Halaman pengantar statis di Cloudflare Pages (0 kuota Workers) + pratinjau prompt interaktif 100% di browser & daftar akses awal',
          en: 'Pure static Cloudflare Pages gateway (0 Workers quota) + 100% local in-browser interactive prompt sandbox & early-access waitlist',
        },
      },
      {
        label: {
          id: 'Portal Chat Terdedikasi (chat.ai.vz.gay — Dalam Pengembangan)',
          en: 'Dedicated Chat Portal (chat.ai.vz.gay — In Development)',
        },
        value: {
          id: 'Ruang percakapan penuh dengan riwayat utas, unggah dokumen & Auth0 SSO (accounts.vz.gay), terpisah bersih dari landing page ai.vz.gay',
          en: 'Full conversational workspace with thread history, document uploads & Auth0 SSO (accounts.vz.gay), cleanly separated from ai.vz.gay',
        },
      },
      {
        label: {
          id: 'Integrasi VZ Desk & Gerbang API Developer',
          en: 'VZ Desk Integration & Developer API Gateway',
        },
        value: {
          id: 'Asisten penulisan & analisis data VZ Desk (DOC/DOCX, CSV, XLS/XLSX) · Endpoint REST JSON direncanakan di platform.vz.gay/v1/ai/responses',
          en: 'VZ Desk document & tabular data assistant (DOC/DOCX, CSV, XLS/XLSX) · Planned REST JSON endpoint at platform.vz.gay/v1/ai/responses',
        },
      },
    ],
  },
  {
    id: 'play',
    primaryDomain: 'play.vz.gay',
    category: 'media_content',
    status: 'live',
    iconName: 'gamepad-2',
    name: {
      id: 'VZ Play',
      en: 'VZ Play',
    },
    shortType: {
      id: 'Pusat Game & Aplikasi Web',
      en: 'Games & Web Apps Hub',
    },
    description: {
      id: 'Direktori game ringan dan aplikasi utilitas web interaktif yang sudah aktif di play.vz.gay bersama app.vz.gay dan games.vz.gay.',
      en: 'Live hub for browser games and interactive web utilities at play.vz.gay alongside app.vz.gay and games.vz.gay.',
    },
    clientDomainPatterns: ['*.game.vz.gay', '*.app.vz.gay'],
    liveChildren: [
      {
        name: 'MyVault',
        domain: 'myvault.app.vz.gay',
        kind: 'app',
        description: {
          id: 'Aplikasi penyimpanan catatan & mesin enkripsi berkas .enc (CipherVaultPro)',
          en: 'Personal vault and .enc file encryption engine (CipherVaultPro)',
        },
      },
      {
        name: 'PDF to Blade',
        domain: 'pdftoblade.app.vz.gay',
        kind: 'app',
        description: {
          id: 'Konversi dokumen PDF ke sintaks template HTML/Blade secara cepat',
          en: 'Fast PDF document to HTML/Blade template converter',
        },
      },
      {
        name: 'DirectQR',
        domain: 'directqr.app.vz.gay',
        kind: 'app',
        description: {
          id: 'Generator kode QR instan (ekspor PNG/SVG) tanpa perantara pelacakan',
          en: 'Instant direct QR code generator (PNG/SVG export) without tracking hops',
        },
      },
      {
        name: 'InkFrame Flipbook',
        domain: 'inkframeflipbook.game.vz.gay',
        altDomain: 'flipbook.semangatliterasi.orgz.top',
        kind: 'game',
        description: {
          id: 'Flipbook 3D WebGL interaktif, komik edukasi APE, kuis, & papan peringkat pembaca',
          en: 'Interactive 3D WebGL flipbook, educational APE comics, quizzes & reader leaderboard',
        },
      },
      {
        name: 'Reaksi Cepat',
        domain: 'reaksi-cepat.game.vz.gay',
        kind: 'game',
        description: {
          id: 'Mini-game uji ketangkasan & kecepatan refleks langsung di browser',
          en: 'Fast-paced browser reflex and reaction-speed challenge mini-game',
        },
      },
    ],
    architectureNotes: {
      id: 'Sudah aktif di play.vz.gay. Memisahkan namespace *.game.vz.gay untuk game dan *.app.vz.gay untuk aplikasi utilitas web non-game.',
      en: 'Live at play.vz.gay. Separates *.game.vz.gay for games and *.app.vz.gay for non-game web utilities.',
    },
  },
  {
    id: 'games',
    primaryDomain: 'games.vz.gay',
    altDomains: ['game.vz.gay'],
    category: 'media_content',
    secondaryCategories: ['developer_cloud'],
    status: 'live',
    iconName: 'gamepad-2',
    name: {
      id: 'VZ Games',
      en: 'VZ Games',
    },
    shortType: {
      id: 'Portal 96+ Mini-Games Lintas Usia, Multiplayer & Creator Studio',
      en: '96+ Cross-Age Mini-Games Portal, Multiplayer & Creator Studio',
    },
    description: {
      id: 'Portal 96+ mini-games web lintas usia (remaja, dewasa, hingga lansia) dengan dukungan 5 bahasa dan mode Multiplayer Online yang sudah aktif di games.vz.gay (game.vz.gay), dilengkapi Creator Studio untuk merancang dan memublikasikan game ke subdomain *.game.vz.gay.',
      en: 'Live portal featuring 96+ cross-age browser mini-games (teens, adults, and seniors) across 5 languages with Online Multiplayer at games.vz.gay (game.vz.gay), paired with an interactive Creator Studio for publishing games to *.game.vz.gay.',
    },
    clientDomainPatterns: ['*.game.vz.gay', 'reaksi-cepat.game.vz.gay', 'inkframeflipbook.game.vz.gay'],
    liveChildren: [
      {
        name: 'Reaksi Cepat',
        domain: 'reaksi-cepat.game.vz.gay',
        kind: 'game',
        description: {
          id: 'Game ketangkasan refleks aktif di jaringan *.game.vz.gay',
          en: 'Live reflex & reaction speed mini-game on *.game.vz.gay',
        },
      },
      {
        name: 'InkFrame Flipbook 3D',
        domain: 'inkframeflipbook.game.vz.gay',
        altDomain: 'flipbook.semangatliterasi.orgz.top',
        kind: 'game',
        description: {
          id: 'Flipbook 3D interaktif dengan gamifikasi XP, kuis APE & papan peringkat',
          en: '3D interactive flipbook with XP gamification, APE quizzes & leaderboards',
        },
      },
    ],
    architectureNotes: {
      id: 'Sudah aktif di games.vz.gay dan alias game.vz.gay dengan pemilihan target audiens granular di Creator Studio, dukungan multiplayer real-time, serta peluncur game ringan langsung di browser.',
      en: 'Live at games.vz.gay and alias game.vz.gay with granular audience targeting in Creator Studio, real-time multiplayer, and an instant browser game launcher.',
    },
  },
  {
    id: 'wonderplace',
    primaryDomain: 'wonderplace.vz.gay',
    category: 'media_content',
    status: 'live',
    iconName: 'heart-handshake',
    name: {
      id: 'WonderPlace',
      en: 'WonderPlace',
    },
    shortType: {
      id: 'Jejaring Sosial Ruang Aman & Inklusif',
      en: 'Inclusive Safe-Space Social Network',
    },
    description: {
      id: 'Platform jejaring sosial komunitas yang sudah aktif di wonderplace.vz.gay sebagai ruang aman inklusif untuk berbagi kiriman, foto, dan interaksi berlandaskan humanisme universal sesuai ToS TLD .gay.',
      en: 'Live community social networking platform at wonderplace.vz.gay built as an inclusive safe space for sharing posts, photos, and connections rooted in universal humanism and .gay TLD Terms of Service.',
    },
    architectureNotes: {
      id: 'Sudah aktif (HTTP 200) di wonderplace.vz.gay dengan moderasi komunitas aktif untuk menjaga ruang interaksi yang aman, setara, dan bebas ujaran kebencian sesuai kebijakan TLD .gay.',
      en: 'Live (HTTP 200) at wonderplace.vz.gay and operated with active community moderation to uphold an inclusive, harassment-free environment aligned with .gay TLD policy.',
    },
  },
  {
    id: 'film',
    primaryDomain: 'film.vz.gay',
    category: 'media_content',
    status: 'development',
    iconName: 'film',
    name: {
      id: 'VZ Film',
      en: 'VZ Film',
    },
    shortType: {
      id: 'Basis Data & Ensiklopedia Sinema',
      en: 'Cinema & Film Reference Database',
    },
    description: {
      id: 'Direktori referensi film, serial, profil pemeran, kru produksi, sinopsis, serta ulasan dan penilaian kurasi komunitas.',
      en: 'Comprehensive reference database for movies, series, cast and crew credits, synopses, and community reviews.',
    },
  },
  {
    id: 'music',
    primaryDomain: 'music.vz.gay',
    category: 'media_content',
    status: 'development',
    iconName: 'music',
    name: {
      id: 'VZ Music Library',
      en: 'VZ Music Library',
    },
    shortType: {
      id: 'Pustaka Lirik, Kredit & Makna Lagu',
      en: 'Lyrics, Credits & Song Meanings Library',
    },
    description: {
      id: 'Pustaka referensi musik untuk menelusuri teks lirik, kredit pencipta lagu, metadata rilisan, dan anotasi makna lagu—bukan layanan pemutar audio streaming.',
      en: 'Curated music reference library for exploring song lyrics, composer credits, release metadata, and lyrical interpretations—not an audio streaming player.',
    },
    architectureNotes: {
      id: 'Berfokus murni pada pengarsipan teks lirik, struktur kredit karya, dan bedah makna lagu tanpa distribusi berkas audio streaming.',
      en: 'Focused strictly on lyrical text archives, songwriting credits, and meaning annotations without audio streaming playback.',
    },
  },
  {
    id: 'photo',
    primaryDomain: 'photo.vz.gay',
    category: 'media_content',
    status: 'development',
    iconName: 'image',
    name: {
      id: 'VZ Photo',
      en: 'VZ Photo',
    },
    shortType: {
      id: 'Papan Inspirasi Visual & Hosting Gambar Publik',
      en: 'Visual Moodboards & Public Image Hosting',
    },
    description: {
      id: 'Platform ganda 2-in-1 untuk menyusun papan kurasi inspirasi visual sekaligus layanan hosting tautan gambar publik yang cepat dan ringan (mendukung WebP, AVIF, PNG, JPG).',
      en: '2-in-1 visual discovery moodboard and fast public image hosting service supporting optimized WebP, AVIF, PNG, and JPG delivery.',
    },
    architectureNotes: {
      id: 'Aset visual publik dioptimalkan dengan kompresi WebP/AVIF untuk pemuatan gambar berkecepatan tinggi dan penyematan lintas dokumen.',
      en: 'Public visual uploads are optimized with WebP/AVIF compression for high-speed delivery and direct document embedding.',
    },
  },
  {
    id: 'comic',
    primaryDomain: 'comic.vz.gay',
    category: 'media_content',
    status: 'development',
    iconName: 'layers',
    name: {
      id: 'VZ Comic',
      en: 'VZ Comic',
    },
    shortType: {
      id: 'Pustaka Komik Digital (WebP/AVIF, CBZ, PDF)',
      en: 'Digital Comics Hub (WebP/AVIF, CBZ, PDF)',
    },
    description: {
      id: 'Ruang baca dan katalog komik digital independen maupun seri grafis lintas genre dengan pembaca web ringan serta dukungan arsip komik (.cbz, .pdf).',
      en: 'Reading platform and catalog for independent digital comics and graphic series with a lightweight web reader and comic archive (.cbz, .pdf) support.',
    },
  },
  {
    id: 'manga',
    primaryDomain: 'manga.vz.gay',
    category: 'media_content',
    status: 'development',
    iconName: 'book-marked',
    name: {
      id: 'VZ Manga',
      en: 'VZ Manga',
    },
    shortType: {
      id: 'Pustaka Manga Digital',
      en: 'Digital Manga Library',
    },
    description: {
      id: 'Direktori dan pembaca manga digital dengan mode gulir vertikal maupun navigasi halaman kanan-ke-kiri yang responsif di perangkat mobile dan desktop.',
      en: 'Digital manga catalog and reader supporting smooth vertical scroll and right-to-left page navigation across mobile and desktop.',
    },
  },
  {
    id: 'culture',
    primaryDomain: 'culture.vz.gay',
    category: 'education',
    status: 'development',
    iconName: 'compass',
    name: {
      id: 'VZ Culture',
      en: 'VZ Culture',
    },
    shortType: {
      id: 'Portal Edukasi Budaya Global',
      en: 'International Culture Education',
    },
    description: {
      id: 'Portal edukasi terbuka seputar sejarah, tradisi, seni, bahasa, dan warisan budaya dari berbagai penjuru dunia.',
      en: 'Open educational portal exploring history, traditions, arts, languages, and cultural heritage from around the world.',
    },
  },
  {
    id: 'books',
    primaryDomain: 'books.vz.gay',
    category: 'education',
    status: 'development',
    iconName: 'book-open',
    name: {
      id: 'VZ Books',
      en: 'VZ Books',
    },
    shortType: {
      id: 'Katalog & Buku Digital (EPUB, PDF)',
      en: 'Digital Books Catalog (EPUB, PDF)',
    },
    description: {
      id: 'Platform katalog, resensi, dan ruang baca buku digital terstruktur (mendukung format standar EPUB dan PDF) untuk literasi umum maupun akademik.',
      en: 'Structured catalog, reviews, and digital reading hub (supporting standard EPUB and PDF formats) for general and academic literature.',
    },
  },
  {
    id: 'library',
    primaryDomain: 'library.vz.gay',
    category: 'education',
    status: 'development',
    iconName: 'library',
    name: {
      id: 'VZ Library',
      en: 'VZ Library',
    },
    shortType: {
      id: 'Perpustakaan Digital Lintas Format',
      en: 'Multi-Format Digital Library',
    },
    description: {
      id: 'Perpustakaan digital serba guna yang tidak hanya menghimpun buku (EPUB/PDF), melainkan juga arsip riset, dataset (CSV/XLSX), naskah dokumen (DOCX/MD), materi ajar, dan koleksi multimedia.',
      en: 'Comprehensive digital library housing not only books (EPUB/PDF), but also research archives, datasets (CSV/XLSX), manuscripts (DOCX/MD), courseware, and multimedia collections.',
    },
  },
  {
    id: 'journal',
    primaryDomain: 'journal.vz.gay',
    category: 'education',
    status: 'development',
    iconName: 'file-text',
    name: {
      id: 'VZ Journal',
      en: 'VZ Journal',
    },
    shortType: {
      id: 'Sistem Penerbitan Jurnal Ilmiah Terbuka (PDF, DOCX, BibTeX)',
      en: 'Academic Peer-Reviewed Journal Publishing (PDF, DOCX, BibTeX)',
    },
    description: {
      id: 'Sistem manajemen dan penerbitan jurnal ilmiah akses terbuka untuk pengiriman naskah (DOC/DOCX, LaTeX, PDF), proses telaah sejawat (peer-review), pengindeksan metadata DOI/BibTeX, dan publikasi riset.',
      en: 'Open-access academic journal management and publishing platform for manuscript submissions (DOC/DOCX, LaTeX, PDF), peer-review workflows, DOI/BibTeX metadata indexing, and research publication.',
    },
  },
  {
    id: 'science-knowledge',
    primaryDomain: 'science.vz.gay',
    altDomains: ['knowledge.vz.gay'],
    category: 'education',
    secondaryCategories: ['media_content'],
    status: 'coming_soon',
    iconName: 'atom',
    name: {
      id: 'VZ Science & Knowledge',
      en: 'VZ Science & Knowledge',
    },
    shortType: {
      id: 'Pusat Pengetahuan, Jurnal, Kelas Kepenulisan, Buku, Komik & Manga (Bagian VZ Edu)',
      en: 'Knowledge Hub: Journals, Writing Classes, Books, Comics & Manga (Part of VZ Edu)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Pusat pengetahuan dan literasi lintas format di science.vz.gay (alias/parked domain knowledge.vz.gay) yang menghimpun portal jurnal ilmiah, kelas kepenulisan, buku digital, komik, manga, hingga ensiklopedia terbuka sebagai bagian terintegrasi dari payung VZ Edu.',
      en: '[COMING SOON — NOT YET AVAILABLE] Multi-format knowledge and literacy hub at science.vz.gay (alias/parked domain knowledge.vz.gay) uniting academic journals, writing classes, digital books, comics, manga, and open knowledge catalogs as an integrated pillar of the VZ Edu umbrella.',
    },
    clientDomainPatterns: ['science.vz.gay', 'knowledge.vz.gay'],
    redirectRules: [{ from: 'knowledge.vz.gay', to: 'science.vz.gay', code: 301 }],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia secara publik). Berfungsi sebagai pusat kurasi sains dan pengetahuan di bawah payung VZ Edu (edu.vz.gay) dengan domain parkir/alias knowledge.vz.gay (301 ke science.vz.gay), terhubung erat dengan VZ Journal (journal.vz.gay), VZ Books (books.vz.gay), VZ Library (library.vz.gay), dan Mari Menulis.',
      en: 'STATUS: COMING SOON (not yet publicly launched). Serves as the science and multi-format knowledge hub inside the VZ Edu umbrella (edu.vz.gay) with parked alias knowledge.vz.gay (301 to science.vz.gay), closely connected to VZ Journal (journal.vz.gay), VZ Books (books.vz.gay), VZ Library (library.vz.gay), and Mari Menulis.',
    },
    highlights: [
      {
        label: { id: 'Status & Domain Alias', en: 'Status & Alias Domain' },
        value: {
          id: 'Segera Hadir (Coming Soon) · Domain utama science.vz.gay dengan alias/parked domain knowledge.vz.gay (301)',
          en: 'Coming Soon · Primary domain science.vz.gay with parked alias knowledge.vz.gay (301)',
        },
      },
      {
        label: { id: 'Cakupan Pusat Pengetahuan', en: 'Knowledge Hub Scope' },
        value: {
          id: 'Portal Jurnal Ilmiah · Kelas Kepenulisan · Buku Digital · Komik & Manga · Bacaan & Referensi Terbuka',
          en: 'Peer-Reviewed Journal Portal · Writing Classes · Digital Books · Comics & Manga · Open Reference Collections',
        },
      },
      {
        label: { id: 'Integrasi VZ Edu & Literasi', en: 'VZ Edu & Literacy Integration' },
        value: {
          id: 'Bagian dari payung VZ Edu (/edu) · Terhubung dengan journal.vz.gay, books.vz.gay, library.vz.gay & marimenulis.web.id',
          en: 'Part of the VZ Edu umbrella (/edu) · Connected with journal.vz.gay, books.vz.gay, library.vz.gay & marimenulis.web.id',
        },
      },
    ],
  },
  {
    id: 'kids',
    primaryDomain: 'kids.vz.gay',
    category: 'education',
    secondaryCategories: ['media_content'],
    status: 'coming_soon',
    iconName: 'baby',
    name: {
      id: 'VZ Kids',
      en: 'VZ Kids',
    },
    shortType: {
      id: 'Ruang Digital Aman & Edukatif untuk Anak-Anak (Segera Hadir)',
      en: 'Safe & Educational Digital Space for Kids (Coming Soon)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Ruang digital aman, ramah keluarga, dan bebas gangguan khusus anak-anak di kids.vz.gay yang menghadirkan bacaan cerita, permainan edukatif, eksplorasi kreativitas, serta kurasi konten ramah usia dengan standar moderasi dan privasi ketat.',
      en: '[COMING SOON — NOT YET AVAILABLE] Safe, family-friendly digital space built specifically for children at kids.vz.gay, offering curated storybooks, educational mini-activities, creative play, and age-appropriate discovery protected by strict moderation and child privacy safeguards.',
    },
    clientDomainPatterns: ['kids.vz.gay'],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia secara publik). Dirancang dengan prinsip safety-by-default: tanpa pelacakan iklan invasif, kurasi konten ramah usia, pengawasan orang tua, serta koneksi konten belajar ke payung VZ Edu.',
      en: 'STATUS: COMING SOON (not yet publicly launched). Planned around safety-by-default principles: zero invasive ad tracking, age-curated editorial review, parental guidance controls, and educational content links into the VZ Edu umbrella.',
    },
    highlights: [
      {
        label: { id: 'Status Ketersediaan', en: 'Availability Status' },
        value: {
          id: 'Segera Hadir (Coming Soon) — Ruang aman ramah keluarga di kids.vz.gay',
          en: 'Coming Soon — Family-safe children workspace at kids.vz.gay',
        },
      },
      {
        label: { id: 'Pengalaman Ramah Anak', en: 'Kid-Safe Experience' },
        value: {
          id: 'Cerita & literasi anak · Aktivitas kreatif & sains dasar · Gim edukatif terkurasi · Tanpa konten dewasa/iklan invasif',
          en: 'Children stories & literacy · Creative & early-science activities · Curated educational play · Zero adult content or invasive ads',
        },
      },
      {
        label: { id: 'Keamanan & Privasi Keluarga', en: 'Safety & Family Privacy' },
        value: {
          id: 'Moderasi ketat & isolasi penuh dari kanal dewasa · Terhubung dengan payung pembelajaran VZ Edu',
          en: 'Strict moderation & full isolation from mature spaces · Connected with the VZ Edu learning umbrella',
        },
      },
    ],
  },
  {
    id: 'foods',
    primaryDomain: 'foods.vz.gay',
    category: 'media_content',
    secondaryCategories: ['web_business'],
    status: 'coming_soon',
    iconName: 'utensils',
    name: {
      id: 'VZ Foods',
      en: 'VZ Foods',
    },
    shortType: {
      id: 'Eksplorasi Kuliner Lokal & Interlokal (Segera Hadir)',
      en: 'Local & Inter-Local Culinary Discovery (Coming Soon)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Portal eksplorasi kuliner lokal dan interlokal di foods.vz.gay untuk menemukan hidangan khas daerah, jajanan tradisional, rekomendasi santapan lintas wilayah hingga internasional, resep, serta cerita gastronomi nusantara dan dunia.',
      en: '[COMING SOON — NOT YET AVAILABLE] Local and inter-local culinary exploration portal at foods.vz.gay showcasing regional specialties, traditional street food, cross-region and international dining guides, recipes, and gastronomy stories.',
    },
    clientDomainPatterns: ['foods.vz.gay'],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia secara publik). Dirancang sebagai direktori rasa dan panduan kuliner lokal hingga lintas wilayah/internasional yang dapat bersinergi dengan VZ Tour (tour.vz.gay) dan peta UMKM lokal.',
      en: 'STATUS: COMING SOON (not yet publicly launched). Planned as a culinary directory and food discovery guide spanning local specialties to inter-local and international dishes, complementing VZ Tour (tour.vz.gay) and local hospitality directories.',
    },
    highlights: [
      {
        label: { id: 'Status Ketersediaan', en: 'Availability Status' },
        value: {
          id: 'Segera Hadir (Coming Soon) — Eksplorasi kuliner lokal & interlokal di foods.vz.gay',
          en: 'Coming Soon — Local & inter-local culinary guide at foods.vz.gay',
        },
      },
      {
        label: { id: 'Fokus Konten Kuliner', en: 'Culinary Discovery Focus' },
        value: {
          id: 'Kuliner khas daerah & lokal · Jelajah rasa interlokal & internasional · Direktori hidangan, resep & cerita gastronomi',
          en: 'Regional & local specialties · Inter-local & international food trails · Dish directories, recipes & gastronomy stories',
        },
      },
    ],
  },
  {
    id: 'tour',
    primaryDomain: 'tour.vz.gay',
    category: 'media_content',
    secondaryCategories: ['web_business'],
    status: 'coming_soon',
    iconName: 'map',
    name: {
      id: 'VZ Tour',
      en: 'VZ Tour',
    },
    shortType: {
      id: 'Eksplorasi Tempat Wisata & Kepariwisatan Nasional–Internasional (Segera Hadir)',
      en: 'National & International Tourism Discovery (Coming Soon)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Portal eksplorasi tempat wisata dan wawasan kepariwisatan nasional hingga internasional di tour.vz.gay, mencakup panduan destinasi alam, budaya, kota, rencana perjalanan (itinerary), serta informasi pariwisata lintas negara.',
      en: '[COMING SOON — NOT YET AVAILABLE] National and international tourism portal at tour.vz.gay featuring destination guides across nature, heritage, and urban landmarks, travel itineraries, and hospitality insights worldwide.',
    },
    clientDomainPatterns: ['tour.vz.gay'],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia secara publik). Dirancang sebagai pusat referensi destinasi wisata nasional dan mancanegara yang terhubung dengan eksplorasi kuliner VZ Foods (foods.vz.gay) serta edukasi budaya VZ Culture (culture.vz.gay).',
      en: 'STATUS: COMING SOON (not yet publicly launched). Planned as a domestic and international tourism reference hub connected with VZ Foods (foods.vz.gay) culinary trails and VZ Culture (culture.vz.gay) heritage guides.',
    },
    highlights: [
      {
        label: { id: 'Status Ketersediaan', en: 'Availability Status' },
        value: {
          id: 'Segera Hadir (Coming Soon) — Panduan wisata nasional–internasional di tour.vz.gay',
          en: 'Coming Soon — National & international tourism guide at tour.vz.gay',
        },
      },
      {
        label: { id: 'Cakupan Kepariwisatan', en: 'Tourism & Travel Scope' },
        value: {
          id: 'Destinasi wisata nasional & internasional · Panduan rute & itinerary · Wisata alam, budaya, sejarah & tips perjalanan',
          en: 'National & international destinations · Travel itineraries & route tips · Nature, cultural heritage & hospitality insights',
        },
      },
    ],
  },
  {
    id: 'news',
    primaryDomain: 'news.vz.gay',
    altDomains: ['berita.vz.gay'],
    category: 'media_content',
    secondaryCategories: ['system_community'],
    status: 'coming_soon',
    iconName: 'newspaper',
    name: {
      id: 'VZ News',
      en: 'VZ News',
    },
    shortType: {
      id: 'Portal Berita, Redaksi, Majalah, Buletin, Flyer & Politik Nasional–Global (Segera Hadir)',
      en: 'Newsroom, Magazines, Bulletins, Flyers & National–Global Politics (Coming Soon)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Portal berita dan ruang redaksi terpadu di news.vz.gay (alias/parked domain berita.vz.gay) yang menghimpun liputan aktual, majalah digital, buletin berkala, flyer informasi, analisis politik nasional hingga global, serta terbitan editorial lintas topik.',
      en: '[COMING SOON — NOT YET AVAILABLE] Unified newsroom and editorial publishing portal at news.vz.gay (alias/parked domain berita.vz.gay) covering breaking news, digital magazines, periodic bulletins, informational flyers, national and global politics, and multi-topic journalism.',
    },
    clientDomainPatterns: ['news.vz.gay', 'berita.vz.gay'],
    redirectRules: [{ from: 'berita.vz.gay', to: 'news.vz.gay', code: 301 }],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia secara publik). Domain utama news.vz.gay dengan domain parkir/alias berita.vz.gay (pengalihan 301). Dirancang terintegrasi dengan alur tata letak publikasi VZ Press (press.vz.gay) untuk edisi majalah, buletin, dan flyer.',
      en: 'STATUS: COMING SOON (not yet publicly launched). Primary domain news.vz.gay with parked alias berita.vz.gay (301 redirect). Planned to pair with VZ Press (press.vz.gay) publishing layouts for digital magazines, bulletins, and flyers.',
    },
    highlights: [
      {
        label: { id: 'Status & Domain Alias', en: 'Status & Alias Domain' },
        value: {
          id: 'Segera Hadir (Coming Soon) · Domain utama news.vz.gay dengan alias/parked domain berita.vz.gay (301)',
          en: 'Coming Soon · Primary domain news.vz.gay with parked alias berita.vz.gay (301)',
        },
      },
      {
        label: { id: 'Format Redaksi & Terbitan', en: 'Editorial & Publishing Formats' },
        value: {
          id: 'Portal berita & meja redaksi · Majalah digital · Buletin berkala · Flyer publikasi · Analisis politik nasional–global',
          en: 'Newsroom & breaking coverage · Digital magazines · Periodic bulletins · Publication flyers · National & global politics',
        },
      },
    ],
  },
  {
    id: 'sports',
    primaryDomain: 'sports.vz.gay',
    altDomains: ['sport.vz.gay'],
    category: 'media_content',
    secondaryCategories: ['system_community'],
    status: 'coming_soon',
    iconName: 'trophy',
    name: {
      id: 'VZ Sports',
      en: 'VZ Sports',
    },
    shortType: {
      id: 'Portal Berita Olahraga Nasional & Dunia Lintas Cabor (Segera Hadir)',
      en: 'National & Global Multi-Sport News Portal (Coming Soon)',
    },
    description: {
      id: '[SEGERA HADIR — BELUM TERSEDIA] Portal berita olahraga nasional dan internasional di sports.vz.gay (alias/parked domain sport.vz.gay) yang meliput berbagai cabang olahraga (cabor)—sepak bola, bulu tangkis, basket, balap motor/mobil, atletik, tenis, hingga esports—berbeda dan terpisah dari VZ Fit (fit.vz.gay) yang berfokus pada kebugaran serta latihan individu.',
      en: '[COMING SOON — NOT YET AVAILABLE] National and international sports journalism portal at sports.vz.gay (alias/parked domain sport.vz.gay) covering diverse athletic disciplines—football, badminton, basketball, motorsport, athletics, tennis, and esports—distinct from VZ Fit (fit.vz.gay), which focuses on personal fitness and workout tracking.',
    },
    clientDomainPatterns: ['sports.vz.gay', 'sport.vz.gay'],
    redirectRules: [{ from: 'sport.vz.gay', to: 'sports.vz.gay', code: 301 }],
    architectureNotes: {
      id: 'STATUS: SEGERA HADIR (COMING SOON — belum tersedia secara publik). Domain utama sports.vz.gay dengan domain parkir/alias sport.vz.gay (pengalihan 301). Dirancang khusus sebagai media liputan pertandingan, klasemen, jadwal turnamen, dan berita berbagai cabang olahraga nasional–dunia (terhubung dengan redaksi news.vz.gay dan terpisah peran dari pelacak kebugaran pribadi fit.vz.gay).',
      en: 'STATUS: COMING SOON (not yet publicly launched). Primary domain sports.vz.gay with parked alias sport.vz.gay (301 redirect). Dedicated strictly to match coverage, standings, tournament schedules, and multi-sport journalism worldwide (aligned with news.vz.gay and distinct in purpose from personal workout tracker fit.vz.gay).',
    },
    highlights: [
      {
        label: { id: 'Status & Domain Alias', en: 'Status & Alias Domain' },
        value: {
          id: 'Segera Hadir (Coming Soon) · Domain utama sports.vz.gay dengan alias/parked domain sport.vz.gay (301)',
          en: 'Coming Soon · Primary domain sports.vz.gay with parked alias sport.vz.gay (301)',
        },
      },
      {
        label: { id: 'Liputan Nasional–Dunia Lintas Cabor', en: 'National–Global Multi-Sport Coverage' },
        value: {
          id: 'Sepak bola · Bulu tangkis · Basket · Motorsport · Atletik · Tenis · Esports & ajang multi-cabor internasional',
          en: 'Football · Badminton · Basketball · Motorsport · Athletics · Tennis · Esports & international multi-sport events',
        },
      },
      {
        label: { id: 'Pemisahan Peran dari VZ Fit', en: 'Distinct Scope vs. VZ Fit' },
        value: {
          id: 'VZ Sports (sports.vz.gay) = berita & liputan cabor · VZ Fit (fit.vz.gay, Live) = pelacak BMI, workout MET/GPX & kebugaran individu',
          en: 'VZ Sports (sports.vz.gay) = sports news & tournaments · VZ Fit (fit.vz.gay, Live) = personal BMI, MET/GPX workouts & fitness',
        },
      },
    ],
  },
  {
    id: 'green',
    primaryDomain: 'green.vz.gay',
    category: 'education',
    secondaryCategories: ['system_community'],
    status: 'live',
    iconName: 'leaf',
    name: {
      id: 'VZ Green',
      en: 'VZ Green',
    },
    shortType: {
      id: 'Edukasi Lingkungan, Jejak Karbon & Konservasi Flora-Fauna',
      en: 'Environmental Education, Carbon Index & Conservation Hub',
    },
    description: {
      id: 'Layanan edukasi lingkungan hidup, umpan berita & komunitas aksi hijau, pelacak indeks jejak karbon harian, pusat konservasi flora-fauna, serta kanal pelaporan perlindungan satwa berverifikasi Turnstile yang sudah aktif di green.vz.gay. Melalui VZ Green, vz.gay memperluas kebijakan anti-kekerasan bawaan TLD .gay agar melindungi bukan hanya manusia, melainkan seluruh makhluk hidup.',
      en: 'Live environmental education platform, green-action community feed, daily carbon footprint tracker, flora and fauna conservation hub, and Turnstile-protected wildlife & ecological abuse reporting center at green.vz.gay. Through VZ Green, vz.gay expands the foundational .gay TLD anti-harassment policy to protect not only humans, but all living beings.',
    },
    clientDomainPatterns: ['green.vz.gay'],
    architectureNotes: {
      id: 'Sudah aktif (HTTP 200) di green.vz.gay melalui jaringan Cloudflare dengan Auth0 SSO, kompresi gambar sisi-klien, pelacak emisi karbon harian, direktori konservasi flora & fauna, linimasa aksi hijau, serta formulir pelaporan isu ekologi & perlindungan hewan dengan Cloudflare Turnstile dan moderasi admin.',
      en: 'Live (HTTP 200) at green.vz.gay on Cloudflare with Auth0 SSO, client-side image compression, daily carbon footprint tracking, flora and fauna conservation directories, a green action feed, and a Cloudflare Turnstile-protected ecological & animal-welfare reporting pipeline with admin moderation.',
    },
    highlights: [
      {
        label: { id: 'Indeks Jejak Karbon Harian', en: 'Daily Carbon Footprint Index' },
        value: {
          id: 'Pelacakan emisi harian transportasi, energi & pola konsumsi lengkap dengan target pengurangan bertahap',
          en: 'Daily emissions tracking across transit, energy & habits with actionable reduction benchmarks',
        },
      },
      {
        label: { id: 'Konservasi Flora, Fauna & Satwa', en: 'Flora, Fauna & Animal Protection' },
        value: {
          id: 'Edukasi keanekaragaman hayati, pemetaan habitat, serta kampanye perlindungan & kesejahteraan hewan',
          en: 'Biodiversity literacy, habitat awareness, and wildlife conservation & animal welfare advocacy',
        },
      },
      {
        label: { id: 'Komunitas Pegiat & Aktivis Lingkungan', en: 'Environmental Activist Community' },
        value: {
          id: 'Ruang kolaborasi aksi hijau, proyek penghijauan, dan pelaporan isu kerusakan ekologi secara terbuka',
          en: 'Collaborative hub for green initiatives, reforestation drives, and transparent ecological advocacy',
        },
      },
      {
        label: { id: 'Perluasan Kebijakan Non-Kekerasan .gay', en: 'Expanded .gay All-Beings Protection' },
        value: {
          id: 'Melindungi seluruh makhluk hidup (manusia, hewan & ekosistem) dari kekerasan, pelecehan, dan kekejaman',
          en: 'Protecting all living beings (humans, animals & ecosystems) from violence, harassment, and cruelty',
        },
      },
    ],
  },
  {
    id: 'cdn',
    primaryDomain: 'cdn.vz.gay',
    category: 'system_community',
    status: 'development',
    iconName: 'server',
    name: {
      id: 'VZ CDN',
      en: 'VZ CDN',
    },
    shortType: {
      id: 'Layanan Sistem & Distribusi Aset',
      en: 'System Service & Content Delivery',
    },
    description: {
      id: 'Jaringan distribusi konten (CDN) internal & publik untuk mempercepat pengiriman aset statis di seluruh ekosistem vz.gay.',
      en: 'System-level content delivery network accelerating static assets across the vz.gay ecosystem and user deployments.',
    },
    clientDomainPatterns: [
      'cdn.vz.gay',
      '$RANDOM-GENERATED_$ZONE-OR-NODES_$USER-cdn.vz.gay',
    ],
    architectureNotes: {
      id: 'Mendukung endpoint zona/node khusus pengguna dengan format $RANDOM-GENERATED_$ZONE-OR-NODES_$USER-cdn.vz.gay.',
      en: 'Supports per-user zone/node distribution hostnames using the $RANDOM-GENERATED_$ZONE-OR-NODES_$USER-cdn.vz.gay pattern.',
    },
  },
  {
    id: 'uptime',
    primaryDomain: 'uptime.vz.gay',
    altDomains: ['status.vz.gay'],
    category: 'system_community',
    status: 'development',
    iconName: 'activity',
    name: {
      id: 'VZ Uptime',
      en: 'VZ Uptime',
    },
    shortType: {
      id: 'Pemantauan Kesehatan Sistem & Status Layanan',
      en: 'System Health Monitoring & Service Status',
    },
    description: {
      id: 'Dasbor pemantauan kesehatan sistem (system health monitoring), ketersediaan endpoint, latensi jaringan, dan riwayat insiden secara terpusat untuk seluruh layanan ekosistem vz.gay melalui uptime.vz.gay dengan domain alias/parked status.vz.gay.',
      en: 'Centralized system health monitoring dashboard tracking endpoint uptime, response latency, and incident history across all vz.gay ecosystem services at uptime.vz.gay, with status.vz.gay configured as its alias/parked domain.',
    },
    clientDomainPatterns: ['uptime.vz.gay', 'status.vz.gay'],
    redirectRules: [{ from: 'status.vz.gay', to: 'https://uptime.vz.gay', code: 301 }],
    architectureNotes: {
      id: 'Layanan sistem pemantauan kesehatan infrastruktur untuk seluruh subdomain *.vz.gay. Domain status.vz.gay ditetapkan sebagai alias / parked domain resmi yang mengarah ke uptime.vz.gay.',
      en: 'Core infrastructure health monitoring service covering *.vz.gay subdomains and endpoints. Domain status.vz.gay operates as the official alias / parked domain pointing to uptime.vz.gay.',
    },
    highlights: [
      {
        label: { id: 'Pemantauan Endpoint & Latensi', en: 'Endpoint & Latency Monitoring' },
        value: {
          id: 'Pemeriksaan ketersediaan berkala (HTTP/API), pelacakan waktu respons, dan metrik uptime lintas layanan vz.gay',
          en: 'Periodic HTTP/API availability checks, response latency tracking, and historical uptime metrics across vz.gay services',
        },
      },
      {
        label: { id: 'Log Insiden & Pemeliharaan', en: 'Incident & Maintenance Log' },
        value: {
          id: 'Transparansi jadwal pemeliharaan sistem, pemberitahuan gangguan, serta status pemulihan layanan secara terbuka',
          en: 'Transparent scheduled maintenance notices, outage updates, and service recovery timelines',
        },
      },
      {
        label: { id: 'Domain Alias / Parked (status.vz.gay)', en: 'Alias / Parked Domain (status.vz.gay)' },
        value: {
          id: 'status.vz.gay diparkir dan dialihkan (301) sebagai alias resmi menuju uptime.vz.gay',
          en: 'status.vz.gay is parked and redirected (301) as the official alias pointing to uptime.vz.gay',
        },
      },
    ],
  },
  {
    id: 'media',
    primaryDomain: 'media.vz.gay',
    category: 'system_community',
    status: 'development',
    iconName: 'image',
    name: {
      id: 'VZ Media',
      en: 'VZ Media',
    },
    shortType: {
      id: 'Layanan Sistem Media Terpusat',
      en: 'Centralized Media System',
    },
    description: {
      id: 'Layanan sistem penyimpanan, optimasi format (WebP/AVIF), dan penyajian aset media bersama bagi seluruh aplikasi vz.gay.',
      en: 'Core media hosting, format optimization (WebP/AVIF), and delivery service shared across vz.gay applications.',
    },
  },
  {
    id: 'profile',
    primaryDomain: 'profile.vz.gay/$USERNAME',
    launchUrl: 'https://profile.vz.gay',
    category: 'system_community',
    status: 'development',
    iconName: 'user-circle',
    name: {
      id: 'VZ Profile',
      en: 'VZ Profile',
    },
    shortType: {
      id: 'Profil Publik Kustom Pengguna',
      en: 'Customizable Public Profiles',
    },
    description: {
      id: 'Halaman profil publik terpusat (profile.vz.gay/$USERNAME) yang dapat diatur, dikustomisasi tampilannya, dan dihubungkan dengan layanan ekosistem.',
      en: 'Customizable public user profile page (profile.vz.gay/$USERNAME) with flexible layout settings and ecosystem links.',
    },
    clientDomainPatterns: ['profile.vz.gay/$USERNAME'],
  },
  {
    id: 'support',
    primaryDomain: 'support.vz.gay',
    category: 'system_community',
    status: 'live',
    iconName: 'headphones',
    name: {
      id: 'VZ Support',
      en: 'VZ Support',
    },
    shortType: {
      id: 'Pusat Tiket Dukungan (Worker + D1), Konsol Teknisi & Roadmap CS AI',
      en: 'Support Ticket Intake (Worker + D1), Tech Console & AI Support Roadmap',
    },
    description: {
      id: 'Pusat layanan bantuan dan tiket dukungan resmi ekosistem vz.gay yang sudah aktif di support.vz.gay. Rilis fondasi v1 berbasis Cloudflare Worker + D1 menyediakan intake tiket publik (POST /api/public/tickets) yang dilindungi Cloudflare Turnstile serta Konsol Teknisi (Technician Console) yang diamankan dengan Cloudflare Access JWT, disusul tahap pengembangan berikutnya untuk Customer Panel, Live Chat, dan AI Agents Chatbox.',
      en: 'Official support and ticket management center for the vz.gay ecosystem, now live at support.vz.gay. Its v1 Cloudflare Worker + D1 foundation provides Turnstile-protected public ticket intake (POST /api/public/tickets) and a Cloudflare Access JWT-protected Technician Console, with upcoming roadmap phases adding a Customer Lookup Panel, real-time Live Chat, and an AI Agents Chatbox.',
    },
    clientDomainPatterns: [
      'support.vz.gay',
      'support.vz.gay/api/public/tickets',
    ],
    architectureNotes: {
      id: 'Sudah aktif di produksi sebagai Cloudflare Worker dengan database D1 (SUPPORT_DB / vz_support_db), validasi CORS + Cloudflare Turnstile (0x4AAAAAAGWaOorjmzmCqhEP) untuk pelaporan publik dari vz.gay/legal/abuse, serta autentikasi Cloudflare Access JWT untuk rute staf (/, /api/tickets). Fitur notifikasi email, lampiran berkas, pelacakan status mandiri (Customer Panel), Live Chat, dan AI Agents Chatbox masuk dalam peta jalan (roadmap) tahap berikutnya.',
      en: 'Live in production as a Cloudflare Worker backed by D1 (SUPPORT_DB / vz_support_db), enforcing CORS + server-side Turnstile verification (0x4AAAAAAGWaOorjmzmCqhEP) for public submissions from vz.gay/legal/abuse and Cloudflare Access JWT validation for staff routes (/, /api/tickets). Email notifications, attachments, public customer ticket lookup, Live Chat, and the AI Agents Chatbox are scheduled for upcoming roadmap phases.',
    },
    highlights: [
      {
        label: {
          id: 'Modul Inti v1 Aktif (Worker + D1 + Turnstile + Access)',
          en: 'Live Core v1 Modules (Worker + D1 + Turnstile + Access)',
        },
        value: {
          id: 'Public Ticket Intake (POST /api/public/tickets) · Penyimpanan D1 (vz_support_db) · Technician Console dengan Cloudflare Access JWT',
          en: 'Public Ticket Intake (POST /api/public/tickets) · D1 Storage (vz_support_db) · Cloudflare Access JWT Technician Console',
        },
      },
      {
        label: {
          id: 'Roadmap Tahap Berikutnya (Pengembangan Lanjutan)',
          en: 'Upcoming Roadmap Phases (Planned Post-v1)',
        },
        value: {
          id: 'Customer Panel & Cek Status Tiket Publik · Live Chat Real-Time · AI Agents Chatbox · Notifikasi Email & SLA',
          en: 'Customer Ticket Lookup Panel · Real-Time Live Chat · AI Agents Chatbox · Automated Email & SLA Workflows',
        },
      },
    ],
  },
  {
    id: 'health',
    primaryDomain: 'health.vz.gay',
    category: 'system_community',
    secondaryCategories: ['education'],
    status: 'live',
    iconName: 'heart-pulse',
    name: {
      id: 'VZ Health',
      en: 'VZ Health',
    },
    shortType: {
      id: 'Portal RSS Kesehatan Resmi & Komunitas Pemulihan',
      en: 'Official Health RSS Portal & Recovery Community',
    },
    description: {
      id: 'Portal informasi kesehatan aktif di health.vz.gay yang mengagregasi berita RSS kesehatan resmi dari Kemenkes RI, WHO, NIH MedlinePlus, dan CDC, dipadukan dengan linimasa komunitas dukungan pemulihan publik serta check-in harian.',
      en: 'Live public health portal at health.vz.gay aggregating official health RSS feeds from Kemenkes RI, WHO, NIH MedlinePlus, and CDC, paired with an open recovery support community timeline and daily wellness check-ins.',
    },
    clientDomainPatterns: ['health.vz.gay'],
    architectureNotes: {
      id: 'Sudah aktif (Live · HTTP 200) di health.vz.gay. Menggabungkan agregasi feed RSS kesehatan resmi (Kemenkes RI, WHO, NIH MedlinePlus, CDC) dengan linimasa komunitas dukungan pemulihan publik serta fitur check-in harian.',
      en: 'Live in production (HTTP 200) at health.vz.gay. Combines official health RSS feed aggregation (Kemenkes RI, WHO, NIH MedlinePlus, CDC) with a chronological public recovery community timeline and daily check-in logs.',
    },
    highlights: [
      {
        label: { id: 'Status Produksi', en: 'Production Status' },
        value: {
          id: 'Aktif (Live · HTTPS 200) di health.vz.gay · Konten penuh siap digunakan',
          en: 'Live (HTTPS 200) at health.vz.gay · Full production content ready to use',
        },
      },
      {
        label: { id: 'Agregasi Feed RSS Kesehatan Resmi', en: 'Official Health RSS Aggregation' },
        value: {
          id: 'Umpan berita resmi terkurasi dari Kemenkes RI, WHO, NIH MedlinePlus & CDC',
          en: 'Curated official health feeds from Kemenkes RI, WHO, NIH MedlinePlus & CDC',
        },
      },
      {
        label: { id: 'Komunitas Pemulihan & Check-In Harian', en: 'Recovery Community & Daily Check-Ins' },
        value: {
          id: 'Linimasa komunitas dukungan pemulihan publik dilengkapi check-in harian untuk saling menyemangati',
          en: 'Public recovery support community timeline paired with daily check-ins for peer encouragement',
        },
      },
    ],
  },
  {
    id: 'fit',
    primaryDomain: 'fit.vz.gay',
    category: 'productivity',
    secondaryCategories: ['system_community'],
    status: 'live',
    iconName: 'activity',
    name: {
      id: 'VZ Fit',
      en: 'VZ Fit',
    },
    shortType: {
      id: 'Pelacak BMI/IMT, Workout Harian & Hub Olahraga',
      en: 'BMI/IMT Tracker, Daily Workouts & Sports Hub',
    },
    description: {
      id: 'Platform kebugaran dan olahraga aktif di fit.vz.gay untuk memantau BMI/IMT standar Kemenkes Asia-Pasifik & WHO, mencatat workout harian dengan kalkulator kalori MET & GPX, mengecek kesiapan udara luar ruang Open-Meteo, serta berbagi progres di linimasa komunitas olahraga.',
      en: 'Live sports and fitness hub at fit.vz.gay for tracking Kemenkes Asia-Pacific & WHO BMI/IMT metrics, logging daily workouts with MET & GPX calorie calculations, checking Open-Meteo outdoor air readiness, and sharing milestones on the sports community timeline.',
    },
    clientDomainPatterns: ['fit.vz.gay'],
    architectureNotes: {
      id: 'Sudah aktif (Live · HTTP 200) di fit.vz.gay. Menyediakan kalkulator & riwayat BMI/IMT (standar Kemenkes Asia-Pasifik & WHO), catatan workout harian (MET & GPX), indikator kesiapan udara luar ruang Open-Meteo, konektor aktivitas, dan linimasa komunitas olahraga.',
      en: 'Live in production (HTTP 200) at fit.vz.gay. Delivers Kemenkes Asia-Pacific & WHO BMI/IMT tracking, daily workout logging with MET & GPX calorie calculators, Open-Meteo outdoor air quality readiness, activity connectors, and a sports community timeline.',
    },
    highlights: [
      {
        label: { id: 'Status Produksi', en: 'Production Status' },
        value: {
          id: 'Aktif (Live · HTTPS 200) di fit.vz.gay · Konten penuh siap digunakan',
          en: 'Live (HTTPS 200) at fit.vz.gay · Full production content ready to use',
        },
      },
      {
        label: { id: 'Pelacak BMI/IMT & Workout MET/GPX', en: 'BMI/IMT & MET/GPX Workout Logs' },
        value: {
          id: 'Standar Kemenkes Asia-Pasifik & WHO · Catatan latihan harian, kalkulator kalori MET & dukungan jalur GPX',
          en: 'Kemenkes Asia-Pacific & WHO standards · Daily workout logs, MET calorie calculator & GPX route support',
        },
      },
      {
        label: { id: 'Kesiapan Udara Open-Meteo & Komunitas', en: 'Open-Meteo Air Readiness & Community' },
        value: {
          id: 'Pemantauan kualitas udara luar ruang Open-Meteo + linimasa komunitas olahraga interaktif',
          en: 'Open-Meteo outdoor air readiness checks + interactive sports community timeline',
        },
      },
    ],
  },
  {
    id: 'menfess',
    primaryDomain: 'menfess.vz.gay',
    category: 'media_content',
    secondaryCategories: ['system_community'],
    status: 'live',
    iconName: 'eye-off',
    name: {
      id: 'VZ Menfess',
      en: 'VZ Menfess',
    },
    shortType: {
      id: 'Pesan Anonim, Inbox Q&A @username & Studio Kartu 1080p',
      en: 'Anonymous Confessions, @username Q&A Inboxes & 1080p Card Studio',
    },
    description: {
      id: 'Platform layanan menfess anonim tanpa login, kotak tanya-jawab (Q&A) @username dengan 4 mode privasi & isolasi ketat pemilik inbox, tautan privat 1-per-1 (/q/, /m/, /c/, /k/), ruang obrolan tematik, serta Studio Kartu Visual 1080p siap bagikan yang sudah aktif di menfess.vz.gay.',
      en: 'Live anonymous confession platform at menfess.vz.gay featuring no-login menfess drops, @username Q&A inboxes with 4 privacy modes and strict owner isolation, 1-on-1 private links (/q/, /m/, /c/, /k/), thematic community chat rooms, and a 1080p Visual Card Studio.',
    },
    clientDomainPatterns: [
      'menfess.vz.gay',
      'menfess.vz.gay/@$USERNAME',
      'menfess.vz.gay/m/$BOARD_ID',
      'menfess.vz.gay/q/$LINK_ID',
    ],
    architectureNotes: {
      id: 'Sudah aktif (HTTP 200, Rilis Alpha) di atas Cloudflare Workers terpadu dengan binding D1/KV, pembatasan domain eksklusif menfess.vz.gay/*, penyaringan privasi inbox sisi-server & sisi-klien, pengiriman terjadwal, slow-mode, serta filter pemicu kata khusus (custom triggers) sesuai standar keselamatan TLD .gay.',
      en: 'Live (HTTP 200, Alpha Release) on unified Cloudflare Workers with D1/KV bindings, strict domain locking to menfess.vz.gay/*, server-side and client-side personal inbox privacy filtering, scheduled drops, slow-mode, and custom trigger moderation aligned with .gay TLD safety standards.',
    },
    highlights: [
      {
        label: {
          id: 'Linimasa Menfess, Papan Privat (/m/) & Tautan 1:1 (/q/, /c/, /k/)',
          en: 'Public Timeline, Private Boards (/m/) & 1:1 Links (/q/, /c/, /k/)',
        },
        value: {
          id: 'Kirim menfess terjadwal atau instan tanpa login · Papan menfess komunitas privat & tautan rahasia berproteksi kode pengelola',
          en: 'Instant or scheduled anonymous menfess drops without login · Private boards & secret management-code links',
        },
      },
      {
        label: {
          id: 'Inbox Q&A @username (4 Mode Privasi) & Studio Kartu 1080p',
          en: '@username Q&A Inbox (4 Privacy Modes) & 1080p Card Studio',
        },
        value: {
          id: 'Penyaringan server-side khusus pemilik inbox untuk pesan pribadi · Ekspor kartu visual 1080p multi-rasio & ruang chat tematik',
          en: 'Strict server-side owner filtering for private inbox messages · Multi-aspect 1080p visual card generator & thematic chat rooms',
        },
      },
    ],
  },
  {
    id: 'realtime-comm-group',
    primaryDomain: 'rtc.vz.gay',
    altDomains: ['talk.vz.gay', 'room.vz.gay', 'cast.vz.gay'],
    openModalBeforeLaunch: true,
    category: 'productivity',
    secondaryCategories: ['media_content', 'system_community', 'web_business'],
    status: 'live',
    iconName: 'phone-call',
    name: {
      id: 'VZ RTC (Talk, Room & Cast)',
      en: 'VZ RTC (Talk, Room & Cast)',
    },
    shortType: {
      id: 'Hub Komunikasi Real-Time 3-in-1: Talk 1:1, Room 100+ & Cast Live',
      en: '3-in-1 Realtime Communication Hub: Talk 1:1, Room 100+ & Live Cast',
    },
    description: {
      id: 'Hub layanan komunikasi suara, video, dan podcast real-time yang sudah aktif (Live) di rtc.vz.gay beserta 3 subdomain produksinya: panggilan 1:1 privat berverifikasi Auth0 SSO (talk.vz.gay), ruang konferensi video grup hingga 100+ peserta (room.vz.gay), serta direktori podcast publik, RSS 2.0, dan siaran audio live interaktif (cast.vz.gay).',
      en: 'Live 3-in-1 real-time voice, video, and podcast hub at rtc.vz.gay uniting its three production subdomains: private 1-on-1 calls with two-way Auth0 SSO verification (talk.vz.gay), 100+ participant group video conferencing rooms (room.vz.gay), and a public podcast directory, open RSS 2.0 feeds, and live audio stage (cast.vz.gay).',
    },
    clientDomainPatterns: [
      'rtc.vz.gay',
      'talk.vz.gay',
      'room.vz.gay',
      'cast.vz.gay',
    ],
    liveChildren: [
      {
        name: 'VZ Talk',
        domain: 'talk.vz.gay',
        kind: 'app',
        description: {
          id: 'Panggilan suara & video 1 lawan 1 privat dengan verifikasi dua arah Auth0 SSO serta kontrol kamera dan mikrofon opt-in',
          en: 'Private 1-on-1 voice & video calling with two-way Auth0 SSO verification and opt-in camera/microphone controls',
        },
      },
      {
        name: 'VZ Room',
        domain: 'room.vz.gay',
        kind: 'app',
        description: {
          id: 'Konferensi video grup hingga 100+ peserta dengan nama panggilan tamu, kode PIN, Ruang Tunggu Host, Allowlist Email SSO & berbagi layar',
          en: 'Group video conferencing for up to 100+ participants with guest nicknames, PIN codes, Host Waiting Room, SSO Email Allowlist & screen sharing',
        },
      },
      {
        name: 'VZ Cast',
        domain: 'cast.vz.gay',
        kind: 'app',
        description: {
          id: 'Direktori publik episode podcast on-demand, feed RSS 2.0 terbuka, dan panggung siaran audio live interaktif',
          en: 'Public on-demand podcast episode directory, open RSS 2.0 feeds, and interactive live audio broadcast stage',
        },
      },
    ],
    architectureNotes: {
      id: 'Sudah aktif di produksi (HTTPS 200) pada hub rtc.vz.gay beserta ketiga subdomainnya (talk.vz.gay, room.vz.gay, dan cast.vz.gay) di atas Cloudflare Workers, Durable Objects, Cloudflare Realtime (STUN/TURN & SFU), R2, D1, dan Auth0 SSO: (1) talk.vz.gay melayani panggilan 1:1 privat dengan verifikasi dua arah Auth0 SSO dan kamera/mikrofon opt-in via P2P WebRTC + TURN; (2) room.vz.gay menjalankan konferensi video grup 100+ peserta via Realtime SFU lengkap dengan nama panggilan tamu, kode PIN, Ruang Tunggu Host, Allowlist Email SSO, berbagi layar, Grid Pagination, dan Simulcast adaptif; (3) cast.vz.gay menyajikan direktori podcast on-demand, feed RSS 2.0 terbuka di R2 + D1, serta panggung siaran audio live interaktif.',
      en: 'Live in production (HTTPS 200) across hub domain rtc.vz.gay and all three subdomains (talk.vz.gay, room.vz.gay, and cast.vz.gay) powered by Cloudflare Workers, Durable Objects, Cloudflare Realtime (STUN/TURN & SFU), R2, D1, and Auth0 SSO: (1) talk.vz.gay handles private 1-on-1 calls with two-way Auth0 SSO verification and opt-in camera/mic via P2P WebRTC + TURN; (2) room.vz.gay powers 100+ participant group video conferences via Realtime SFU with guest nicknames, PIN access codes, Host Waiting Room, SSO Email Allowlist, screen sharing, Grid Pagination, and adaptive Simulcast; (3) cast.vz.gay delivers a public on-demand podcast directory, open RSS 2.0 feeds on R2 + D1, and interactive live audio broadcast stages.',
    },
    highlights: [
      {
        label: {
          id: '1. VZ Talk (talk.vz.gay — Panggilan 1:1 Privat · Live)',
          en: '1. VZ Talk (talk.vz.gay — Private 1:1 Calls · Live)',
        },
        value: {
          id: 'Panggilan suara & video 1 lawan 1 privat dengan verifikasi dua arah Auth0 SSO, kamera/mikrofon opt-in, Durable Objects signaling & Cloudflare STUN/TURN',
          en: 'Private 1-on-1 voice & video calls with two-way Auth0 SSO verification, opt-in camera/mic, Durable Objects signaling & Cloudflare STUN/TURN',
        },
      },
      {
        label: {
          id: '2. VZ Room (room.vz.gay — Konferensi Video 100+ Peserta · Live)',
          en: '2. VZ Room (room.vz.gay — 100+ Participant Video Rooms · Live)',
        },
        value: {
          id: 'Konferensi video grup Cloudflare Realtime SFU dengan dukungan nama panggilan tamu, kode PIN, Ruang Tunggu Host, Allowlist Email SSO, berbagi layar & Simulcast',
          en: 'Cloudflare Realtime SFU group conferencing supporting guest nicknames, PIN codes, Host Waiting Room, SSO Email Allowlist, screen sharing & Simulcast',
        },
      },
      {
        label: {
          id: '3. VZ Cast (cast.vz.gay — Direktori Podcast & Audio Live · Live)',
          en: '3. VZ Cast (cast.vz.gay — Podcast Directory & Live Audio · Live)',
        },
        value: {
          id: 'Direktori publik episode podcast on-demand, feed RSS 2.0 terbuka (R2 + D1), serta panggung siaran audio live interaktif berbasis Realtime SFU',
          en: 'Public on-demand podcast directory, open RSS 2.0 feeds (R2 + D1), and interactive live audio broadcast stage via Realtime SFU',
        },
      },
    ],
  },
  {
    id: 'video',
    primaryDomain: 'video.vz.gay',
    category: 'media_content',
    secondaryCategories: ['developer_cloud', 'system_community'],
    status: 'coming_soon',
    iconName: 'video',
    name: {
      id: 'VZ Video',
      en: 'VZ Video',
    },
    shortType: {
      id: 'Platform Berbagi Video Sosial Serverless, Multi-Storage (R2/Nostr/Odysee) & HLS',
      en: 'Serverless Social Video Sharing, Multi-Storage (R2/Nostr/Odysee) & HLS Platform',
    },
    description: {
      id: 'Platform sosial berbagi dan streaming video terdesentralisasi berbasis serverless di atas infrastruktur Cloudflare (alternatif ringan YouTube dan PeerTube tanpa VPS 24/7). Mendukung arsitektur Multi-Storage / Bring Your Own Storage (unggah langsung ke Cloudflare R2 bebas biaya egress, server Blossom/Nostr NIP-71/NIP-96, maupun embed/impor tautan eksternal Odysee/LBRY, IPFS & HLS) dalam satu pemutar video HTML5/HLS.js white-label.',
      en: 'Serverless decentralized social video sharing and streaming platform built on the Cloudflare ecosystem (a zero-VPS alternative to YouTube and PeerTube). Supports a flexible Multi-Storage / Bring Your Own Storage architecture combining direct zero-egress Cloudflare R2 uploads, Blossom/Nostr (NIP-71/NIP-96) nodes, and external Odysee/LBRY, IPFS, and HLS embeds inside a unified white-label HTML5/HLS.js player.',
    },
    clientDomainPatterns: [
      'video.vz.gay',
    ],
    architectureNotes: {
      id: 'Segera Hadir (Coming Soon). Dirancang 100% serverless di atas paket Cloudflare Workers Paid tanpa menyewa VPS permanen: (1) Frontend & API di Cloudflare Pages/Workers + database Cloudflare D1 untuk katalog video, saluran, playlist HLS (.m3u8), dan interaksi komentar; (2) Penyimpanan fleksibel Multi-Storage yang memadukan Direct Upload ke Cloudflare R2 via Presigned URL (0 biaya egress CDN + Edge Cache segmen HLS), protokol terdesentralisasi Nostr + Blossom, serta deteksi otomatis embed/stream Odysee & URL eksternal; (3) Pemrosesan video hemat biaya melalui Client-Side Transcoding (WebCodecs / FFmpeg.wasm di browser pengunggah) yang dipadukan dengan Cloudflare Containers scale-to-zero (hitungan per 10 milidetik) untuk proses FFmpeg remuxing cepat (-c copy ke segmen HLS) dan ekstraksi thumbnail (ffprobe), ditambah opsi tracker P2P WebTorrent via Durable Objects.',
      en: 'Coming Soon (Not Yet Available). Architected 100% serverlessly on Cloudflare Workers Paid without 24/7 VPS overhead: (1) Frontend & API on Cloudflare Pages/Workers + Cloudflare D1 for video catalogs, channels, HLS playlists (.m3u8), and social comments; (2) Multi-Storage engine uniting direct browser-to-R2 uploads via Presigned URLs (zero CDN egress + HLS segment edge caching), decentralized Nostr + Blossom nodes, and automatic Odysee/external stream embedding; (3) Cost-efficient media processing combining Client-Side Transcoding (in-browser WebCodecs / FFmpeg.wasm) with scale-to-zero Cloudflare Containers (billed per 10ms with auto-sleep) for fast FFmpeg HLS remuxing (-c copy) and ffprobe thumbnail generation, plus optional WebTorrent P2P tracking via Durable Objects.',
    },
    highlights: [
      {
        label: {
          id: 'Multi-Storage & Bring Your Own Storage (R2 + Nostr/Blossom + Odysee)',
          en: 'Multi-Storage & Bring Your Own Storage (R2 + Nostr/Blossom + Odysee)',
        },
        value: {
          id: 'Direct upload ke Cloudflare R2 via Presigned URL (egress Rp0) · Dukungan node Blossom/Nostr (NIP-71) · Impor/embed tautan Odysee, IPFS & MP4/HLS',
          en: 'Direct upload to Cloudflare R2 via Presigned URLs ($0 egress) · Blossom/Nostr (NIP-71) node support · Odysee, IPFS & MP4/HLS link import/embed',
        },
      },
      {
        label: {
          id: 'Transcoding Serverless: WebCodecs Browser + Cloudflare Containers FFmpeg',
          en: 'Serverless Transcoding: Browser WebCodecs + Cloudflare Containers FFmpeg',
        },
        value: {
          id: 'Kompresi client-side (WebCodecs/FFmpeg.wasm) + Cloudflare Containers scale-to-zero (sleepAfter otomatis) untuk remuxing HLS (-c copy) & thumbnail',
          en: 'Client-side compression (WebCodecs/FFmpeg.wasm) + scale-to-zero Cloudflare Containers (auto sleepAfter) for fast HLS remuxing (-c copy) & thumbnails',
        },
      },
      {
        label: {
          id: 'Sosial Video D1, CDN Edge Caching & Opsi P2P WebTorrent',
          en: 'D1 Social Metadata, Edge HLS Caching & Optional WebTorrent P2P',
        },
        value: {
          id: 'Metadata & komentar di Cloudflare D1 (atau Nostr Relays) · Cache segmen HLS di CDN Cloudflare · Opsi tracker P2P WebRTC via Durable Objects',
          en: 'Metadata & comments in Cloudflare D1 (or Nostr Relays) · Cloudflare CDN HLS segment caching · Optional WebRTC P2P tracker via Durable Objects',
        },
      },
    ],
  },
  {
    id: 'work',
    primaryDomain: 'work.vz.gay',
    altDomains: ['biz.vz.gay'],
    category: 'web_business',
    secondaryCategories: ['productivity'],
    status: 'development',
    iconName: 'building-2',
    name: {
      id: 'VZ Work',
      en: 'VZ Work',
    },
    shortType: {
      id: 'Ruang Kerja Enterprise, CRM & Operasional Tim',
      en: 'Enterprise Workspace, CRM & Team Operations',
    },
    description: {
      id: 'Platform ruang kerja terpadu untuk perusahaan dan tim (enterprise workspace) mencakup manajemen CRM pelanggan, pipeline penjualan, papan tugas proyek, penjadwalan, persetujuan dokumen, serta operasional tim di work.vz.gay dan biz.vz.gay.',
      en: 'Unified enterprise workspace for organizations and teams featuring CRM pipelines, project task boards, scheduling, internal approvals, and team operations across work.vz.gay and biz.vz.gay.',
    },
    architectureNotes: {
      id: 'Domain biz.vz.gay kini dialokasikan khusus bersama work.vz.gay sebagai portal ruang kerja enterprise terintegrasi dengan suite VZ Desk dan SSO accounts.vz.gay.',
      en: 'Domain biz.vz.gay is now dedicated alongside work.vz.gay as the enterprise workspace portal integrated with VZ Desk and accounts.vz.gay SSO.',
    },
  },
  {
    id: 'spiritual-group',
    primaryDomain: 'religion.vz.gay',
    altDomains: ['religi.vz.gay', 'spiritual.vz.gay', 'consiousness.vz.gay'],
    category: 'education',
    secondaryCategories: ['system_community'],
    status: 'development',
    iconName: 'sun',
    name: {
      id: 'VZ Religion, Spiritual & Consiousness',
      en: 'VZ Religion, Spiritual & Consiousness',
    },
    shortType: {
      id: 'Grup Edukasi Keagamaan, Spiritualitas & Kesadaran Diri',
      en: 'Religion, Spirituality & Consciousness Suite',
    },
    description: {
      id: 'Satu grup layanan terpadu untuk studi lintas agama dan literatur keagamaan (religion.vz.gay / religi.vz.gay), ruang refleksi spiritualitas (spiritual.vz.gay), serta kajian kesadaran diri dan ketenangan batin (consiousness.vz.gay).',
      en: 'One unified service group covering comparative religious studies and literature (religion.vz.gay / religi.vz.gay), spiritual reflection spaces (spiritual.vz.gay), and mindfulness and consciousness exploration (consiousness.vz.gay).',
    },
    clientDomainPatterns: [
      'religion.vz.gay',
      'religi.vz.gay',
      'spiritual.vz.gay',
      'consiousness.vz.gay',
    ],
    architectureNotes: {
      id: 'Menghimpun empat subdomain tematik (religion.vz.gay, religi.vz.gay, spiritual.vz.gay, dan consiousness.vz.gay) ke dalam satu kesatuan grup ruang belajar dan refleksi yang inklusif.',
      en: 'Unifies four thematic subdomains (religion.vz.gay, religi.vz.gay, spiritual.vz.gay, and consiousness.vz.gay) under one cohesive, inclusive learning and reflection hub.',
    },
  },
  {
    id: 'forum',
    primaryDomain: 'forum.vz.gay',
    category: 'system_community',
    status: 'live',
    iconName: 'messages-square',
    name: {
      id: 'VZ Forum',
      en: 'VZ Forum',
    },
    shortType: {
      id: 'Forum Resmi Dukungan, Komunitas Publik & Developer',
      en: 'Official Support, Public & Developer Forum',
    },
    description: {
      id: 'Forum diskusi resmi aktif (Official VZ Forum Support) di forum.vz.gay berbasis Flarum untuk berbagi pengetahuan, tanya-jawab dukungan layanan vz.gay, serta kolaborasi terbuka komunitas publik dan developer.',
      en: 'Live official discussion forum (Official VZ Forum Support) at forum.vz.gay powered by Flarum for knowledge sharing, vz.gay platform support Q&A, and open collaboration among community members and developers.',
    },
    clientDomainPatterns: ['forum.vz.gay'],
    architectureNotes: {
      id: 'Sudah aktif (Live · HTTP 200) di forum.vz.gay menggunakan mesin forum modern Flarum dengan dukungan tema terang/gelap otomatis, utas diskusi terstruktur, dan kanal tanya-jawab ekosistem vz.gay.',
      en: 'Live in production (HTTP 200) at forum.vz.gay powered by Flarum with automatic light/dark theme support, structured discussion threads, and dedicated vz.gay ecosystem support channels.',
    },
    highlights: [
      {
        label: { id: 'Status Produksi', en: 'Production Status' },
        value: {
          id: 'Aktif (Live · HTTPS 200) di forum.vz.gay — Official VZ Forum Support',
          en: 'Live (HTTPS 200) at forum.vz.gay — Official VZ Forum Support',
        },
      },
      {
        label: { id: 'Mesin Forum & Ruang Diskusi', en: 'Forum Engine & Discussion Channels' },
        value: {
          id: 'Berbasis Flarum ringan & responsif · Utas dukungan layanan, pengumuman, berbagi tips & kolaborasi komunitas',
          en: 'Lightweight responsive Flarum platform · Service support Q&A, announcements, community guides & developer collaboration',
        },
      },
    ],
  },
  {
    id: '21zone',
    primaryDomain: '21zone.vz.gay',
    category: 'media_content',
    status: 'development',
    iconName: 'shield-alert',
    ageRestricted: true,
    name: {
      id: '21Zone (21+)',
      en: '21Zone (21+)',
    },
    shortType: {
      id: 'Area Dewasa Terbatas (Gerbang Usia 21+ & IP Regional)',
      en: 'Age-Gated Adult Zone (21+ & Regional IP Gate)',
    },
    description: {
      id: 'Layanan konten dewasa (NSFW) khusus pengguna berusia 21 tahun ke atas. Memerlukan konfirmasi usia 21+ dan persetujuan pembatasan wilayah IP serta kebijakan nol toleransi sebelum tautan dapat dibuka.',
      en: 'Restricted adult (NSFW) service exclusively for users aged 21 and older. Requires interactive 21+ age confirmation and regional IP / zero-tolerance compliance acknowledgment before launching.',
    },
    architectureNotes: {
      id: 'Ditampilkan di direktori dengan gerbang konfirmasi interaktif usia 21+ dan pembatasan IP regional Cloudflare sebelum membuka tautan eksternal.',
      en: 'Listed in the directory behind an interactive 21+ age and Cloudflare regional IP compliance confirmation gate prior to opening.',
    },
    complianceNotice: {
      title: {
        id: 'Pembatasan Regional IP Cloudflare & Kebijakan Nol Toleransi',
        en: 'Cloudflare Regional IP Restriction & Zero-Tolerance Policy',
      },
      items: [
        {
          id: 'Pembatasan Wilayah IP (Cloudflare Regional IP Restriction): Akses otomatis diblokir di negara/yurisdiksi yang melarang konten NSFW demi mematuhi regulasi setempat dan mencegah pemblokiran pemerintah.',
          en: 'Regional IP Restriction (Cloudflare Geo-Blocking): Access is automatically blocked in countries or jurisdictions prohibiting NSFW content to comply with local laws and avoid government restrictions.',
        },
        {
          id: 'Konfirmasi Wajib Usia 21+: Pengguna wajib memasukkan tanggal lahir berusia 21 tahun ke atas serta menyetujui ketentuan kepatuhan sebelum tautan 21zone.vz.gay dibuka.',
          en: 'Mandatory 21+ Age Confirmation: Users must verify a Date of Birth aged 21 or older and accept compliance terms before launching 21zone.vz.gay.',
        },
        {
          id: 'Kepatuhan Ketat Aturan TLD .gay & Hukum Internasional (DILARANG KERAS): Konten yang berkaitan dengan narkotika/obat ilegal, eksploitasi/pornografi anak (CSAM), perdagangan manusia, senjata api/terkait, kekerasan, kejahatan siber berat, atau tindak kriminal fisik dalam bentuk apa pun dilarang mutlak.',
          en: 'Strict .gay TLD Rules & International Law (STRICTLY PROHIBITED): Illegal drugs, child exploitation/CSAM, human trafficking, firearms/weapons, violence, severe cybercrime, and any physical or criminal activity are strictly forbidden.',
        },
      ],
    },
  },
];

export const CLIENT_DOMAIN_MATRIX = [
  {
    service: 'desk.vz.gay (Live)',
    roleId: 'VZ Desk Suite (17 Aplikasi + UGC)',
    roleEn: 'VZ Desk Suite (17 Apps + UGC)',
    patterns: ['view.vz.gay', 'pub.vz.gay', 'docs.vz.gay', 'sheets.vz.gay', 'presentations.vz.gay', '+ 14 sub-apps'],
    routingNoteId: 'Seluruh 17 sub-aplikasi sudah aktif (HTTP 200) + view.vz.gay & pub.vz.gay untuk publikasi UGC publik',
    routingNoteEn: 'All 17 productivity sub-apps live (HTTP 200) + view.vz.gay & pub.vz.gay for public UGC publishing',
  },
  {
    service: 'builder.vz.gay (Live)',
    roleId: 'Studio Website Modular, Go-Blog & Hub',
    roleEn: 'Modular Website Studio, Go-Blog & Hub',
    patterns: ['*.orgz.top', '*.kopi.pw', '*.jajanan.online', '*.kaca.blog', '*.web.vz.gay', '*.site.vz.gay'],
    routingNoteId: '60 template + blok/modul opt-in per-situs (Flipbook 3D, Kuis, Booking, Multi-CDN, REST API v1, 5-Mode Backup SHA-256)',
    routingNoteEn: '60 templates + per-site opt-in blocks/modules (3D Flipbook, Quiz, Booking, Multi-CDN, REST API v1, 5-Mode SHA-256 Backup)',
  },
  {
    service: 'go-blog.vz.gay / goblog.vz.gay (Live)',
    roleId: 'Platform Blogging & Jaringan *.kaca.blog',
    roleEn: 'Blogging Platform & *.kaca.blog Network',
    patterns: ['*.kaca.blog', 'wisatamasalalu.kaca.blog', 'ai.wisatamasalalu.kaca.blog'],
    routingNoteId: '301 kaca.blog ke go-blog.vz.gay · Importer WordPress XML/MD/HTML · Situs aktif: UNUL Docs & UNUL AI',
    routingNoteEn: '301 kaca.blog to go-blog.vz.gay · WordPress XML/MD/HTML importer · Live sites: UNUL Docs & UNUL AI',
  },
  {
    service: 'blog.vz.gay (Live)',
    roleId: 'Blog Resmi Ekosistem VZ',
    roleEn: 'Official VZ Ecosystem Blog',
    patterns: ['blog.vz.gay'],
    routingNoteId: 'Tanpa subdomain klien tingkat 2 karena batas SSL wildcard Cloudflare',
    routingNoteEn: 'Single official domain without level-2 client wildcards due to Cloudflare SSL limits',
  },
  {
    service: 'business.vz.gay (Live)',
    roleId: 'Marketplace SaaS & 6-Channel Checkout',
    roleEn: 'SaaS Marketplace & 6-Channel Checkout',
    patterns: ['*.jajanan.online (SaaS)', 'demo.jajanan.online (Self-Hosted Code)', '*.biz.orgz.top'],
    routingNoteId: 'Sponsor jajanserver.com · 6-Channel Payment (QRIS Statis & Dinamis CRC-16, DP, Multi-Gateway WA, Invoice PDF, Tripay preview)',
    routingNoteEn: 'Sponsored by jajanserver.com · 6-Channel Payment (Static & Dynamic QRIS CRC-16, DP, Multi-Gateway WA, Invoice PDF, Tripay preview)',
  },
  {
    service: 'games.vz.gay / play.vz.gay / app.vz.gay (Live)',
    roleId: 'Pusat 96+ Game & Aplikasi Web',
    roleEn: '96+ Games & Web Apps Hub',
    patterns: ['*.game.vz.gay', '*.app.vz.gay', 'reaksi-cepat.game.vz.gay', 'inkframeflipbook.game.vz.gay'],
    routingNoteId: 'Portal games.vz.gay (96+ game 5 bahasa & multiplayer), play.vz.gay, dan app.vz.gay aktif bersama 5+ sub-app',
    routingNoteEn: 'games.vz.gay (96+ games in 5 languages & multiplayer), play.vz.gay, and app.vz.gay live with 5+ active sub-apps',
  },
  {
    service: 'codeplace.vz.gay (Live)',
    roleId: 'Katalog Source Code & Template',
    roleEn: 'Source Code & Template Hub',
    patterns: ['*.code.vz.gay', 'demo.jajanan.online'],
    routingNoteId: 'Sudah aktif di codeplace.vz.gay bersama 4 demo: lensastudio, wiyataxlms, omnipostai.code.vz.gay & demo.jajanan.online',
    routingNoteEn: 'Live at codeplace.vz.gay with 4 active demos: lensastudio, wiyataxlms, omnipostai.code.vz.gay & demo.jajanan.online',
  },
  {
    service: 'menfess.vz.gay (Live)',
    roleId: 'Pesan Anonim, Q&A @username & Kartu 1080p',
    roleEn: 'Anonymous Posts, @username Q&A & 1080p Cards',
    patterns: ['menfess.vz.gay', 'menfess.vz.gay/@$USERNAME', 'menfess.vz.gay/m/$BOARD', 'menfess.vz.gay/q/$ID'],
    routingNoteId: 'Cloudflare Workers + D1/KV aktif (HTTP 200) dengan 4 mode privasi Q&A, tautan 1:1 (/q/, /m/, /c/, /k/) & chat tematik',
    routingNoteEn: 'Live Cloudflare Workers + D1/KV (HTTP 200) with 4-mode Q&A privacy, 1:1 private links (/q/, /m/, /c/, /k/) & thematic chat',
  },
  {
    service: 'ads.vz.gay (Live)',
    roleId: 'Gerbang & Sandbox Lelang Iklan Ekosistem',
    roleEn: 'Ecosystem Ad Network Gateway & Sandbox',
    patterns: ['ads.vz.gay'],
    routingNoteId: 'Landing page & sandbox lelang CPC/CPM + validator ads.txt aktif (HTTP 200, bagi hasil 75% Penerbit : 25% Jaringan)',
    routingNoteEn: 'Live landing gateway & CPC/CPM auction sandbox + ads.txt validator (HTTP 200, 75% Publisher : 25% Network split)',
  },
  {
    service: 'ai.vz.gay (Live)',
    roleId: 'Gerbang VZ AI & Pratinjau chat.ai.vz.gay',
    roleEn: 'VZ AI Gateway & chat.ai.vz.gay Preview',
    patterns: ['ai.vz.gay (Live Static Gateway)', 'chat.ai.vz.gay (In Dev)', 'platform.vz.gay/v1/ai/responses'],
    routingNoteId: 'Landing page & sandbox lokal aktif (HTTP 200) di Cloudflare Pages · Portal obrolan penuh sedang dibangun di chat.ai.vz.gay',
    routingNoteEn: 'Static landing page & local sandbox live (HTTP 200) on Cloudflare Pages · Full chat workspace in development at chat.ai.vz.gay',
  },
  {
    service: 'support.vz.gay (Live)',
    roleId: 'Pusat Tiket Bantuan & Konsol Teknisi',
    roleEn: 'Support Ticket Intake & Tech Console',
    patterns: ['support.vz.gay', 'support.vz.gay/api/public/tickets'],
    routingNoteId: 'Worker + D1 (vz_support_db) aktif dengan verifikasi Turnstile dari vz.gay/legal/abuse & Cloudflare Access JWT',
    routingNoteEn: 'Live Worker + D1 (vz_support_db) with Turnstile intake from vz.gay/legal/abuse & Cloudflare Access JWT',
  },
  {
    service: 'green.vz.gay (Live)',
    roleId: 'Edukasi Ekologi, Jejak Karbon & Konservasi',
    roleEn: 'Environmental Education, Carbon Tracker & Conservation',
    patterns: ['green.vz.gay'],
    routingNoteId: 'Aktif (HTTP 200) di Cloudflare dengan pelacak karbon harian, konservasi flora-fauna, aksi hijau, Auth0 SSO & pelaporan Turnstile',
    routingNoteEn: 'Live (HTTP 200) on Cloudflare featuring daily carbon tracking, flora-fauna conservation, green actions, Auth0 SSO & Turnstile reporting',
  },
  {
    service: 'rtc.vz.gay / talk.vz.gay / room.vz.gay / cast.vz.gay (Live)',
    roleId: 'Hub Komunikasi Real-Time 3-in-1 (Talk 1:1, Room 100+ & Cast Live)',
    roleEn: '3-in-1 Realtime Communication Hub (Talk 1:1, Room 100+ & Live Cast)',
    patterns: [
      'rtc.vz.gay (Hub)',
      'talk.vz.gay (1:1 Privat SSO)',
      'room.vz.gay (100+ SFU Conference)',
      'cast.vz.gay (Podcast RSS 2.0 & Live Audio)',
    ],
    routingNoteId: 'Aktif (HTTPS 200) di seluruh 4 domain — Workers + Durable Objects + Cloudflare Realtime (SFU & TURN) + R2/D1 & Auth0 SSO',
    routingNoteEn: 'Live (HTTPS 200) across all 4 domains — Workers + Durable Objects + Cloudflare Realtime (SFU & TURN) + R2/D1 & Auth0 SSO',
  },
  {
    service: 'forum.vz.gay (Live)',
    roleId: 'Forum Resmi Dukungan, Komunitas & Developer',
    roleEn: 'Official Support, Community & Developer Forum',
    patterns: ['forum.vz.gay'],
    routingNoteId: 'Aktif (HTTPS 200) — Official VZ Forum Support berbasis Flarum untuk diskusi terbuka & tanya-jawab layanan',
    routingNoteEn: 'Live (HTTPS 200) — Official VZ Forum Support powered by Flarum for open discussions & platform Q&A',
  },
  {
    service: 'fit.vz.gay (Live)',
    roleId: 'Pelacak BMI/IMT, Workout MET/GPX & Hub Olahraga',
    roleEn: 'BMI/IMT Tracker, MET/GPX Workouts & Sports Hub',
    patterns: ['fit.vz.gay'],
    routingNoteId: 'Aktif (HTTPS 200) — BMI/IMT Kemenkes Asia-Pasifik & WHO, workout harian MET/GPX, kesiapan udara Open-Meteo & komunitas olahraga',
    routingNoteEn: 'Live (HTTPS 200) — Kemenkes Asia-Pacific & WHO BMI/IMT, MET/GPX daily workouts, Open-Meteo outdoor air readiness & sports timeline',
  },
  {
    service: 'health.vz.gay (Live)',
    roleId: 'Portal RSS Kesehatan Resmi & Komunitas Pemulihan',
    roleEn: 'Official Health RSS Portal & Recovery Community',
    patterns: ['health.vz.gay'],
    routingNoteId: 'Aktif (HTTPS 200) — Agregasi RSS resmi Kemenkes RI, WHO, NIH MedlinePlus & CDC + linimasa komunitas pemulihan & check-in harian',
    routingNoteEn: 'Live (HTTPS 200) — Official RSS aggregation from Kemenkes RI, WHO, NIH MedlinePlus & CDC + recovery community timeline & daily check-ins',
  },
  {
    service: 'convert.vz.gay (Live)',
    roleId: 'Konverter File 245 Ekstensi (12 Kategori · OCR · Paket .vz*)',
    roleEn: '245-Extension File Converter (12 Categories · OCR · .vz*)',
    patterns: ['convert.vz.gay', 'convert.vz.gay/api/v1', 'convert.vz.gay/api/v1/convert/jobs'],
    routingNoteId:
      'Aktif (HTTPS 200) — Konversi 245 ekstensi (Dokumen, Gambar/RAW, Video, Audio, Spreadsheet, PPTX, E-book, Arsip, Vektor, CAD, Fon & .vz*) dengan OCR & retensi 3 jam',
    routingNoteEn:
      'Live (HTTPS 200) — 245 extensions across 12 categories (Documents, Images/RAW, Video, Audio, Spreadsheets, PPTX, E-books, Archives, Vectors, CAD, Fonts & .vz*) with OCR & 3h retention',
  },
  {
    service: 'work.vz.gay / biz.vz.gay (Planned)',
    roleId: 'Ruang Kerja Enterprise & CRM',
    roleEn: 'Enterprise Workspace & CRM',
    patterns: ['work.vz.gay', 'biz.vz.gay'],
    routingNoteId: 'Domain biz.vz.gay kini dipasangkan dengan work.vz.gay untuk operasional enterprise',
    routingNoteEn: 'biz.vz.gay is now paired with work.vz.gay for enterprise workspace operations',
  },
  {
    service: 'video.vz.gay (Segera Hadir)',
    roleId: 'Platform Berbagi Video Serverless & Multi-Storage',
    roleEn: 'Serverless Social Video & Multi-Storage Hub',
    patterns: ['video.vz.gay'],
    routingNoteId: 'Segera Hadir — R2 Presigned Upload + D1 + Multi-Storage (Nostr/Blossom/Odysee) + WebCodecs/Containers FFmpeg HLS',
    routingNoteEn: 'Coming Soon — R2 Presigned Upload + D1 + Multi-Storage (Nostr/Blossom/Odysee) + WebCodecs/Containers FFmpeg HLS',
  },
  {
    service: 'edu.vz.gay / lms.vz.gay (Segera Hadir)',
    roleId: 'VZ Edu Hub & WiyataxLMS SaaS Terkelola',
    roleEn: 'VZ Edu Hub & Managed WiyataxLMS SaaS',
    patterns: [
      'edu.vz.gay',
      'lms.vz.gay',
      '*.edu.vz.gay',
      'wiyataxlms.code.vz.gay (Live Demo)',
      'wiyataxlms.orgz.top (Mirror)',
    ],
    routingNoteId:
      'Segera Hadir — Payung edukasi edu.vz.gay & edisi SaaS WiyataxLMS di lms.vz.gay; pratinjau WiyataxLMS sudah aktif di wiyataxlms.code.vz.gay',
    routingNoteEn:
      'Coming Soon — edu.vz.gay education hub & managed WiyataxLMS SaaS on lms.vz.gay; live WiyataxLMS preview already running at wiyataxlms.code.vz.gay',
  },
  {
    service: 'nurdb.vz.gay (Segera Hadir)',
    roleId: 'Native Universal Rapid Databases (Belum Tersedia)',
    roleEn: 'Native Universal Rapid Databases (Coming Soon)',
    patterns: ['[vault-id]-nurdb.vz.gay', 'nurdb.vz.gay/v1/[vault-id]', 'cloud.vz.gay/console/nurdb'],
    routingNoteId: 'Segera Hadir (Coming Soon) — Cetak biru hostname satu tingkat & konsol',
    routingNoteEn: 'Coming Soon (Not Yet Available) — Planned single-level hostnames & console',
  },
  {
    service: 'uptime.vz.gay / status.vz.gay (In Dev)',
    roleId: 'Pemantauan Kesehatan Sistem & Status Layanan',
    roleEn: 'System Health Monitoring & Status Page',
    patterns: ['uptime.vz.gay', 'status.vz.gay (Alias / Parked)'],
    routingNoteId:
      '301 status.vz.gay ke uptime.vz.gay · Pemantauan uptime, latensi & riwayat insiden seluruh layanan vz.gay',
    routingNoteEn:
      '301 status.vz.gay to uptime.vz.gay · Endpoint uptime, latency & incident history across vz.gay services',
  },
  {
    service: 'dev.vz.gay / platform.vz.gay / community.dev.vz.gay (In Dev)',
    roleId: 'Dokumentasi API, Gerbang REST & Komunitas Developer',
    roleEn: 'API Documentation, REST Gateway & Developer Community',
    patterns: ['dev.vz.gay', 'platform.vz.gay', 'community.dev.vz.gay'],
    routingNoteId:
      'dev.vz.gay menjelaskan API platform.vz.gay (OpenAPI/JSON, Auth0, Webhook) & terhubung ke komunitas developer community.dev.vz.gay',
    routingNoteEn:
      'dev.vz.gay documents platform.vz.gay APIs (OpenAPI/JSON, Auth0, Webhooks) & connects to developer community at community.dev.vz.gay',
  },
  {
    service: 'science.vz.gay / knowledge.vz.gay (Segera Hadir)',
    roleId: 'Pusat Pengetahuan: Jurnal, Kelas Menulis, Buku, Komik & Manga (VZ Edu)',
    roleEn: 'Knowledge Hub: Journals, Writing Classes, Books, Comics & Manga (VZ Edu)',
    patterns: ['science.vz.gay', 'knowledge.vz.gay (Alias / Parked)'],
    routingNoteId:
      '301 knowledge.vz.gay ke science.vz.gay · Bagian dari payung VZ Edu yang terhubung ke journal.vz.gay, books.vz.gay & library.vz.gay',
    routingNoteEn:
      '301 knowledge.vz.gay to science.vz.gay · Part of VZ Edu umbrella connected with journal.vz.gay, books.vz.gay & library.vz.gay',
  },
  {
    service: 'news.vz.gay / berita.vz.gay (Segera Hadir)',
    roleId: 'Portal Berita, Redaksi, Majalah, Buletin, Flyer & Politik',
    roleEn: 'Newsroom, Magazines, Bulletins, Flyers & National–Global Politics',
    patterns: ['news.vz.gay', 'berita.vz.gay (Alias / Parked)'],
    routingNoteId:
      '301 berita.vz.gay ke news.vz.gay · Liputan nasional–global, redaksi, majalah, buletin & flyer editorial',
    routingNoteEn:
      '301 berita.vz.gay to news.vz.gay · National–global politics, newsroom, digital magazines, bulletins & editorial flyers',
  },
  {
    service: 'sports.vz.gay / sport.vz.gay (Segera Hadir)',
    roleId: 'Berita Olahraga Nasional–Dunia Lintas Cabor',
    roleEn: 'National & Global Multi-Sport News Portal',
    patterns: ['sports.vz.gay', 'sport.vz.gay (Alias / Parked)'],
    routingNoteId:
      '301 sport.vz.gay ke sports.vz.gay · Berita olahraga nasional–internasional berbagai cabor (berbeda dari VZ Fit untuk kebugaran individu)',
    routingNoteEn:
      '301 sport.vz.gay to sports.vz.gay · National & global multi-sport coverage (distinct from VZ Fit personal fitness tracking)',
  },
  {
    service: 'foods.vz.gay / tour.vz.gay / kids.vz.gay (Segera Hadir)',
    roleId: 'Kuliner Lokal–Interlokal, Kepariwisatan & Ruang Aman Anak',
    roleEn: 'Local–Inter-Local Culinary, Tourism & Kid-Safe Space',
    patterns: ['foods.vz.gay', 'tour.vz.gay', 'kids.vz.gay'],
    routingNoteId:
      'Segera Hadir — Eksplorasi kuliner (foods), pariwisata nasional–internasional (tour) & ruang digital ramah anak (kids · terhubung VZ Edu)',
    routingNoteEn:
      'Coming Soon — Culinary discovery (foods), national–international tourism (tour) & family-safe children hub (kids · linked to VZ Edu)',
  },
  {
    service: 'cdn.vz.gay',
    roleId: 'Sistem CDN & Node Pengguna',
    roleEn: 'System CDN & User Nodes',
    patterns: ['cdn.vz.gay', '$RANDOM-GENERATED_$ZONE-OR-NODES_$USER-cdn.vz.gay'],
    routingNoteId: 'Distribusi aset dinamis per zona/node & user',
    routingNoteEn: 'Dynamic asset routing per zone/node & user',
  },
  {
    service: 'profile.vz.gay',
    roleId: 'Profil Publik Pengguna',
    roleEn: 'Public User Profile',
    patterns: ['profile.vz.gay/$USERNAME'],
    routingNoteId: 'Halaman publik kustom per akun SSO',
    routingNoteEn: 'Customizable public page per SSO account',
  },
];
