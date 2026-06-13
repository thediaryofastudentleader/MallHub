// ============================================================
// Site Configuration — Digital Mall Hub
// ============================================================

// --- Site ---

export interface SiteConfig {
  language: string
  brandName: string
}

export const siteConfig: SiteConfig = {
  language: "en",
  brandName: "MALLHUB",
}

// --- Navigation ---

export interface NavigationConfig {
  menuLabel: string
  closeLabel: string
  fullscreenMenuLinks: { label: string; target: string }[]
  menuSideInfo: string[]
}

export const navigationConfig: NavigationConfig = {
  menuLabel: "MENU",
  closeLabel: "CLOSE",
  fullscreenMenuLinks: [
    { label: "THE ROOMS", target: "hero" },
    { label: "ABOUT", target: "consciousness" },
    { label: "E-LEARNING", target: "lighthouse" },
    { label: "ARCHIVE", target: "waves-gallery" },
    { label: "CINEMA", target: "waves-video" },
    { label: "CONNECT", target: "footer" },
  ],
  menuSideInfo: [
    "STUDENT TUCKSHOP",
    "E-LEARNING PLATFORM",
    "AGRICLASS AI SCHOOL",
    "VIRTUAL CINEMA",
    "DIGITAL MALL 2026",
  ],
}

// --- Hero Room Gallery ---

export interface RoomConfig {
  name: string
  className: string
  theme: "light" | "dark"
  images: {
    back: string[]
    left: string[]
    right: string[]
  }
}

export interface HeroConfig {
  mainTitle: string
  rooms: RoomConfig[]
  metaLines: string[]
}

export const heroConfig: HeroConfig = {
  mainTitle: "THE MALL",
  rooms: [
    {
      name: "Student Tuckshop",
      className: "room--waves",
      theme: "dark",
      images: {
        back: ["images/rooms/room1-back.jpg"],
        left: ["images/rooms/room1-left.jpg"],
        right: ["images/rooms/room1-right.jpg"],
      },
    },
    {
      name: "E-Learning",
      className: "room--monk",
      theme: "light",
      images: {
        back: ["images/rooms/room2-back.jpg"],
        left: ["images/rooms/room2-left.jpg"],
        right: ["images/rooms/room2-right.jpg"],
      },
    },
    {
      name: "Agriclass AI School",
      className: "room--lighthouse",
      theme: "dark",
      images: {
        back: ["images/rooms/room3-back.jpg"],
        left: ["images/rooms/room3-left.jpg"],
        right: ["images/rooms/room3-right.jpg"],
      },
    },
    {
      name: "Virtual Cinema",
      className: "room--orlando",
      theme: "light",
      images: {
        back: ["images/rooms/room4-back.jpg"],
        left: ["images/rooms/room4-left.jpg"],
        right: ["images/rooms/room4-right.jpg"],
      },
    },
  ],
  metaLines: [
    "A Connected Digital Ecosystem",
    "Education · Commerce · Entertainment",
    "One Hub — Endless Possibilities",
  ],
}

// --- Particle Sculpture ---

export interface ParticleConfig {
  sectionLabel: string
  title: string
  paragraphs: string[]
  quote: string
}

export const particleConfig: ParticleConfig = {
  sectionLabel: "02 / ABOUT",
  title: "Where Everything Connects",
  paragraphs: [
    "<strong>MallHub</strong> is your central gateway to a world of learning, commerce, and entertainment. Born from a vision to bring together the best of education and student life, this digital mall connects four unique destinations under one roof — each designed to inspire, engage, and empower students and lifelong learners alike.",
    "The <em>Student Tuckshop</em> fuels your day with curated snacks and essentials. Our <em>E-Learning</em> platform brings knowledge to your fingertips through carefully selected YouTube educational content. <em>Agriclass</em> represents the future of education — a private school where AI teachers guide students through agricultural science and beyond. And when the day winds down, our <em>Virtual Cinema</em> offers a non-commercial sanctuary for film lovers.",
    "Every room in this mall has been crafted with intention. Every connection serves a purpose. This is not just a collection of websites — it is a unified ecosystem where education meets entrepreneurship, where technology serves curiosity, and where every visitor finds something that speaks to them. As the principal of this digital institution, I welcome you to explore, learn, and grow with us.",
  ],
  quote: "The best way to predict the future is to create it — one student, one lesson, one connection at a time.",
}

// --- Lighthouse Video ---

export interface LighthouseVideoConfig {
  sectionLabel: string
  dataPoints: string[]
  description: string
  videoPath: string
}

export const lighthouseVideoConfig: LighthouseVideoConfig = {
  sectionLabel: "E-LEARNING",
  dataPoints: [
    "CURATED YOUTUBE PLAYLISTS · 500+ VIDEOS",
    "SUBJECTS: SCIENCE · MATH · ARTS · TECH",
    "FREE ACCESS · LEARN AT YOUR OWN PACE",
  ],
  description: "Knowledge is a journey. Every video is a stepping stone toward understanding.",
  videoPath: "videos/lighthouse.mp4",
}

// --- Waves Video ---

export interface WavesVideoConfig {
  sectionLabel: string
  title: string
  ctaText: string
  videoPath: string
}

export const wavesVideoConfig: WavesVideoConfig = {
  sectionLabel: "05 / VIRTUAL CINEMA",
  title: "Experience Cinema",
  ctaText: "ENTER THE THEATER",
  videoPath: "videos/waves.mp4",
}

