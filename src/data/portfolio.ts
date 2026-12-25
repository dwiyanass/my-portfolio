/**
 * ============================================================================
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH (Bilingual EN & ID)
 * ============================================================================
 * Tips untuk Dwiyana saat update nanti:
 * - Ganti link video/musik: cari `url: 'https://q.me-qr.com/...'` lalu ganti
 *   dengan URL asli Instagram Reels / YouTube / Suno-Spotify.
 * - Tambah link sosmed: isi array `SOCIAL_LINKS` di bawah.
 * - Ganti gambar: cukup timpa file dengan nama sama di folder `public/images/`.
 * - Ganti PDF: timpa file `public/Dwiyana-Dharmayasa-Portfolio-2026.pdf`.
 */

export type Lang = 'en' | 'id'

export interface LocalizedText {
  en: string
  id: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface BrandColor {
  name: string
  unit: string
  hex: string
  textLight: boolean
}

export interface UnitLogoItem {
  id: string
  name: string
  image: string
  accent: string
}

export interface IgChannelItem {
  id: string
  handle: string
  unit: string
  image: string
}

export interface TemplateItem {
  id: string
  image: string
  category: LocalizedText
  title: LocalizedText
  unit: string
}

export type BrandKey = 'Yayasan Tawakkal' | 'PT. Daker Jaya Abadi' | "Pap's Gym"

export interface StaticProject {
  id: string
  brand: BrandKey
  tag: LocalizedText
  title: LocalizedText
  deliverable: LocalizedText
  role: LocalizedText
  summary: LocalizedText
  coverImage: string
  /** Optional multi-slide gallery for interactive carousel preview inside modal */
  slides?: string[]
  /** Number of slides/pages for card badge indicator */
  slideCount?: number
  aspectHint: 'square' | 'wide' | 'portrait' | 'duo'
}

export interface ShortVideoItem {
  id: string
  brand: BrandKey
  title: string
  tag: LocalizedText
  content: LocalizedText
  role: LocalizedText
  thumbnail: string
  /** Replace q.me-qr.com link with direct Instagram Reels URL anytime */
  url: string
}

export interface LongVideoSeries {
  id: string
  brand: BrandKey
  title: string
  tag: LocalizedText
  content: LocalizedText
  role: LocalizedText
  thumbnails: { image: string; label: string }[]
  /** Replace q.me-qr.com link with direct YouTube playlist/video URL anytime */
  url: string
}

export interface AiPortraitStep {
  step: string
  label: LocalizedText
  image: string
}

export interface ExperienceItem {
  period: string
  role: LocalizedText
  company: string
  highlight: LocalizedText
}

export const PROFILE = {
  name: 'Dwiyana Dharmayasa',
  shortName: 'Dwiyana',
  location: 'Bali, ID',
  email: 'blogdwiyana@gmail.com',
  phoneDisplay: '+62851 2358 2616',
  whatsappHref: 'https://wa.me/6285123582616?text=Halo%20Dwiyana%2C%20saya%20melihat%20website%20portfoliomu%20dan%20tertarik%20untuk%20berkolaborasi.',
  pdfHref: '/Dwiyana-Dharmayasa-Portfolio-2026.pdf',
  pdfSizeLabel: '3.6 MB',
  portraitIllustrated: '/images/hero/portrait-illustrated.webp',
  portraitStudio: '/images/hero/portrait-studio.webp',
  roles: ['Social Media Strategist', 'Content Designer', 'Visual Storyteller'],
} as const

/**
 * Tambahkan link sosial media (LinkedIn, Instagram, Behance, dll.) di sini.
 * Begitu diisi, tombol sosmed akan otomatis muncul di bagian Contact & Footer.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  // Contoh:
  // { label: 'LinkedIn', href: 'https://linkedin.com/in/username' },
  // { label: 'Instagram', href: 'https://instagram.com/username' },
]

export const UI_COPY = {
  nav: {
    about: { en: 'About', id: 'Tentang' },
    brandSync: { en: 'Brand Sync', id: 'Brand Sync' },
    content: { en: 'Content', id: 'Konten' },
    aiLab: { en: 'AI Lab', id: 'AI Lab' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    contact: { en: 'Contact', id: 'Kontak' },
    downloadPdf: { en: 'PDF', id: 'PDF' },
  },
  hero: {
    eyebrow: { en: 'Artwork Presentation · 2026', id: 'Presentasi Karya · 2026' },
    greeting: { en: 'Hello!', id: 'Halo!' },
    introTitle: { en: "I'm Dwiyana Dharmayasa", id: 'Saya Dwiyana Dharmayasa' },
    lead: {
      en: 'A Social Media Specialist & Content Designer exploring the intersection of strategy, storytelling, and visual aesthetics.',
      id: 'Social Media Specialist & Content Designer yang memadukan strategi, storytelling, dan estetika visual.',
    },
    bio: {
      en: "I bring together strategy, storytelling, and visual aesthetics to build cohesive content systems that genuinely resonate with audiences. To me, content design is more than just looking good — it's a tool to spark connection, shape brand identity, and strike the right balance between lasting brand values and fast-moving digital trends.",
      id: 'Saya menggabungkan strategi, storytelling, dan estetika visual untuk membangun sistem konten yang kohesif dan benar-benar relevan bagi audiens. Bagi saya, desain konten lebih dari sekadar enak dipandang — ini adalah cara membangun koneksi, membentuk identitas brand, dan menyeimbangkan nilai jangka panjang dengan tren digital yang cepat.',
    },
    workingEdgeLabel: { en: 'Operational Reliability', id: 'Nilai Tambah Cara Kerja' },
    workingEdgeBody: {
      en: 'Backed by hands-on background in operations administration, customer service, and IT support — bringing structured timelines, responsive stakeholder communication, and tech-savvy execution to every creative project.',
      id: 'Didukung pengalaman nyata di administrasi operasional, customer service, dan IT support — menghadirkan timeline kerja yang rapi, komunikasi klien yang responsif, serta eksekusi teknis yang sigap di setiap proyek kreatif.',
    },
    ctaPrimary: { en: 'Explore Selected Work', id: 'Lihat Karya Pilihan' },
    ctaSecondary: { en: "Let's Talk", id: 'Mulai Diskusi' },
    tocTitle: { en: 'What you will find inside', id: 'Yang akan kamu temukan' },
  },
  capabilities: {
    titleBold: { en: 'What I do?', id: 'Apa yang saya kerjakan?' },
    titleRegular: { en: '(and love doing)', id: '(dan saya nikmati)' },
    description: {
      en: 'I build social media presence that moves. Sometimes strategic, sometimes playful, always consistent. I love clean visual systems, scroll-stopping storytelling, and collaborating with evolving AI to push creative ideas further.',
      id: 'Saya membangun kehadiran media sosial yang berdampak. Terkadang strategis, terkadang playful, selalu konsisten. Saya menyukai sistem visual yang bersih, storytelling yang memikat, dan kolaborasi dengan AI untuk mendorong ide kreatif lebih jauh.',
    },
    toolsTitleBold: { en: 'Tools', id: 'Tools' },
    toolsTitleRegular: { en: "I'm fluent in", id: 'yang saya kuasai' },
    toolsGroupCore: { en: 'Design, Production & Workflow', id: 'Desain, Produksi & Alur Kerja' },
    toolsGroupAi: { en: 'Generative AI Engines', id: 'AI Generatif & Eksplorasi' },
    toolsNote: {
      en: 'Actively integrating AI tools across content strategy, research, visual direction, and creative exploration.',
      id: 'Aktif mengintegrasikan AI dalam strategi konten, riset, arahan visual, hingga eksplorasi kreatif.',
    },
  },
  brandSync: {
    chapterNum: '01',
    chapterTitle: { en: 'Social Media Strategy & Brand Sync', id: 'Strategi Media Sosial & Brand Sync' },
    caseHeadline: { en: 'From Five Logos to One Unified System', id: 'Dari Lima Logo Menjadi Satu Sistem Terpadu' },
    caseLead: {
      en: "Led the social media strategy and brand synchronization for Yayasan Tawakkal's rebranding across five identities: Yayasan, KB-RA, MI, SMP, and MA.",
      id: 'Memimpin strategi media sosial dan sinkronisasi brand untuk rebranding Yayasan Tawakkal pada lima entitas: Yayasan, KB-RA, MI, SMP, dan MA.',
    },
    deliverables: [
      { en: 'Visual identity system', id: 'Sistem identitas visual' },
      { en: 'Social media strategy', id: 'Strategi media sosial' },
      { en: 'Consistent design template', id: 'Template desain konsisten' },
    ],
    tabs: {
      identity: { en: 'Visual Identity', id: 'Identitas Visual' },
      strategy: { en: 'Strategy & Plan', id: 'Strategi & Rencana' },
      channels: { en: '5 IG Channels', id: '5 Akun IG' },
      templates: { en: '12 Templates', id: '12 Template' },
    },
    unitLogosLabel: { en: 'Unit Logos', id: 'Logo Unit' },
    colorSystemLabel: { en: 'Color System', id: 'Sistem Warna' },
    colorHint: { en: 'Click any swatch to copy HEX', id: 'Klik warna untuk salin kode HEX' },
    copied: { en: 'Copied!', id: 'Tersalin!' },
    supergraphicsLabel: { en: 'Supergraphics', id: 'Supergrafis' },
    supergraphicsSub: { en: 'Logo parts decomposed for daily content design', id: 'Elemen logo yang dipecah untuk kebutuhan desain harian' },
    objectiveLabel: { en: 'Objectives', id: 'Tujuan Utama' },
    executionLabel: { en: 'Execution Plan', id: 'Rencana Eksekusi' },
    channelsLead: {
      en: 'Aligned display names, avatar emblems, bios, and unified Linktree routing across 5 active Instagram accounts.',
      id: 'Penyeragaman nama tampilan, avatar logo unit, struktur bio, dan tautan terpadu pada 5 akun Instagram aktif.',
    },
    channelsHint: { en: 'Click any profile to zoom', id: 'Klik profil untuk memperbesar' },
    systemRulesTitle: { en: 'System Rules & Handoff', id: 'Aturan Sistem & Handoff' },
    templatesGridTitle: { en: 'Design Templates Showcase', id: 'Galeri 12 Template Desain' },
    templatesHint: { en: 'Click any template to inspect in full size', id: 'Klik template mana saja untuk lihat ukuran penuh' },
  },
  contentDesign: {
    chapterNum: '02',
    chapterTitle: { en: 'Content Design', id: 'Desain Konten' },
    headline: { en: 'Multi-Brand Content Built for Consistency & Growth', id: 'Konten Multi-Brand untuk Konsistensi & Pertumbuhan' },
    lead: {
      en: "Handled end-to-end content design, from ideation and planning to visual execution across three brands: Pap's Gym, Yayasan Tawakkal, and PT. Daker Jaya Abadi.",
      id: 'Menangani desain konten secara end-to-end, dari ideasi dan perencanaan hingga eksekusi visual untuk tiga brand: Pap\'s Gym, Yayasan Tawakkal, dan PT. Daker Jaya Abadi.',
    },
    workflowTitle: { en: 'Content Production Workflow', id: 'Alur Produksi Konten' },
    filterAll: { en: 'All Works', id: 'Semua Karya' },
    filterStatic: { en: 'Static Design', id: 'Desain Statis' },
    filterReels: { en: 'Short Video 9:16', id: 'Video Pendek 9:16' },
    filterYoutube: { en: 'YouTube 16:9', id: 'YouTube 16:9' },
    allBrands: { en: 'All Brands', id: 'Semua Brand' },
    brandFilterLabel: { en: 'Brand:', id: 'Brand:' },
    inspectWork: { en: 'Inspect Showcase', id: 'Lihat Detail' },
    watchVideo: { en: 'Watch Reel', id: 'Tonton Video' },
    viewDetails: { en: 'View Details', id: 'Lihat Detail' },
    reelsHint: { en: 'Swipe or click any poster for full details', id: 'Geser atau klik poster untuk lihat detail' },
    watchSeries: { en: 'Watch Series on YouTube', id: 'Tonton Seri di YouTube' },
    deliverableLabel: { en: 'Deliverable', id: 'Output' },
    roleLabel: { en: 'Role', id: 'Peran' },
    emptyFilter: { en: 'No items match this combination. Try switching brand or format.', id: 'Belum ada karya untuk kombinasi filter ini. Coba ganti brand atau format.' },
  },
  aiLab: {
    chapterNum: '03',
    chapterTitle: { en: 'AI Exploration', id: 'Eksplorasi AI' },
    headline: { en: 'AI x Human Creative Direction', id: 'AI x Arahan Kreatif Manusia' },
    lead: {
      en: 'Exploring generative AI to accelerate concepting, craft custom visual and audio assets, and expand content possibilities — always guided by human creative direction.',
      id: 'Mengeksplorasi AI generatif untuk mempercepat konsep, merancang aset visual & audio kustom, serta memperluas kemungkinan konten — selalu dipandu arahan kreatif manusia.',
    },
    engineLabel: { en: 'AI Engines', id: 'AI Engine' },
    finishingLabel: { en: 'Finishing Tools', id: 'Tool Finishing' },
    portraitTitle: { en: 'Photo-to-Portrait Illustration', id: 'Ilustrasi Photo-to-Portrait' },
    portraitSub: {
      en: 'Four-stage workflow turning a travel snapshot into a consistent personal brand mascot.',
      id: 'Alur 4 tahap mengubah foto perjalanan menjadi maskot personal branding yang konsisten.',
    },
    stickerTitle: { en: 'Custom Sticker Pack', id: 'Paket Stiker Kustom' },
    stickerSub: {
      en: 'Consistent character expression set designed and deployed live for WhatsApp chats.',
      id: 'Set ekspresi karakter yang konsisten, didesain dan langsung dipakai di chat WhatsApp.',
    },
    posterTitle: { en: 'Poster — Hari Santri 2026', id: 'Poster — Hari Santri 2026' },
    posterSub: {
      en: 'AI-assisted visual composition combined with structured editorial typography in Canva & Figma.',
      id: 'Komposisi visual berbantuan AI dipadukan dengan tipografi editorial terstruktur di Canva & Figma.',
    },
    posterCta: { en: 'Inspect Full Poster', id: 'Lihat Poster Penuh' },
    musicTitle: { en: 'Music + Artwork — The Last Boulevard', id: 'Musik + Artwork — The Last Boulevard' },
    musicSub: {
      en: 'Original AI-directed atmospheric track paired with custom moody nocturnal cover artwork.',
      id: 'Eksplorasi musik atmosferik arahan AI lengkap dengan artwork sampul bernuansa malam.',
    },
    listenCta: { en: 'Listen to Track', id: 'Dengarkan Musik' },
  },
  experience: {
    titleBold: { en: 'Where', id: 'Perjalanan' },
    titleRegular: { en: 'I have worked', id: 'karier saya' },
    subtitle: {
      en: 'Focused creative & digital track record across education, construction, fitness, and digital product research.',
      id: 'Rekam jejak kreatif & digital lintas sektor pendidikan, konstruksi, kebugaran, dan riset produk digital.',
    },
  },
  contact: {
    eyebrow: { en: 'Available for Projects & Roles · Bali, ID', id: 'Terbuka untuk Proyek & Kolaborasi · Bali, ID' },
    headline: { en: "Let's build something great together", id: 'Mari bangun karya hebat bersama' },
    subtitle: {
      en: 'Looking for a Social Media Strategist or Content Designer who thinks in systems and ships on time? Reach out directly.',
      id: 'Butuh Social Media Strategist atau Content Designer yang berpikir sistematis dan konsisten tepat waktu? Hubungi saya langsung.',
    },
    whatsappBtn: { en: 'Chat on WhatsApp', id: 'Chat via WhatsApp' },
    emailBtn: { en: 'Send Email', id: 'Kirim Email' },
    copyEmail: { en: 'Copy Email', id: 'Salin Email' },
    emailCopied: { en: 'Email Copied!', id: 'Email Tersalin!' },
    downloadPdf: { en: 'Download Portfolio PDF', id: 'Unduh Portfolio PDF' },
    backToTop: { en: 'Back to top', id: 'Ke atas' },
  },
} as const

export const SERVICES: LocalizedText[] = [
  { en: 'Social Media Strategy', id: 'Strategi Media Sosial' },
  { en: 'Content Design', id: 'Desain Konten' },
  { en: 'Brand Sync', id: 'Sinkronisasi Brand' },
  { en: 'Campaigns', id: 'Kampanye Digital' },
  { en: 'Visual Storytelling', id: 'Storytelling Visual' },
  { en: 'Copywriting', id: 'Copywriting' },
  { en: 'Photo / Videography', id: 'Foto & Videografi' },
  { en: 'AI Exploration', id: 'Eksplorasi AI' },
]

export const CORE_TOOLS = [
  'Figma',
  'Canva',
  'Notion',
  'Trello',
  'CapCut',
  'Google Workspace',
  'Microsoft Office',
]

export const AI_TOOLS = ['ChatGPT', 'Gemini App', 'Google Flow', 'Google AI Studio']

export const BRAND_SYNC_DATA = {
  mainLogo: '/images/brand-sync/tawakkal-main-logo.webp',
  supergraphicsStrip: '/images/brand-sync/supergraphics-strip.webp',
  featuredSystemImage: '/images/brand-sync/system-featured.webp',
  unitLogos: [
    { id: 'yayasan', name: 'Yayasan Tawakkal', image: '/images/brand-sync/units/logo-yayasan.webp', accent: '#177567' },
    { id: 'kbra', name: 'KB-RA Tawakkal', image: '/images/brand-sync/units/logo-kbra.webp', accent: '#E9B92E' },
    { id: 'mi', name: 'MI Tawakkal', image: '/images/brand-sync/units/logo-mi.webp', accent: '#B7494A' },
    { id: 'smp', name: 'SMP Tawakkal', image: '/images/brand-sync/units/logo-smp.webp', accent: '#1C76BE' },
    { id: 'ma', name: 'MA Tawakkal', image: '/images/brand-sync/units/logo-ma.webp', accent: '#177567' },
  ] as UnitLogoItem[],
  colors: [
    { name: 'Davy Grey', unit: 'Neutral Base', hex: '#52525B', textLight: true },
    { name: 'Macaroni & Cheese', unit: 'KB-RA Unit', hex: '#E9B92E', textLight: false },
    { name: 'Dusty Red', unit: 'MI Unit', hex: '#B7494A', textLight: true },
    { name: 'Bluish', unit: 'SMP Unit', hex: '#1C76BE', textLight: true },
    { name: 'Surfie Green', unit: 'MA & Yayasan', hex: '#177567', textLight: true },
  ] as BrandColor[],
  objectives: [
    {
      badge: { en: 'Rebranding Transition', id: 'Transisi Rebranding' },
      desc: {
        en: 'Smoothly shifting from legacy logos to one unified new visual identity.',
        id: 'Mengalihkan logo lama secara mulus ke identitas visual baru yang terpadu.',
      },
    },
    {
      badge: { en: 'Logo & Color Awareness', id: 'Pengenalan Logo & Warna' },
      desc: {
        en: "Building instant recognition for each educational unit's emblem and color.",
        id: 'Membangun pengenalan instan pada emblem dan warna khas tiap jenjang unit.',
      },
    },
    {
      badge: { en: 'Visual Consistency', id: 'Konsistensi Visual' },
      desc: {
        en: 'Maintaining unified daily content quality across all 5 Instagram channels.',
        id: 'Menjaga keselarasan kualitas konten harian di seluruh 5 kanal Instagram.',
      },
    },
  ],
  executionSteps: [
    {
      step: '01',
      title: { en: 'Profile Picture Update', id: 'Pembaruan Foto Profil' },
      desc: {
        en: 'Replacing legacy logos with color-coded new unit emblems across all social media avatars.',
        id: 'Mengganti logo lama dengan emblem unit baru berkode warna di seluruh avatar media sosial.',
      },
    },
    {
      step: '02',
      title: { en: 'Name & Bio Standardization', id: 'Standardisasi Nama & Bio' },
      desc: {
        en: 'Aligning display names, parent-unit tagging, and unified bio copy structure across all 5 accounts.',
        id: 'Menyelaraskan nama tampilan, penyebutan induk yayasan, serta struktur bio di seluruh 5 akun.',
      },
    },
    {
      step: '03',
      title: { en: 'Template & Content System', id: 'Sistem Template & Konten' },
      desc: {
        en: 'Applying color-coded modular templates and supergraphics for fast, consistent daily posts.',
        id: 'Menerapkan template modular berkode warna dan supergrafis untuk produksi konten harian yang konsisten.',
      },
    },
  ],
  igChannels: [
    { id: 'yayasan', handle: '@yayasan.tawakkal', unit: 'Yayasan Tawakkal Bali', image: '/images/brand-sync/ig/ig-yayasan.webp' },
    { id: 'kbra', handle: '@kbra_tawakkal', unit: 'KB-RA Tawakkal Denpasar', image: '/images/brand-sync/ig/ig-kbra.webp' },
    { id: 'mi', handle: '@mi_tawakkal', unit: 'MI Tawakkal Denpasar', image: '/images/brand-sync/ig/ig-mi.webp' },
    { id: 'smp', handle: '@smp_tawakkal', unit: 'SMP Tawakkal Denpasar', image: '/images/brand-sync/ig/ig-smp.webp' },
    { id: 'ma', handle: '@ma_tawakkal', unit: 'MA Tawakkal Denpasar', image: '/images/brand-sync/ig/ig-ma.webp' },
  ] as IgChannelItem[],
  systemRules: [
    {
      title: { en: 'Fixed Layout Grid', id: 'Grid Layout Tetap' },
      desc: {
        en: 'Consistent margins, typography hierarchy, and emblem placement for announcements, activities, and holiday posts.',
        id: 'Margin, hierarki tipografi, dan posisi logo yang baku untuk pengumuman, dokumentasi kegiatan, dan hari besar.',
      },
    },
    {
      title: { en: 'Dynamic Unit Identity', id: 'Identitas Unit Dinamis' },
      desc: {
        en: 'Color palette and unit emblem adapt effortlessly across all 5 channels while keeping unmistakable family unity.',
        id: 'Palet warna dan logo unit beradaptasi mulus di 5 kanal sambil mempertahankan kesatuan identitas yayasan.',
      },
    },
    {
      title: { en: 'Figma → Canva Handoff', id: 'Handoff Figma → Canva' },
      desc: {
        en: 'Architected as Figma components first, then deployed as locked Canva templates for fast daily team adoption.',
        id: 'Dirancang sebagai komponen di Figma terlebih dahulu, lalu diterapkan ke template Canva agar mudah dipakai tim.',
      },
    },
  ],
  templates: [
    { id: 'tpl-01', image: '/images/brand-sync/templates/tpl-01.webp', unit: 'KB-RA', category: { en: 'Activity Story', id: 'Dokumentasi' }, title: { en: 'Petualangan Seru Bersama Satwa', id: 'Petualangan Seru Bersama Satwa' } },
    { id: 'tpl-02', image: '/images/brand-sync/templates/tpl-02.webp', unit: 'MI', category: { en: 'Activity Story', id: 'Dokumentasi' }, title: { en: 'Camp "SPARK" Adventure', id: 'Camp "SPARK" Adventure' } },
    { id: 'tpl-07', image: '/images/brand-sync/templates/tpl-07.webp', unit: 'SMP', category: { en: 'Activity Story', id: 'Dokumentasi' }, title: { en: 'Refleksi 100 Hari Hasil Belajar', id: 'Refleksi 100 Hari Hasil Belajar' } },
    { id: 'tpl-08', image: '/images/brand-sync/templates/tpl-08.webp', unit: 'MA', category: { en: 'Activity Story', id: 'Dokumentasi' }, title: { en: 'Satyaku Kudharmakan (Pramuka)', id: 'Satyaku Kudharmakan (Pramuka)' } },
    { id: 'tpl-03', image: '/images/brand-sync/templates/tpl-03.webp', unit: 'KB-RA', category: { en: 'Supergraphic Frame', id: 'Frame Supergrafis' }, title: { en: 'Duotone Story — Yellow', id: 'Duotone Story — Kuning' } },
    { id: 'tpl-04', image: '/images/brand-sync/templates/tpl-04.webp', unit: 'MI', category: { en: 'Supergraphic Frame', id: 'Frame Supergrafis' }, title: { en: 'Duotone Story — Dusty Red', id: 'Duotone Story — Merah' } },
    { id: 'tpl-09', image: '/images/brand-sync/templates/tpl-09.webp', unit: 'SMP', category: { en: 'Supergraphic Frame', id: 'Frame Supergrafis' }, title: { en: 'Duotone Story — Bluish', id: 'Duotone Story — Biru' } },
    { id: 'tpl-10', image: '/images/brand-sync/templates/tpl-10.webp', unit: 'MA', category: { en: 'Supergraphic Frame', id: 'Frame Supergrafis' }, title: { en: 'Duotone Story — Surfie Green', id: 'Duotone Story — Hijau' } },
    { id: 'tpl-05', image: '/images/brand-sync/templates/tpl-05.webp', unit: 'SMP', category: { en: 'Editorial Cover', id: 'Cover Editorial' }, title: { en: 'Outing Class Highlight', id: 'Highlight Outing Class' } },
    { id: 'tpl-06', image: '/images/brand-sync/templates/tpl-06.webp', unit: 'SMP', category: { en: 'Outro Card', id: 'Slide Penutup' }, title: { en: 'SMP Tawakkal Closing Card', id: 'Slide Penutup SMP Tawakkal' } },
    { id: 'tpl-11', image: '/images/brand-sync/templates/tpl-11.webp', unit: 'MI', category: { en: 'Editorial Cover', id: 'Cover Editorial' }, title: { en: 'Pahlawan Cilik Siaga Bencana', id: 'Pahlawan Cilik Siaga Bencana' } },
    { id: 'tpl-12', image: '/images/brand-sync/templates/tpl-12.webp', unit: 'MI', category: { en: 'Outro Card', id: 'Slide Penutup' }, title: { en: 'MI Tawakkal Closing Card', id: 'Slide Penutup MI Tawakkal' } },
  ] as TemplateItem[],
}

export const CONTENT_METRICS = [
  {
    value: '100%',
    highlight: false,
    label: {
      en: 'On-schedule delivery aligned with monthly project plans',
      id: 'Pengiriman konten tepat jadwal sesuai rencana bulanan',
    },
  },
  {
    value: '98%',
    highlight: false,
    label: {
      en: 'Client & stakeholder satisfaction rate',
      id: 'Tingkat kepuasan klien & stakeholder',
    },
  },
  {
    value: '+20%',
    highlight: true,
    label: {
      en: 'Average monthly account growth from content',
      id: 'Rata-rata pertumbuhan akun bulanan dari konten',
    },
  },
]

export const CONTENT_WORKFLOW = [
  {
    step: '01',
    objective: { en: 'Brand Alignment', id: 'Keselarasan Brand' },
    title: { en: 'Content Planning & Brief', id: 'Perencanaan Konten & Brief' },
    desc: {
      en: 'Mapping monthly content pillars, writing scroll-stopping hooks and scripts, and locking production schedules for each brand.',
      id: 'Memetakan pilar konten bulanan, menyusun hook dan skrip, serta mengunci jadwal produksi untuk tiap brand.',
    },
  },
  {
    step: '02',
    objective: { en: 'Reliable Execution', id: 'Eksekusi Andal' },
    title: { en: 'Static & Video Production', id: 'Produksi Statis & Video' },
    desc: {
      en: 'Designing pamphlets, educational carousels, and social posts alongside retention-focused 9:16 Reels and 16:9 YouTube episodes.',
      id: 'Merancang e-flyer, carousel edukatif, dan feed statis sekaligus memproduksi Reels 9:16 dan video YouTube 16:9.',
    },
  },
  {
    step: '03',
    objective: { en: 'Audience Growth', id: 'Pertumbuhan Audiens' },
    title: { en: 'Visual QA & Optimization', id: 'QA Visual & Optimasi' },
    desc: {
      en: 'Checking typography, brand consistency, and export clarity before publishing and tracking monthly audience growth.',
      id: 'Memeriksa tipografi, konsistensi brand, dan kualitas ekspor sebelum tayang serta memantau pertumbuhan bulanan.',
    },
  },
]

export const STATIC_PROJECTS: StaticProject[] = [
  {
    id: 'paps-gym-storytelling',
    brand: "Pap's Gym",
    tag: { en: '3-Slide Carousel · Storytelling', id: 'Carousel 3 Slide · Storytelling' },
    title: { en: 'Pak Gusti (70) — Brand Storytelling & Soft-Selling', id: 'Pak Gusti (70) — Storytelling Brand & Soft-Selling' },
    deliverable: { en: '3-Slide Instagram Carousel', id: 'Carousel Instagram 3 Slide' },
    role: { en: 'Concept, Copywriting and Visual Design', id: 'Konsep, Copywriting, dan Desain Visual' },
    summary: {
      en: 'Challenge-breaking storytelling hook ("Ngegym itu ga melulu soal badan berotot") spotlighting a 70-year-old member to broaden gym appeal into inclusive wellness and naturally bridge into workout programs.',
      id: 'Storytelling yang mematahkan stereotip gym lewat kisah member berusia 70 tahun (Pak Gusti), memperluas daya tarik gym secara inklusif sebelum menutup dengan penawaran program secara halus.',
    },
    coverImage: '/images/content/paps-s1.webp',
    slides: ['/images/content/paps-s1.webp', '/images/content/paps-s2.webp', '/images/content/paps-s3.webp'],
    slideCount: 3,
    aspectHint: 'square',
  },
  {
    id: 'daker-bedah-proyek',
    brand: 'PT. Daker Jaya Abadi',
    tag: { en: '5-Slide Carousel · Educational', id: 'Carousel 5 Slide · Edukasi' },
    title: { en: '"Daker Bedah Proyek" — Tropical Villa Fence Breakdown', id: '"Daker Bedah Proyek" — Bedah Detail Pagar Vila Tropis' },
    deliverable: { en: '5-Slide Construction Project Breakdown Carousel', id: 'Carousel 5 Slide Bedah Proyek Konstruksi' },
    role: { en: 'Concept, Copywriting, Visual Design and AI-Assisted Elements', id: 'Konsep, Copywriting, Desain Visual & Elemen Berbantuan AI' },
    summary: {
      en: 'Breaks down real villa fencing craftsmanship — bamboo panels, steel framing, and vertical air vents — translating technical quality into high-trust social proof with a consultation CTA.',
      id: 'Mengulas detail pengerjaan pagar vila tropis — panel bambu, rangka besi, hingga kisi-kisi vertikal — untuk membangun kepercayaan calon klien dan mendorong konsultasi.',
    },
    coverImage: '/images/content/daker-bedah.webp',
    slideCount: 5,
    aspectHint: 'wide',
  },
  {
    id: 'tawakkal-bbb',
    brand: 'Yayasan Tawakkal',
    tag: { en: '5-Slide Carousel · Program', id: 'Carousel 5 Slide · Program' },
    title: { en: 'BBB ("Belajar Bareng Bule") Student Program Campaign', id: 'Kampanye Program Siswa BBB ("Belajar Bareng Bule")' },
    deliverable: { en: '5-Slide Student Program Carousel', id: 'Carousel 5 Slide Program Siswa' },
    role: { en: 'Concept, Copywriting, Photography and Visual Design', id: 'Konsep, Copywriting, Fotografi & Desain Visual' },
    summary: {
      en: 'Editorial school program showcase introducing how interactive native-speaker practice helps students overcome English-speaking mental blocks with authentic on-campus photography.',
      id: 'Memperkenalkan program unggulan praktik bahasa Inggris bersama penutur asing untuk mengatasi rasa takut berbicara siswa, didukung dokumentasi foto asli sekolah.',
    },
    coverImage: '/images/content/tawakkal-bbb.webp',
    slideCount: 5,
    aspectHint: 'wide',
  },
  {
    id: 'tawakkal-comic',
    brand: 'Yayasan Tawakkal',
    tag: { en: '5-Slide Carousel · Comic', id: 'Carousel 5 Slide · Komik' },
    title: { en: '"Zaki & Tanya" — Educational Science Comic Series', id: '"Zaki & Tanya" — Seri Komik Edukasi Sains' },
    deliverable: { en: '5-Slide Educational Comic Carousel', id: 'Carousel 5 Slide Komik Edukasi' },
    role: { en: 'Concept, Copywriting and Visual Design', id: 'Konsep, Copywriting & Desain Visual' },
    summary: {
      en: 'Playful character-driven educational comic explaining chlorophyll and photosynthesis in bite-sized conversational frames crafted for parents and young learners.',
      id: 'Komik edukatif dengan karakter ramah yang menjelaskan proses klorofil dan fotosintesis secara ringan untuk orang tua dan siswa.',
    },
    coverImage: '/images/content/tawakkal-comic.webp',
    slideCount: 5,
    aspectHint: 'wide',
  },
  {
    id: 'tawakkal-spmb',
    brand: 'Yayasan Tawakkal',
    tag: { en: '2-Page E-Flyer · Admission', id: 'E-Flyer 2 Halaman · SPMB' },
    title: { en: 'SPMB KB-RA Tawakkal 2026/2027 Enrollment E-Flyer', id: 'E-Flyer Pendaftaran SPMB KB-RA Tawakkal 2026/2027' },
    deliverable: { en: '2-Page Student Enrollment E-Flyer', id: 'E-Flyer Pendaftaran Siswa 2 Halaman' },
    role: { en: 'Concept, Copywriting and Visual Design', id: 'Konsep, Copywriting & Desain Visual' },
    summary: {
      en: 'Information-dense yet scannable two-page admission flyer organizing flagship programs, daily schedules, facilities, and QR registration cleanly for parents on WhatsApp and Instagram.',
      id: 'E-flyer pendaftaran 2 halaman yang merangkum program unggulan, jadwal harian, fasilitas, dan QR pendaftaran agar mudah dibaca orang tua di WhatsApp dan Instagram.',
    },
    coverImage: '/images/content/tawakkal-spmb.webp',
    slideCount: 2,
    aspectHint: 'duo',
  },
  {
    id: 'tawakkal-milestone',
    brand: 'Yayasan Tawakkal',
    tag: { en: 'Feed Series · Milestone', id: 'Feed · Apresiasi' },
    title: { en: 'Congratulatory & Student Achievement Posts', id: 'Postingan Apresiasi & Prestasi Siswa' },
    deliverable: { en: 'Congratulatory & Achievement Announcement Post', id: 'Desain Pengumuman Prestasi & Apresiasi' },
    role: { en: 'Concept, Copywriting and Visual Design', id: 'Konsep, Copywriting & Desain Visual' },
    summary: {
      en: 'Warm celebratory layouts honoring leadership milestones and university admissions while maintaining clean photo hierarchy and brand-aligned color palettes.',
      id: 'Layout apresiasi yang hangat untuk pelantikan pimpinan dan kelulusan perguruan tinggi siswa dengan hierarki foto rapi dan palet selaras brand.',
    },
    coverImage: '/images/content/tawakkal-milestone.webp',
    slideCount: 2,
    aspectHint: 'duo',
  },
  {
    id: 'tawakkal-fundraising',
    brand: 'Yayasan Tawakkal',
    tag: { en: 'Campaign · Humanitarian', id: 'Kampanye · Kemanusiaan' },
    title: { en: 'Sumatera Emergency Relief Poster & Donation Report', id: 'Poster Donasi Sumatera Darurat Bencana & Laporan Transparansi' },
    deliverable: { en: 'Humanitarian Fundraising Poster & Donation Transparency Report', id: 'Poster Penggalangan Dana & Laporan Transparansi Donasi' },
    role: { en: 'Concept, Copywriting and Visual Design', id: 'Konsep, Copywriting & Desain Visual' },
    summary: {
      en: 'Two-part humanitarian campaign pair: an urgent open-donation poster with QRIS & transfer details followed by a clear Rp 4.540.000 transparency report to close the trust loop.',
      id: 'Pasangan kampanye kemanusiaan: poster ajakan donasi dengan QRIS/rekening yang jelas, dilanjutkan laporan transparansi Rp 4.540.000 untuk menjaga amanah donatur.',
    },
    coverImage: '/images/content/tawakkal-fundraising.webp',
    slideCount: 2,
    aspectHint: 'duo',
  },
  {
    id: 'daker-kandang-promo',
    brand: 'PT. Daker Jaya Abadi',
    tag: { en: '2-Slide Carousel · Promo', id: 'Carousel 2 Slide · Promo' },
    title: { en: 'Custom Poultry Coop Service Promotion', id: 'Promo Jasa Pembuatan Kandang Ayam Custom' },
    deliverable: { en: '2-Slide Service Promotion Carousel', id: 'Carousel Promosi Jasa 2 Slide' },
    role: { en: 'Concept, Copywriting, Visual Design and AI-Assisted Elements', id: 'Konsep, Copywriting, Desain Visual & Elemen Berbantuan AI' },
    summary: {
      en: 'Eye-catching, slightly humorous hook tailored for niche local demand in Bali, transitioning smoothly to a zero-hassle consultation offer.',
      id: 'Visual pembuka yang mencuri perhatian dengan sentuhan humor ringan untuk pasar lokal Bali, berlanjut mulus ke ajakan konsultasi anti-ribet.',
    },
    coverImage: '/images/content/daker-kandang.webp',
    slideCount: 2,
    aspectHint: 'duo',
  },
  {
    id: 'daker-before-after',
    brand: 'PT. Daker Jaya Abadi',
    tag: { en: 'Single Post · Before-After', id: 'Single Post · Before-After' },
    title: { en: 'Interior Renovation Before–After Showcase', id: 'Showcase Before–After Renovasi Interior' },
    deliverable: { en: 'Single-Post Interior Renovation Before-After Showcase', id: 'Single Post Showcase Before-After Renovasi Interior' },
    role: { en: 'Concept, Copywriting and Visual Design', id: 'Konsep, Copywriting & Desain Visual' },
    summary: {
      en: 'Compact single-frame transformation visual answering homeowner renovation pain points with clear before/after proof and direct contractor contact details.',
      id: 'Visual transformasi dalam satu frame yang langsung menjawab kekhawatiran pemilik rumah lewat bukti before-after dan kontak kontraktor.',
    },
    coverImage: '/images/content/daker-before-after.webp',
    aspectHint: 'portrait',
  },
]

export const SHORT_VIDEOS: ShortVideoItem[] = [
  {
    id: 'reel-targhib',
    brand: 'Yayasan Tawakkal',
    title: 'Targhib Ramadhan',
    tag: { en: 'Event Recap', id: 'Rekap Acara' },
    content: {
      en: 'Highlight reel of Targhib Ramadhan 1447H keynote and stage moments.',
      id: 'Reel highlight kajian utama dan momen panggung Targhib Ramadhan 1447H.',
    },
    role: { en: 'Concept, Video Shooting, Video Editing', id: 'Konsep, Pengambilan Video, Editing Video' },
    thumbnail: '/images/video/reel-targhib.webp',
    url: 'https://q.me-qr.com/4fpn1v5q',
  },
  {
    id: 'reel-eid',
    brand: 'Yayasan Tawakkal',
    title: 'Eid Al-Fitr Greeting',
    tag: { en: 'Seasonal Campaign', id: 'Kampanye Musiman' },
    content: {
      en: 'Eid greeting video blending live-action footage and seasonal motion graphics.',
      id: 'Video ucapan Idul Fitri yang memadukan footage live-action dengan motion graphics.',
    },
    role: { en: 'Concept, Video Shooting, Video Editing & Motion Graphics', id: 'Konsep, Shooting, Editing & Motion Graphics' },
    thumbnail: '/images/video/reel-eid.webp',
    url: 'https://www.instagram.com/reel/DWHC1j0gco9/?knvt=bmhueTZud204cXpy',
  },
  {
    id: 'reel-pov',
    brand: 'Yayasan Tawakkal',
    title: 'School Activity POV',
    tag: { en: 'Trend / POV', id: 'Tren / POV' },
    content: {
      en: 'Relatable POV reel of student games designed for organic reach and shares.',
      id: 'Reel POV keseruan permainan siswa yang relatable untuk mendorong jangkauan organik.',
    },
    role: { en: 'Concept, Video Shooting, Video Editing', id: 'Konsep, Pengambilan Video, Editing Video' },
    thumbnail: '/images/video/reel-pov.webp',
    url: 'https://q.me-qr.com/i2uutira',
  },
  {
    id: 'reel-ppdb',
    brand: 'Yayasan Tawakkal',
    title: 'PPDB Admission',
    tag: { en: 'Promo Campaign', id: 'Kampanye Promo' },
    content: {
      en: 'Enrollment promo reel with registration info, QR access, and clear parent CTA.',
      id: 'Reel promosi pendaftaran siswa dengan informasi syarat, akses QR, dan CTA jelas.',
    },
    role: { en: 'Concept, Graphic Layout, Video Editing & Motion Graphics', id: 'Konsep, Layout Grafis, Editing & Motion Graphics' },
    thumbnail: '/images/video/reel-ppdb.webp',
    url: 'https://www.instagram.com/reel/DCYIixoRcp7/?jplx=MWMyemk3c2t2bDlrNw==',
  },
  {
    id: 'reel-daker-bedah',
    brand: 'PT. Daker Jaya Abadi',
    title: 'Daker Bedah Proyek',
    tag: { en: 'Educational Breakdown', id: 'Edukasi Proyek' },
    content: {
      en: 'Recurring educational segment reviewing real villa fence craftsmanship, materials, and practical design value.',
      id: 'Segmen edukasi berkala yang mengulas kualitas pengerjaan pagar vila, material, dan nilai desainnya.',
    },
    role: { en: 'Concept & Hook Script, Storyboarding, Callout Motion, Editing & AI-Assisted VO/SFX', id: 'Konsep & Skrip Hook, Storyboard, Callout Motion, Editing & VO/SFX AI' },
    thumbnail: '/images/video/reel-daker-bedah.webp',
    url: 'https://q.me-qr.com/x8qutcox',
  },
  {
    id: 'reel-daker-reno',
    brand: 'PT. Daker Jaya Abadi',
    title: 'Renovation Service Promo',
    tag: { en: 'Before-After & Promo', id: 'Before-After & Promo' },
    content: {
      en: 'Branded promotional reel addressing contractor selection pain points with direct WhatsApp & location CTA.',
      id: 'Reel promosi yang menjawab kendala memilih kontraktor dengan CTA langsung ke WhatsApp & lokasi.',
    },
    role: { en: 'Concept, Copywriting and Video Editing', id: 'Konsep, Copywriting & Editing Video' },
    thumbnail: '/images/video/reel-daker-reno.webp',
    url: 'https://q.me-qr.com/cbwofo53',
  },
]

export const LONG_VIDEO_SERIES: LongVideoSeries = {
  id: 'yt-fitrah-parenting',
  brand: 'Yayasan Tawakkal',
  title: 'Fitrah Parenting Series',
  tag: { en: '16:9 YouTube · Educational Series', id: 'YouTube 16:9 · Seri Edukasi' },
  content: {
    en: "Long-form YouTube parenting talkshow series exploring modern family challenges — from managing children's gadget dependency to understanding Gen Z through relatable storytelling and practical guidance.",
    id: 'Seri talkshow parenting berdurasi panjang di YouTube yang membahas tantangan keluarga modern — dari ketergantungan gawai anak hingga memahami Gen Z dengan pendekatan cerita yang dekat dan aplikatif.',
  },
  role: {
    en: 'End-to-End Production — Series Concept, On-Set Directing & Video Shooting, Video Editing & Pacing, and High-CTR Thumbnail Design',
    id: 'Produksi End-to-End — Konsep Seri, Directing & Shooting di Lokasi, Editing & Pacing, serta Desain Thumbnail High-CTR',
  },
  thumbnails: [
    { image: '/images/video/yt-fitrah-ep1.webp', label: 'Eps. 01 — Setan Gepeng Menghantui Anak' },
    { image: '/images/video/yt-fitrah-ep2.webp', label: 'Eps. 02 — Agak Laen Gen Z' },
  ],
  url: 'https://q.me-qr.com/6unw1adx',
}

export const AI_EXPLORATION_DATA = {
  engines: 'ChatGPT, Gemini AI (Gemini App, Google Flow & Google AI Studio)',
  finishing: 'Canva, Figma and CapCut',
  portraitSteps: [
    { step: '01', label: { en: 'Original Photo', id: 'Foto Asli' }, image: '/images/ai/portrait-step1.webp' },
    { step: '02', label: { en: 'Stylized Scene', id: 'Gaya Ilustrasi' }, image: '/images/ai/portrait-step2.webp' },
    { step: '03', label: { en: 'Clean Cutout', id: 'Cutout Karakter' }, image: '/images/ai/portrait-step3.webp' },
    { step: '04', label: { en: 'Brand Avatar', id: 'Avatar Brand' }, image: '/images/ai/portrait-step4.webp' },
  ] as AiPortraitStep[],
  stickersGrid: '/images/ai/stickers-grid.webp',
  stickersChat: '/images/ai/stickers-chat.webp',
  posterHariSantri: '/images/ai/poster-hari-santri.webp',
  musicArtwork: '/images/ai/music-last-boulevard.webp',
  musicUrl: 'https://q.me-qr.com/w41z14ky',
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2026',
    role: { en: 'Creative Lead & Content Designer (Freelance)', id: 'Creative Lead & Content Designer (Freelance)' },
    company: 'PT. Daker Jaya Abadi',
    highlight: {
      en: 'Directing construction brand storytelling across carousels, educational Reels ("Daker Bedah Proyek"), and AI-assisted promotional campaigns.',
      id: 'Mengarahkan storytelling brand konstruksi lewat carousel bedah proyek, Reels edukatif, dan kampanye promosi berbantuan AI.',
    },
  },
  {
    period: '2024 – 2026',
    role: { en: 'Social Media Manager & Content Designer', id: 'Social Media Manager & Content Designer' },
    company: 'Yayasan Tawakkal',
    highlight: {
      en: 'Led 5-account brand synchronization, modular Figma-to-Canva templates, educational comics, Reels, and YouTube parenting talkshow production.',
      id: 'Memimpin sinkronisasi brand 5 akun, sistem template Figma-ke-Canva, komik edukasi, Reels, hingga produksi talkshow YouTube.',
    },
  },
  {
    period: '2020 – 2022',
    role: { en: 'Social Media Designer (Freelance)', id: 'Social Media Designer (Freelance)' },
    company: "Pap's Gym",
    highlight: {
      en: 'Crafted human-centered storytelling carousels and soft-selling visual campaigns promoting inclusive fitness programs.',
      id: 'Merancang carousel storytelling yang humanis dan kampanye visual soft-selling untuk program kebugaran inklusif.',
    },
  },
  {
    period: '2020 – 2021',
    role: { en: 'UX Researcher (Internship)', id: 'UX Researcher (Magang)' },
    company: 'Kultara',
    highlight: {
      en: 'Conducted user interviews and insight synthesis that still shape my audience-first approach to content strategy today.',
      id: 'Melakukan riset pengguna dan sintesis insight yang menjadi fondasi pendekatan strategi konten berbasis audiens hingga sekarang.',
    },
  },
]