// --- Image Gallery ---

export interface GalleryItem {
  src: string
  caption: string
  description: string
}

export interface GalleryConfig {
  sectionLabel: string
  sectionTitle: string
  items: GalleryItem[]
  lightboxCloseHint: string
}

export const galleryConfig: GalleryConfig = {
  sectionLabel: "04 / ARCHIVE",
  sectionTitle: "The Collection",
  items: [
    {
      src: "images/gallery/item1.jpg",
      caption: "Student Tuckshop",
      description: "The Student Tuckshop is the heartbeat of student life — a curated marketplace offering everything from healthy snacks and fresh beverages to school supplies. Designed with students in mind, it combines convenience with quality, ensuring every student has access to the essentials they need to fuel their day. The tuckshop operates as a social hub where students gather, connect, and recharge between classes.",
    },
    {
      src: "images/gallery/item2.jpg",
      caption: "E-Learning Platform",
      description: "Our E-Learning platform harnesses the power of YouTube's vast educational content, curating the best videos across science, mathematics, arts, and technology into structured learning paths. Students can learn at their own pace, revisit complex topics, and discover new interests. Every playlist is handpicked to ensure accuracy, engagement, and educational value — transforming screen time into learning time.",
    },
    {
      src: "images/gallery/item3.jpg",
      caption: "AI Teacher at Agriclass",
      description: "Agriclass represents the cutting edge of educational technology — a private school where AI-powered teachers deliver personalized instruction in agricultural science and related disciplines. Each AI educator adapts to individual student needs, providing real-time feedback and customized learning paths. The classroom becomes a laboratory of innovation where technology and education merge seamlessly.",
    },
    {
      src: "images/gallery/item4.jpg",
      caption: "Virtual Cinema Experience",
      description: "The Virtual Cinema is a non-commercial sanctuary for film enthusiasts. Designed as a communal space for movie lovers, it offers curated screenings of classic and contemporary films, documentaries, and educational content. Unlike commercial theaters, this space prioritizes the pure joy of cinema — creating an intimate, distraction-free environment where stories come to life on the screen.",
    },
    {
      src: "images/gallery/item5.jpg",
      caption: "Agricultural Science Lab",
      description: "The agricultural science laboratory at Agriclass is where theory meets practice. Students work with cutting-edge hydroponic systems, examine plant specimens under advanced microscopes, and conduct experiments that bridge traditional farming wisdom with modern biotechnology. This hands-on approach cultivates not just knowledge, but a deep appreciation for the science that feeds the world.",
    },
    {
      src: "images/gallery/item6.jpg",
      caption: "Private School Campus",
      description: "The Agriclass campus embodies the future of education — a modern architectural marvel where glass, steel, and greenery coexist in harmony. Designed as an open learning environment, the campus features collaborative spaces, technology-integrated classrooms, and sustainable design principles that reflect the agricultural values at the heart of the curriculum. It is a place where students feel inspired to learn, create, and lead.",
    },
    {
      src: "images/gallery/item7.jpg",
      caption: "YouTube Education",
      description: "YouTube has transformed from entertainment platform to the world's largest classroom. Our E-Learning curators meticulously select videos that combine expert knowledge with engaging presentation — from physics demonstrations to art history tours. Every piece of content is vetted for educational accuracy and pedagogical value, ensuring that learners receive nothing but the best instruction available online.",
    },
    {
      src: "images/gallery/item8.jpg",
      caption: "Healthy Student Snacks",
      description: "Nutrition fuels learning, and the Student Tuckshop takes this seriously. Our selection includes fresh fruit boxes, whole-grain sandwiches, natural juices, and nutrient-dense snacks designed to sustain energy throughout the school day. Every product is chosen with student wellbeing in mind — proving that convenience and health can go hand in hand.",
    },
    {
      src: "images/gallery/item9.jpg",
      caption: "Cinema Projector",
      description: "The cinema projector is both a technological marvel and a nostalgic symbol — its beam of light carrying stories through darkness to illuminate the screen. In our Virtual Cinema, this tradition continues in digital form, blending the warmth of classic film culture with the convenience of modern streaming. The projector reminds us that cinema is magic — the art of bringing dreams to light.",
    },
  ],
  lightboxCloseHint: "Press Esc or click outside to close",
}

// --- Footer ---

export interface FooterLinkColumn {
  heading: string
  links: string[]
}

export interface FooterConfig {
  linkColumns: FooterLinkColumn[]
  tickerWords: string[]
  copyright: string
}

export const footerConfig: FooterConfig = {
  linkColumns: [
    {
      heading: "THE VENTURES",
      links: [
        "Student Tuckshop",
        "E-Learning Platform",
        "Agriclass AI School",
        "Virtual Cinema",
      ],
    },
    {
      heading: "CONNECT",
      links: [
        "About MallHub",
        "Contact Us",
        "Join as Student",
        "Partner With Us",
      ],
    },
  ],
  tickerWords: [
    "TUCKSHOP",
    "LEARNING",
    "AGRCLASS",
    "CINEMA",
    "STUDENTS",
    "EDUCATION",
    "FUTURE",
    "CONNECT",
    "GROW",
    "INNOVATE",
  ],
  copyright: "© 2026 MallHub. All rights reserved.",
}
