import fs from "node:fs";
import path from "node:path";
import type { Lang } from "./i18n";

export type BlogPostMeta = {
  slug: string;
  slugTh?: string;
  title: { en: string; th: string };
  /** Optional shorter title used in <title> / OG / Twitter when the H1 title exceeds ~60 chars. Falls back to `title`. */
  metaTitle?: { en: string; th: string };
  /** Optional editorial eyebrow rendered above the H1 (e.g. "Aftercare Guide", "Style Guide"). */
  category?: { en: string; th: string };
  description: { en: string; th: string };
  /** Optional evocative subtitle rendered under the H1, separate from the SEO meta description. Falls back to `description`. */
  dek?: { en: string; th: string };
  /** When true, BlogPost.tsx auto-generates a HowTo JSON-LD schema from the post's H2 sections (procedural posts only). */
  howTo?: boolean;
  publishedAt: string;
  updatedAt: string;
  author: string;
  heroImage: string;
  heroImageAlt: { en: string; th: string };
  readingMinutes: number;
  tags: string[];
  faq: { en: Array<{ q: string; a: string }>; th: Array<{ q: string; a: string }> };
  /** Optional extra JSON-LD schema blocks rendered alongside the auto-generated Article/FAQ/Breadcrumb (e.g. ItemList, LocalBusiness for listicles). */
  extraSchemas?: { en?: Array<Record<string, unknown>>; th?: Array<Record<string, unknown>> };
};

// Shared entity-graph schemas. Referenced by every blog post via stable @id so
// Google + LLMs can connect Article → Person (Ying) → BeautySalon (My Lash House)
// as a coherent local-business entity. Keeping a single source of truth means
// updating Ying's bio or the studio's hours only needs to happen in one place.
export const PERSON_YING_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://mylashhouse.com/#ying",
  name: "Ying",
  alternateName: ["ครูหญิง", "Wanchanok Kaewdanklang", "วรรณชนก แก้วด่านกลาง"],
  jobTitle: "Certified Lash Artist & Founder",
  description:
    "Certified eyelash artist with 7+ years of experience and the founder of My Lash House, a private one-on-one lash studio in San Klang, Chiang Mai. Trained in classic, hybrid, volume, and mega-volume techniques; works exclusively with 100% handmade fans.",
  worksFor: { "@id": "https://mylashhouse.com/#business" },
  knowsLanguage: ["en", "th"],
  url: "https://mylashhouse.com/about",
  image: "https://mylashhouse.com/images/ying-lash-artist-hab-contest-2022.webp",
  sameAs: ["https://instagram.com/my_lash_house.cnx"],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Certificate of Professional Qualification: Eyelash Technician, Level 3",
    credentialCategory: "Professional Qualification",
    dateCreated: "2024-08-01",
    recognizedBy: {
      "@type": "Organization",
      name: "Thailand Professional Qualification Institute (Public Organization)",
      alternateName: "TPQI",
      url: "https://www.tpqi.go.th",
    },
  },
};

// NOTE: there is deliberately NO BeautySalon schema here. The root layout
// (src/app/layout.tsx) emits the one canonical BeautySalon block, with the
// aggregate rating, on every page. Components reference it via
// { "@id": "https://mylashhouse.com/#business" } only. Emitting a second copy
// puts two aggregate ratings on the page, and GSC then invalidates the Review
// snippet with "Review has multiple aggregate ratings".

// Single source of truth for all blog posts. Add new entries here.
// Newest posts first. Deploy note (2026-12-02): merging two PRs a minute apart let
// Railway finish the older deploy last and roll the site back; merge one PR, wait
// until it is live, then merge the next.
export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "volume-lash-extensions-chiang-mai",
    slugTh: "tor-khon-ta-volume",
    title: {
      en: "Volume Lash Extensions in Chiang Mai: Styles, Prices and Who They Suit (2026)",
      th: "ต่อขนตาวอลลุ่ม มีกี่แบบ ราคาเท่าไหร่ ขนตาทรงวอลลุ่มแบบไหนเหมาะกับคุณ (2026)",
    },
    metaTitle: {
      en: "Volume Lash Extensions Chiang Mai (2026 Menu Guide) | My Lash House",
      th: "ต่อขนตาวอลลุ่ม มีกี่แบบ ราคาเท่าไหร่ | My Lash House",
    },
    category: { en: "Style Guide", th: "คู่มือทรงขนตา" },
    dek: {
      en: "Four volume styles, four prices, one handmade fan at a time. How Classic, Light, Mega and Russian Volume differ, and which one suits you.",
      th: "วอลลุ่ม 4 แบบ 4 ราคา แฟนทำมือทุกพัด Classic, Light, Mega และ Russian Volume ต่างกันยังไง และแบบไหนเหมาะกับคุณ",
    },
    description: {
      en: "Volume lash extensions in Chiang Mai: the 4 volume styles at My Lash House (฿990 to ฿1,390), how they differ from classic and hybrid, and who each suits.",
      th: "ต่อขนตาวอลลุ่ม มีกี่แบบ ราคาเท่าไหร่ ต่างจากคลาสสิกยังไง ที่ My Lash House มี 4 แบบ ฿990 ถึง ฿1,390 แฟนทำมือทุกพัด พร้อมวิธีเลือกให้เหมาะกับตา",
    },
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    author: "Ying",
    heroImage: "/images/service-classic-volume.jpg",
    heroImageAlt: {
      en: "Classic volume lash extensions by Ying at My Lash House Chiang Mai",
      th: "ต่อขนตาทรง Classic Volume ผลงานครูหญิง My Lash House เชียงใหม่",
    },
    readingMinutes: 5,
    tags: ["volume lash extensions", "volume lashes", "ต่อขนตาวอลลุ่ม", "ต่อขนตาแบบวอลลุ่ม", "ขนตาทรงวอลลุ่ม", "chiang mai"],
    faq: {
      en: [
        { q: "What are volume lash extensions?", a: "A fan of several fine lashes placed on each natural lash. The lash line looks fuller and fluffier than a classic set, where each natural lash gets one extension." },
        { q: "How much are volume lashes in Chiang Mai?", a: "At My Lash House: Classic Volume ฿990, Light Volume ฿1,090, Mega Volume ฿1,190 and Russian Volume ฿1,390. Lower lashes are included, just ask. Color lashes are +฿150 to ฿300." },
        { q: "Which volume style should I choose?", a: "Light Volume for everyday wear, Classic Volume for refined fullness, Mega Volume for the most drama and Russian Volume for dense, luxurious fluff. Ying matches the style to your eye shape at the consultation." },
        { q: "Are your volume fans handmade?", a: "Yes. Every fan is made by hand during your appointment, which is why a volume set sits toward the longer end of the 1.5 to 2.5 hour full-set time." },
      ],
      th: [
        { q: "ต่อขนตาวอลลุ่มคืออะไร", a: "คือการต่อแฟนขนตาเส้นเล็กหลายเส้นลงบนขนตาจริงหนึ่งเส้น ขนตาดูแน่นและฟูกว่าคลาสสิก ที่ต่อขนตาหนึ่งเส้นบนขนตาจริงหนึ่งเส้น" },
        { q: "ต่อขนตาวอลลุ่มราคาเท่าไหร่", a: "ที่ My Lash House Classic Volume ฿990, Light Volume ฿1,090, Mega Volume ฿1,190 และ Russian Volume ฿1,390 ต่อขนตาล่างรวมในราคาเซต เพิ่มขนตาสี +฿150 ถึง ฿300" },
        { q: "ต่อขนตาแบบวอลลุ่ม แบบไหนดี", a: "ใส่ทำงานทุกวันเลือก Light Volume อยากฟูแต่เรียบหรูเลือก Classic Volume อยากจัดเต็มที่สุดเลือก Mega Volume อยากได้ฟูแน่นหรูหราเลือก Russian Volume ครูหญิงช่วยเลือกให้เข้ากับรูปตาตอนคุยก่อนต่อ" },
        { q: "แฟนวอลลุ่มทำมือไหม", a: "ทำมือทุกพัดค่ะ ครูหญิงทำแฟนสดระหว่างนัด วอลลุ่มจึงใช้เวลาอยู่ฝั่งยาวของ 1.5 ถึง 2.5 ชั่วโมง" },
      ],
    },
  },
  {
    slug: "lash-extension-appointment-time-chiang-mai",
    slugTh: "tor-khon-ta-chai-wela-nan-mai",
    title: {
      en: "How Long Does a Lash Extension Appointment Take? Chiang Mai Guide (2026)",
      th: "ต่อขนตาใช้เวลานานไหม กี่ชั่วโมง ขั้นตอนมีอะไรบ้าง (2026)",
    },
    metaTitle: {
      en: "Lash Extension Appointment Time Chiang Mai (2026) | My Lash House",
      th: "ต่อขนตาใช้เวลานานไหม กี่ชั่วโมง ขั้นตอนการต่อ | My Lash House",
    },
    category: { en: "First-Timer Guide", th: "คู่มือมือใหม่" },
    dek: {
      en: "About 1.5 to 2.5 hours for a full set. Where the time goes, step by step, and how to plan your day around it.",
      th: "เซตเต็มประมาณ 1.5 ถึง 2.5 ชั่วโมง เวลาหมดไปกับอะไรบ้าง ทีละขั้นตอน และควรเผื่อเวลายังไง",
    },
    description: {
      en: "How long a lash extension appointment takes in Chiang Mai: about 1.5 to 2.5 hours for a full set, less for a refill, the steps, and how to prepare.",
      th: "ต่อขนตาใช้เวลานานไหม เซตเต็มประมาณ 1.5 ถึง 2.5 ชั่วโมง เติมขนตาใช้เวลาน้อยกว่า ขั้นตอนการต่อมีอะไรบ้าง และเตรียมตัวยังไงก่อนไปร้าน",
    },
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    author: "Ying",
    heroImage: "/images/studio/my-lash-house-studio-interior-chiang-mai.webp",
    heroImageAlt: {
      en: "Inside My Lash House studio in Chiang Mai: the lash beds where you lie back for your appointment",
      th: "ภายในร้านต่อขนตา My Lash House เชียงใหม่ เตียงที่ลูกค้านอนระหว่างต่อขนตา",
    },
    readingMinutes: 4,
    tags: ["lash extension appointment time", "how long do lash extensions take", "ต่อขนตาใช้เวลานานไหม", "ต่อขนตากี่ชั่วโมง", "วิธีต่อขนตา", "chiang mai"],
    faq: {
      en: [
        { q: "How long does a lash extension appointment take?", a: "About 1.5 to 2.5 hours for a full set. Light styles like classic 1:1 sit at the shorter end; volume and wispy sets with handmade fans sit at the longer end. Ying confirms the timing before she starts." },
        { q: "How many minutes does a full set take?", a: "Roughly 90 to 150 minutes. A refill takes less. A full set finished in 30 to 45 minutes usually means fewer lashes or pre-made clusters." },
        { q: "What are the steps of a lash extension appointment?", a: "Consultation, cleansing, under-eye pads, mapping, application one lash at a time, a final check and brush, then aftercare advice. The application is most of the appointment." },
        { q: "How long does a lash refill take?", a: "Less than a full set, because only the gaps are filled. At My Lash House a refill is priced as a share of the full set, needs at least 30% of your lashes in place, and sets from other studios are welcome." },
      ],
      th: [
        { q: "ต่อขนตาใช้เวลานานไหม", a: "เซตเต็มใช้เวลาประมาณ 1.5 ถึง 2.5 ชั่วโมง ทรงเบาอย่างคลาสสิกเส้นต่อเส้นอยู่ฝั่งสั้น วอลลุ่มและสายฝอที่ใช้แฟนทำมืออยู่ฝั่งยาว ครูหญิงยืนยันเวลาก่อนเริ่มทุกครั้ง" },
        { q: "ต่อขนตากี่ชั่วโมง กี่นาที", a: "ประมาณ 1.5 ถึง 2.5 ชั่วโมง หรือ 90 ถึง 150 นาทีสำหรับเซตเต็ม เติมขนตาใช้เวลาน้อยกว่านั้น เซตเต็มที่เสร็จใน 30 ถึง 45 นาที มักหมายถึงจำนวนเส้นน้อยกว่าหรือใช้ช่อสำเร็จรูป" },
        { q: "ขั้นตอนการต่อขนตามีอะไรบ้าง", a: "คุยและเลือกทรง ทำความสะอาดขนตา แปะแผ่นใต้ตา วางทรง ต่อทีละเส้น เช็กและแปรงให้เข้าทรง แล้วฟังวิธีดูแลหลังต่อ ช่วงต่อทีละเส้นใช้เวลามากที่สุด" },
        { q: "เติมขนตาใช้เวลานานไหม", a: "น้อยกว่าเซตเต็ม เพราะเติมเฉพาะช่องที่หลุด ที่ My Lash House ค่าเติมคิดเป็นเปอร์เซ็นต์จากราคาเต็ม ต้องเหลือขนตาอย่างน้อย 30% และรับเติมเซตจากร้านอื่น" },
      ],
    },
  },
  {
    slug: "y-lash-extensions-chiang-mai",
    slugTh: "tor-khon-ta-kaen-y",
    title: {
      en: "Y Lash Extensions in Chiang Mai: What They Are, Price and Who They Suit (2026)",
      th: "ต่อขนตาแกน Y คืออะไร ต่างจากคลาสสิกยังไง ราคาเท่าไหร่ (2026)",
    },
    metaTitle: {
      en: "Y Lash Extensions Chiang Mai (2026 Guide, ฿590) | My Lash House",
      th: "ต่อขนตาแกน Y คืออะไร ราคา เหมาะกับใคร | My Lash House",
    },
    category: { en: "Style Guide", th: "คู่มือทรงขนตา" },
    dek: {
      en: "One extension per lash with a split, Y-shaped tip: fuller than classic, softer than volume, ฿590 a set.",
      th: "ขนตาปลายแยกเป็นตัว Y ต่อเส้นต่อเส้นแต่ดูเต็มกว่าคลาสสิก นุ่มกว่าวอลลุ่ม เซตละ ฿590",
    },
    description: {
      en: "Y lash extensions in Chiang Mai: what Y lashes are, how they compare to classic and volume, who they suit, and the price (฿590 at My Lash House).",
      th: "ต่อขนตาแกน Y คืออะไร ต่างจากคลาสสิกและวอลลุ่มยังไง เหมาะกับใคร อยู่ได้นานไหม ที่ My Lash House เซตละ ฿590",
    },
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-06",
    author: "Ying",
    heroImage: "/images/blog/y-lash-extensions-close-up-my-lash-house.webp",
    heroImageAlt: {
      en: "Y lash extensions close-up, real work by Ying at My Lash House Chiang Mai",
      th: "ต่อขนตาแกน Y ภาพใกล้ ผลงานครูหญิง My Lash House เชียงใหม่",
    },
    readingMinutes: 4,
    tags: ["y lash extensions", "y lashes", "ต่อขนตาแกน y", "ต่อขนตาตัว y", "ขนตาแกน y", "chiang mai"],
    faq: {
      en: [
        { q: "What are Y lashes?", a: "Extensions shaped like the letter Y: one base that splits into two fine tips. Each natural lash gets one extension, like classic, but the split tip makes the lash line look fuller." },
        { q: "How much are Y lashes in Chiang Mai?", a: "At My Lash House a full set of Y lashes is ฿590. Color lashes are +฿150 to ฿300 and lower lashes are included in the set price, just ask." },
        { q: "Y lashes or classic: which should I pick?", a: "Classic if you want a clean, mascara-like look. Y lashes if you want a little more fullness and texture for the same price. Both are ฿590 at My Lash House." },
        { q: "Are Y lashes and YY lashes the same?", a: "Studios use the names differently. The set on our menu is Y lashes. Send a photo of the look you want on WhatsApp or Instagram and Ying will tell you whether it is the set you are after." },
      ],
      th: [
        { q: "ต่อขนตาแกน Y คืออะไร", a: "คือขนตาที่ปลายแยกเป็นสองแฉกเหมือนตัว Y ต่อหนึ่งเส้นบนขนตาจริงหนึ่งเส้นเหมือนคลาสสิก แต่ปลายที่แยกทำให้ขนตาดูเต็มขึ้น" },
        { q: "ต่อขนตาแกน Y ราคาเท่าไหร่", a: "ที่ My Lash House เซตเต็ม ฿590 เพิ่มขนตาสี +฿150 ถึง ฿300 ต่อขนตาล่างรวมในราคาเซต บอกครูหญิงได้เลย" },
        { q: "ต่อขนตาตัว Y กับคลาสสิก ต่างกันยังไง", a: "คลาสสิกเรียบ คม เหมือนปัดมาสคาร่า แกน Y เต็มขึ้นและมีเท็กซ์เจอร์มากกว่าในราคาเท่ากัน ที่ My Lash House ทั้งคู่เซตละ ฿590" },
        { q: "ต่อขนตา YY กับแกน Y เหมือนกันไหม", a: "แต่ละร้านเรียกต่างกัน เมนูของร้านเราคือแกน Y ส่งรูปลุคที่อยากได้มาทางไอจีหรือ WhatsApp ครูหญิงบอกได้เลยว่าใช่เซตที่ต้องการไหม" },
      ],
    },
  },
  {
    slug: "lower-lash-extensions-chiang-mai",
    slugTh: "tor-khon-ta-lang",
    title: {
      en: "Lower Lash Extensions in Chiang Mai: Who They Suit and What to Expect (2026)",
      th: "ต่อขนตาล่าง ดีไหม เหมาะกับใคร อยู่ได้นานแค่ไหน (2026)",
    },
    metaTitle: {
      en: "Lower Lash Extensions Chiang Mai (2026 Guide) | My Lash House",
      th: "ต่อขนตาล่าง ดีไหม เหมาะกับใคร ราคา | My Lash House",
    },
    category: { en: "Style Guide", th: "คู่มือทรงขนตา" },
    dek: {
      en: "What lower lashes do for your eyes, who should skip them, how long they last, and why they cost nothing extra here.",
      th: "ต่อขนตาล่างช่วยอะไร ใครควรข้าม อยู่ได้นานแค่ไหน และทำไมที่ร้านเราไม่คิดเพิ่ม",
    },
    description: {
      en: "Lower lash extensions in Chiang Mai: who they suit, who should skip them, how long they last, aftercare, and why they are included in the set price.",
      th: "ต่อขนตาล่างดีไหม เหมาะกับใคร ข้อเสีย อยู่ได้กี่วัน ดูแลยังไง และราคาเท่าไหร่ ที่ My Lash House รวมในราคาเซต ไม่คิดเพิ่ม",
    },
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-14",
    author: "Ying",
    heroImage: "/images/service-natural.jpg",
    heroImageAlt: {
      en: "Natural Look lash extensions by My Lash House Chiang Mai",
      th: "ต่อขนตา Natural Look โดย My Lash House เชียงใหม่",
    },
    readingMinutes: 4,
    tags: ["lower lash extensions", "bottom lash extensions", "ต่อขนตาล่าง", "ขนตาล่าง", "chiang mai"],
    faq: {
      en: [
        { q: "What are lower lash extensions?", a: "Short, fine extensions placed one by one on your bottom lashes. They open the eye, balance a full upper set and replace lower mascara." },
        { q: "How long do lower lash extensions last?", a: "Shorter than upper lashes, because the lower lash line meets tears, skincare and friction all day. Most people top them up at their regular refill every 2 to 3 weeks." },
        { q: "Are lower lash extensions extra?", a: "Not at My Lash House. Lower lashes are included in the set price at no extra charge. Ask for them when you book." },
        { q: "Who should not get lower lash extensions?", a: "People with watery or sensitive eyes, a heavy under-eye skincare routine, or a habit of sleeping face down may find they shed too fast to be worth it." },
      ],
      th: [
        { q: "ต่อขนตาล่าง คืออะไร", a: "คือการต่อขนตาเส้นสั้นและบางทีละเส้นบนขนตาล่างจริง ช่วยให้ตาดูโตขึ้น บาลานซ์กับขนตาบน และไม่ต้องปัดมาสคาร่าล่าง" },
        { q: "ต่อขนตาล่าง อยู่ได้กี่วัน", a: "อยู่ได้สั้นกว่าขนตาบน เพราะโดนน้ำตา สกินแคร์ และการเสียดสีทั้งวัน ส่วนใหญ่เติมพร้อมรอบเติมขนตาบนทุก 2 ถึง 3 สัปดาห์" },
        { q: "ต่อขนตาล่าง ราคาเท่าไหร่", a: "ที่ My Lash House รวมอยู่ในราคาเซต ไม่คิดเพิ่ม บอกครูหญิงได้เลยตอนจองคิว" },
        { q: "ต่อขนตาล่าง มีข้อเสียไหม", a: "หลุดเร็วกว่าขนตาบน และไม่เหมาะกับคนตาแฉะ ใช้สกินแคร์ใต้ตาเนื้อเข้มข้น หรือนอนคว่ำ" },
      ],
    },
  },
  {
    slug: "lash-extension-prices-chiang-mai",
    slugTh: "tor-khon-ta-raka-tao-rai",
    title: {
      en: "How Much Are Lash Extensions in Chiang Mai? 2026 Price Guide",
      th: "ต่อขนตาราคาเท่าไหร่ ทำไมแต่ละร้านราคาไม่เท่ากัน (2026)",
    },
    metaTitle: {
      en: "Lash Extension Prices Chiang Mai (2026 Menu) | My Lash House",
      th: "ต่อขนตาราคาเท่าไหร่ ราคาต่อขนตาทุกแบบ 2026 | My Lash House",
    },
    category: { en: "Price Guide", th: "คู่มือราคา" },
    dek: {
      en: "Our full menu from ฿590 to ฿1,590, why one studio charges ฿299 and another ฿1,500, and what to ask before you book.",
      th: "เมนูเต็ม ฿590 ถึง ฿1,590 ทำไมร้านหนึ่ง 299 อีกร้าน 1,500 และควรถามอะไรก่อนจอง",
    },
    description: {
      en: "Lash extension prices in Chiang Mai: our full 2026 menu from ฿590 to ฿1,590, why prices vary between studios, refills, add-ons and what to ask first.",
      th: "ต่อขนตาราคาเท่าไหร่ เมนูเต็ม ฿590 ถึง ฿1,590 ทำไมแต่ละร้านราคาไม่เท่ากัน ต่อขนตากี่บาทถึงคุ้ม และค่าใช้จ่ายที่ควรถามก่อนจอง",
    },
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-01",
    author: "Ying",
    heroImage: "/images/service-hybrid.jpg",
    heroImageAlt: {
      en: "Hybrid lash extensions (฿990) by My Lash House Chiang Mai, one of ten sets on the menu",
      th: "ต่อขนตาไฮบริด (฿990) โดย My Lash House เชียงใหม่ หนึ่งในสิบเซตของเมนู",
    },
    readingMinutes: 5,
    tags: ["lash extension prices", "ต่อขนตา ราคา", "ราคาต่อขนตา", "ต่อขนตาราคาเท่าไหร่", "ต่อขนตากี่บาท", "chiang mai"],
    faq: {
      en: [
        {
          q: "How much are lash extensions in Chiang Mai?",
          a: "Prices range from a few hundred baht to well over a thousand. At My Lash House a full set costs ฿590 to ฿1,590, and the most booked style, Wispy Volume, is ฿1,490. The price is confirmed before we start.",
        },
        {
          q: "Are lower lashes extra?",
          a: "Not at My Lash House. Lower lashes are included in the set price at no extra charge; just ask when you book.",
        },
        {
          q: "Why are some lash extensions so cheap?",
          a: "Usually pre-made fans, a shorter appointment, or fewer lashes. Ask whether the fans are handmade, how long the set takes, and whether early shedding is fixed for free.",
        },
        {
          q: "How much is a lash refill?",
          a: "A refill is priced as a share of the full set price and needs at least 30% of your lashes still in place. We also refill sets from other studios. Message us on WhatsApp (+66 85 474 7314) for your exact price; we recommend a refill every 2 to 3 weeks.",
        },
        {
          q: "Can I walk in?",
          a: "No, My Lash House works by appointment only. Book on Instagram or WhatsApp.",
        },
      ],
      th: [
        {
          q: "ต่อขนตาราคาเท่าไหร่",
          a: "ในไทยมีตั้งแต่หลักร้อยไปจนถึงหลักพัน ที่ My Lash House เซตเต็มราคา ฿590 ถึง ฿1,590 ทรงที่จองเยอะสุดคือ Wispy Volume ฿1,490 ครูหญิงยืนยันราคาก่อนเริ่มทุกครั้ง",
        },
        {
          q: "ต่อขนตาล่างคิดเงินเพิ่มไหม",
          a: "ที่ My Lash House ไม่คิดเพิ่ม ขนตาล่างรวมในราคาเซต บอกครูหญิงได้เลยตอนจอง",
        },
        {
          q: "ทำไมต่อขนตาแต่ละร้านราคาไม่เท่ากัน",
          a: "ส่วนใหญ่มาจากพัดทำมือหรือสำเร็จรูป เวลาที่ใช้ต่อ ฝีมือช่าง วัสดุ และสิ่งที่รวมอยู่ในราคา เช่น ขนตาล่างหรือการรับประกันรีทัช",
        },
        {
          q: "ต่อขนตากี่บาทถึงจะคุ้ม",
          a: "ดูราคาต่อวันที่ขนตาสวย ไม่ใช่ราคาต่อครั้ง เซตที่ทำดีสวยเต็มที่ 2 ถึง 3 สัปดาห์ก่อนเติม เซตที่หลุดในสัปดาห์แรกจ่ายแพงกว่าต่อวันเสมอ",
        },
        {
          q: "เติมขนตาราคาเท่าไหร่",
          a: "คิดเป็นเปอร์เซ็นต์จากราคาเต็ม ต้องเหลือขนตาอย่างน้อย 30% รับเติมขนตาที่ต่อจากร้านอื่นด้วย ทักถามราคาที่แน่นอนทาง WhatsApp +66 85 474 7314 แนะนำเติมทุก 2 ถึง 3 สัปดาห์",
        },
      ],
    },
  },
  {
    slug: "wet-look-lash-extensions-chiang-mai",
    slugTh: "khon-ta-wet-look",
    title: {
      en: "Wet Look Lash Extensions in Chiang Mai: What They Are and Who They Suit (2026)",
      th: "ขนตา wet look คืออะไร ต่อขนตาทรงเวทลุคแบบไหนเหมาะกับคุณ (2026)",
    },
    metaTitle: {
      en: "Wet Look Lash Extensions Chiang Mai (2026 Guide) | My Lash House",
      th: "ขนตา wet look คืออะไร ต่อขนตาเวทลุค ราคา | My Lash House",
    },
    category: { en: "Style Guide", th: "คู่มือทรงขนตา" },
    dek: {
      en: "Sharp, glossy spikes with visible gaps. How wet look differs from volume, who it suits, and the three versions.",
      th: "เส้นรวบเป็นแท่งแหลม เงา คม เห็นช่องไฟ ต่างจากวอลุ่มยังไง เหมาะกับใคร และมีกี่แบบ",
    },
    description: {
      en: "Wet look lash extensions in Chiang Mai: glossy closed spikes vs regular volume, 3 versions, eye-shape tips, price ฿1,290, how long they last and aftercare.",
      th: "ขนตา wet look คืออะไร ต่างจากวอลุ่มยังไง มี 3 แบบ (ใส่ทุกวัน สายฝอ Wet Barbie) เหมาะกับรูปตาไหน ราคา ฿1,290 อยู่ได้นานไหม และวิธีดูแล",
    },
    publishedAt: "2026-10-17",
    updatedAt: "2026-10-17",
    author: "Ying",
    heroImage: "/images/service-wet-look.jpg",
    heroImageAlt: {
      en: "Wet look lash extensions with closed, glossy spikes, by My Lash House Chiang Mai",
      th: "ขนตาทรงเวทลุค เส้นรวบเป็นแท่งเงา โดย My Lash House เชียงใหม่",
    },
    readingMinutes: 6,
    tags: ["wet look lashes", "ขนตา wet look", "ขนตาเวทลุค", "ต่อขนตา wet look", "lash styles", "chiang mai"],
    faq: {
      en: [
        {
          q: "What are wet look lash extensions?",
          a: "Lash extensions where each handmade fan is closed into a sharp spike, giving a glossy, defined, just-wet look with visible gaps between spikes.",
        },
        {
          q: "How much are wet look lash extensions in Chiang Mai?",
          a: "Wet Look is ฿1,290 at My Lash House, with color lashes +฿150 to ฿300. The more dramatic Wet Barbie builds on Mega Volume. Price is confirmed before booking.",
        },
        {
          q: "How long do wet look lashes last?",
          a: "They look sharpest for about two weeks; a refill every 2 to 3 weeks keeps the spikes evenly spaced.",
        },
        {
          q: "Can I wear mascara with wet look lashes?",
          a: "Skip it. Mascara glues the spikes together and makes them hard to clean. The style already gives the defined, mascara-like finish.",
        },
      ],
      th: [
        {
          q: "ขนตา wet look คืออะไร",
          a: "ขนตาต่อที่รวบแฟนทำมือแต่ละช่อให้เป็นแท่งแหลม ได้ลุคเงา คม เหมือนขนตาเปียก และเห็นช่องไฟระหว่างแท่งชัด",
        },
        {
          q: "ต่อขนตาเวทลุค ราคาเท่าไหร่",
          a: "Wet Look ราคา ฿1,290 ที่ My Lash House เพิ่มขนตาสี +฿150 ถึง ฿300 ถ้าอยากได้ Wet Barbie จะใช้ฐาน Mega Volume ยืนยันราคาก่อนจองเสมอ",
        },
        {
          q: "ขนตา wet look อยู่ได้นานไหม",
          a: "ดูคมที่สุดประมาณ 2 สัปดาห์แรก แนะนำเติมทุก 2 ถึง 3 สัปดาห์ให้แท่งเรียงสวยสม่ำเสมอ",
        },
        {
          q: "ต่อขนตา wet look ทามาสคาร่าได้ไหม",
          a: "ไม่แนะนำ มาสคาร่าทำให้แท่งติดกันเป็นก้อนและล้างยาก ลุคนี้ให้ความคมแบบมาสคาร่าอยู่แล้ว",
        },
      ],
    },
  },
  {
    slug: "wispy-lash-extensions-chiang-mai",
    slugTh: "khon-ta-sai-for",
    title: {
      en: "Wispy Lash Extensions in Chiang Mai: The Western Glam Look, Explained (2026)",
      th: "ต่อขนตาสายฝอ: ทรงขนตาสายฝอแบบไหนเหมาะกับตาคุณ (2026)",
    },
    metaTitle: {
      en: "Wispy Lash Extensions Chiang Mai (2026 Guide) | My Lash House",
      th: "ต่อขนตาสายฝอ ทรงไหนสวย ราคาเท่าไหร่ | My Lash House",
    },
    category: { en: "Style Guide", th: "คู่มือทรงขนตา" },
    dek: {
      en: "Full, dark and spiky with a lifted corner. The four styles that get you the wispy look, and how to pick yours.",
      th: "ยาว เข้ม ฟู มีเส้นแหลมสลับ หางตายกนิด ๆ 4 ทรงที่ได้ลุคสายฝอ และวิธีเลือกให้เข้ากับตาคุณ",
    },
    description: {
      en: "Wispy lash extensions in Chiang Mai: what makes a set wispy, 4 styles from ฿990 to ฿1,490 (Wispy Volume is the bestseller), eye-shape tips and aftercare.",
      th: "ต่อขนตาสายฝอคืออะไร มี 4 แบบ ราคา ฿990 ถึง ฿1,490 (Wispy Volume ขายดีที่สุด) เลือกยังไงให้เข้ากับรูปตา อยู่ได้นานไหม และวิธีดูแล",
    },
    publishedAt: "2026-10-11",
    updatedAt: "2026-10-11",
    author: "Ying",
    heroImage: "/images/service-wispy.jpg",
    heroImageAlt: {
      en: "Wispy Volume lash extensions with alternating short and long spikes, by My Lash House Chiang Mai",
      th: "ต่อขนตาสายฝอทรง Wispy Volume เส้นสั้นยาวสลับ โดย My Lash House เชียงใหม่",
    },
    readingMinutes: 6,
    tags: ["wispy lashes", "ขนตาสายฝอ", "ต่อขนตาสายฝอ", "wispy volume", "lash styles", "chiang mai"],
    faq: {
      en: [
        {
          q: "What are wispy lash extensions?",
          a: "A lash set that mixes full volume fans with longer spikes placed at intervals, so the lash line reads short-long-short. The outer corner is usually lifted for a sharper eye. In Thai the look is called ขนตาสายฝอ.",
        },
        {
          q: "How much are wispy lash extensions in Chiang Mai?",
          a: "At My Lash House: Wispy Volume ฿1,490 (the bestseller), Wet Look ฿1,290, Mega Volume ฿1,190 and Hybrid ฿990, with color lashes +฿150 to ฿300. Price is confirmed before booking.",
        },
        {
          q: "How long do wispy lash extensions last?",
          a: "They look fullest for about two weeks; a refill every 2 to 3 weeks keeps the spikes neat. Heavier styles shed slightly faster, so daily cleansing and sleeping on your back matter more.",
        },
        {
          q: "Do wispy lashes suit monolids or hooded eyes?",
          a: "Yes, with mapping planned for the lid: a higher curl and lengths long enough to clear it. Ying designs this at consultation.",
        },
      ],
      th: [
        {
          q: "ขนตาสายฝอ คืออะไร",
          a: "ขนตาลุคสาวฝรั่ง ต่อแฟนวอลุ่มให้ฟูเต็ม แล้วแทรกเส้นแหลมที่ยาวกว่าเป็นช่วง ๆ ให้ขอบขนตาสั้นยาวสลับ หางตายกนิด ๆ ให้ตาดูคม",
        },
        {
          q: "ต่อขนตาสายฝอ ราคาเท่าไหร่",
          a: "ที่ My Lash House: Wispy Volume ฿1,490 (ขายดีที่สุด) Wet Look ฿1,290 Mega Volume ฿1,190 และ Hybrid ฿990 เพิ่มขนตาสี +฿150 ถึง ฿300 ยืนยันราคาก่อนจองเสมอ",
        },
        {
          q: "ต่อขนตาสายฝอ อยู่ได้นานไหม",
          a: "ดูเต็มที่สุดประมาณ 2 สัปดาห์แรก แนะนำเติมทุก 2 ถึง 3 สัปดาห์ ทรงที่หนักหลุดเร็วกว่านิดหน่อย จึงควรล้างทุกวันและนอนหงาย",
        },
        {
          q: "ตาชั้นเดียวต่อขนตาสายฝอได้ไหม",
          a: "ได้ค่ะ แค่ต้องออกแบบให้เคิร์ลงอนขึ้นและความยาวโผล่พ้นเปลือกตา ครูหญิงวางแผนให้ตอนปรึกษา",
        },
      ],
    },
  },
  {
    slug: "barbie-lash-extensions-chiang-mai",
    slugTh: "tor-khon-ta-barbie-chiang-mai",
    title: {
      en: "Barbie Lash Extensions in Chiang Mai: The Fluffy Doll Look (2026)",
      th: "ต่อขนตาทรงบาร์บี้ ฟูแน่น หางตาเชิด แบบไหนดี ราคาเท่าไหร่ (2026)",
    },
    metaTitle: {
      en: "Barbie Lash Extensions Chiang Mai: Style and Price (2026)",
      th: "ต่อขนตาทรงบาร์บี้ ฟูแน่น หางตาเชิด ราคา | My Lash House",
    },
    category: { en: "Style Guide", th: "คู่มือเลือกทรงขนตา" },
    dek: {
      en: "Built on our Wispy Volume set, then turned up: fuller, fluffier, a lifted outer corner and optional pink accents.",
      th: "ทำบนฐานสายฝอ แล้วเติมความปัง ฟูแน่นกว่า หางตาเชิดกว่า และเลือกแซมขนตาสีชมพูได้",
    },
    description: {
      en: "Barbie lash extensions in Chiang Mai: the full, fluffy doll look, how it differs from wispy, who it suits, price ฿1,490, how long it lasts and how to book.",
      th: "ต่อขนตาทรงบาร์บี้ คืออะไร ต่างจากสายฝอยังไง เหมาะกับใคร ราคา ฿1,490 อยู่ได้นานไหม และวิธีจองที่ My Lash House",
    },
    publishedAt: "2026-06-27",
    updatedAt: "2026-10-25",
    author: "Ying",
    heroImage: "/images/service-wispy.jpg",
    heroImageAlt: {
      en: "Barbie lash extensions at My Lash House Chiang Mai, a full and fluffy wispy volume set with a lifted outer corner, handmade fans by Ying",
      th: "ต่อขนตาทรงบาร์บี้ที่ My Lash House เชียงใหม่ เซตสายฝอฟูแน่น หางตาเชิด แฟนทำมือโดยครูหญิง",
    },
    readingMinutes: 3,
    tags: ["barbie lash", "ต่อขนตาทรงบาร์บี้", "ขนตาทรงบาร์บี้", "wispy volume", "ต่อขนตาสายฝอ", "chiang mai"],
    faq: {
      en: [
        {
          q: "What are Barbie lash extensions?",
          a: "A full, fluffy, doll-like lash look with a long, lifted outer corner. At My Lash House it is built on our Wispy Volume set, made denser at the base, with optional pink accent lashes. Ying adapts it to your eyes.",
        },
        {
          q: "How much are Barbie lash extensions in Chiang Mai?",
          a: "฿1,490 at My Lash House (Wispy Volume base), with color lashes +฿150 to ฿300. The price is confirmed before we start.",
        },
        {
          q: "What's the difference between Barbie and wispy lashes?",
          a: "Same direction, Barbie goes further: denser at the base, a longer and more lifted outer corner, and the option of pink accents. Wispy Volume is the more everyday version.",
        },
        {
          q: "How long do Barbie lashes last?",
          a: "A well-applied set looks its best for 2 to 3 weeks, then a refill brings back the fullness. Wash daily with an oil-free foam cleanser, because dense sets trap oil and makeup.",
        },
        {
          q: "Can I ask for a custom Barbie set?",
          a: "Yes. Send a photo of the look you like and a clear photo of your eyes. Ying can make it softer, bolder, longer or add color, and confirms the price before booking.",
        },
      ],
      th: [
        {
          q: "ต่อขนตาทรงบาร์บี้ คืออะไร",
          a: "ลุคขนตาฟูแน่นแบบตุ๊กตา หางตายาวเชิด ที่ My Lash House ทำบนฐานสายฝอ (Wispy Volume) เพิ่มความฟูที่โคน และเลือกแซมขนตาสีชมพูได้ ครูหญิงปรับให้เข้ากับตาแต่ละคน",
        },
        {
          q: "ต่อขนตาทรงบาร์บี้ ราคาเท่าไหร่",
          a: "฿1,490 ที่ My Lash House (ฐาน Wispy Volume) เพิ่มขนตาสี +฿150 ถึง ฿300 แจ้งราคาก่อนเริ่มทำทุกครั้ง",
        },
        {
          q: "ขนตาทรงบาร์บี้ ต่างจากสายฝอยังไง",
          a: "ทิศทางเดียวกัน แต่บาร์บี้ไปสุดกว่า ฟูแน่นกว่าที่โคน หางตายาวและเชิดกว่า และแซมสีชมพูได้ สายฝอเป็นเวอร์ชันที่ใส่ทุกวันง่ายกว่า",
        },
        {
          q: "ขนตาทรงบาร์บี้ อยู่ได้นานไหม",
          a: "เซตที่ต่อดีอยู่สวย 2 ถึง 3 สัปดาห์ แล้วเติมขนตาให้กลับมาฟูเต็ม ควรล้างขนตาทุกวันด้วยโฟมไร้น้ำมัน เพราะเซตแน่นดักคราบได้ง่าย",
        },
        {
          q: "ขอปรับทรงบาร์บี้ตามที่ชอบได้ไหม",
          a: "ได้ ส่งรูปลุคที่ชอบกับรูปตาตัวเองชัด ๆ มาทางแชท ครูหญิงปรับให้เบาลง ปังขึ้น ยาวขึ้น หรือแซมสีได้ และแจ้งราคาก่อนจอง",
        },
      ],
    },
  },
  {
    slug: "lash-extension-downsides-honest-guide",
    slugTh: "tor-khon-ta-khor-sia",
    title: {
      en: "The Real Downsides of Lash Extensions: An Honest Guide from a Chiang Mai Lash Artist",
      th: "ข้อเสียของต่อขนตา ที่ช่างมืออาชีพไม่ปกปิด และวิธีที่เรารับมือ",
    },
    metaTitle: {
      en: "The Real Downsides of Lash Extensions (Honest Guide) | My Lash House",
      th: "ต่อขนตา ข้อเสีย และวิธีแก้ | คู่มือจริงจากช่างมืออาชีพ",
    },
    category: { en: "Honest Guide", th: "คู่มือซื่อสัตย์" },
    dek: {
      en: "Five real trade-offs, three common myths, and how a careful artist mitigates every one of them.",
      th: "5 การแลกจริง 3 ความเข้าใจผิดที่พบบ่อย และวิธีที่ช่างระมัดระวังรับมือทุกข้อ",
    },
    description: {
      en: "The real downsides of lash extensions, plus 3 myths that aren't downsides at all. An honest guide from a certified Chiang Mai lash artist with 7+ years.",
      th: "ข้อเสียจริงของต่อขนตา (และ 3 ความเข้าใจผิดที่ไม่ใช่ข้อเสียจริง) จากช่างที่มีใบรับรอง 7+ ปี ซื่อสัตย์ ไม่ขายเกินจริง",
    },
    publishedAt: "2026-06-27",
    updatedAt: "2026-09-24",
    author: "Ying",
    heroImage: "/images/service-classic.jpg",
    heroImageAlt: {
      en: "Close-up of a well-mapped Classic lash set at My Lash House Chiang Mai, illustrating properly applied extensions that don't damage natural lashes",
      th: "ภาพระยะใกล้ของเซตขนตาคลาสสิกที่ mapping ดีที่ My Lash House เชียงใหม่ แสดงการต่อขนตาถูกต้องที่ไม่ทำลายขนตาจริง",
    },
    readingMinutes: 9,
    tags: ["lash extensions", "downsides", "ต่อขนตา ข้อเสีย", "chiang mai", "honest guide", "safety"],
    faq: {
      en: [
        {
          q: "Do lash extensions damage natural lashes?",
          a: "Properly applied extensions don't damage natural lashes. Damage comes from three specific things: oversized fans on weak natural lashes, poor isolation that lets two natural lashes glue together, or rough at-home removal. All three are preventable with a careful, certified artist.",
        },
        {
          q: "Can I be allergic to lash extension glue?",
          a: "About 2% of clients have some level of reaction to the cyanoacrylate adhesive. Patch testing 48 hours before your first appointment catches most sensitivities. Alternative low-fume glues are available for mild sensitivities. For severe reactions, a lash lift (no cyanoacrylate exposure) is usually the better option.",
        },
        {
          q: "Can I wash my face normally with lash extensions?",
          a: "After the first 2 hours, yes, the fast-cure adhesive sets quickly. Use water-based cleansers only, no oil cleansers, cleansing balms, or micellar water, which dissolve the adhesive bond. Pat dry with a lint-free cloth; never rub.",
        },
        {
          q: "How much do lash extensions cost per month?",
          a: "At refill cadence (every 2 to 3 weeks) plus a full set every 6 to 12 months, expect roughly ฿15,000 to ฿30,000 per year at Chiang Mai pricing. Style choice affects the number significantly, lighter styles like Classic 1:1 need less frequent refills than Mega Volume.",
        },
        {
          q: "Why did my lash extensions fall out so fast?",
          a: "Three most common causes: oil-based products near the eyes (biggest single factor), sleeping face-down or on the side that shed faster, and cheap glue that broke down in Chiang Mai humidity. Application issues show up in the first 3 days; aftercare issues show across the whole set lifespan.",
        },
        {
          q: "How do I choose a good lash extension salon?",
          a: "Ask three questions: are the fans handmade or premade, is isolation done one natural lash at a time, and what's the retouch or damage policy. If a salon can't or won't answer clearly, that itself is information.",
        },
      ],
      th: [
        {
          q: "ต่อขนตา ทำลายขนตาจริงไหม",
          a: "ขนตาที่ต่อถูกต้องไม่ทำลายขนตาจริง ความเสียหายมาจาก 3 อย่างเฉพาะ คือ แฟนใหญ่เกินไปบนขนตาจริงที่บอบบาง การแยกขนไม่ดีจนติดสองเส้นเข้าด้วยกัน หรือการถอดเองที่บ้านแบบรุนแรง ทั้งสามป้องกันได้ด้วยการเลือกช่างที่ระมัดระวังและมีใบรับรอง",
        },
        {
          q: "ต่อขนตา แพ้กาวได้ไหม",
          a: "ประมาณ 2% ของลูกค้ามีปฏิกิริยาต่อกาว cyanoacrylate ในระดับใดระดับหนึ่ง Patch test 48 ชั่วโมงก่อนนัดแรกจับได้ส่วนใหญ่ของความไว มีกาวสูตรกลิ่นเบาสำรองสำหรับความไวเล็กน้อย สำหรับปฏิกิริยารุนแรง ลิฟติ้งขนตา (ไม่มีการสัมผัส cyanoacrylate) มักเป็นตัวเลือกที่ดีกว่า",
        },
        {
          q: "ต่อขนตา ล้างหน้าได้ปกติไหม",
          a: "หลัง 2 ชั่วโมงแรกได้เลย กาว fast-cure ที่ร้านใช้เซตตัวเร็ว ใช้เฉพาะคลีนเซอร์สูตรน้ำ ไม่ใช่ออยล์คลีนเซอร์ คลีนซิ่งบาล์ม หรือน้ำ micellar ที่ละลายบอนด์กาว ซับด้วยผ้าไม่มีขุย ไม่ถู",
        },
        {
          q: "ต่อขนตา ค่าใช้จ่ายต่อเดือนเท่าไหร่",
          a: "รอบการเติม (ทุก 2 ถึง 3 สัปดาห์) บวกเซตเต็มทุก 6 ถึง 12 เดือน ประมาณ ฿15,000 ถึง ฿30,000 ต่อปีในราคาเชียงใหม่ การเลือกทรงมีผลต่อตัวเลขมาก ทรงเบาอย่าง Classic 1:1 ต้องการเติมน้อยกว่า Mega Volume",
        },
        {
          q: "ต่อขนตา หลุดเร็ว ทำไม",
          a: "3 สาเหตุที่พบบ่อยที่สุด ผลิตภัณฑ์น้ำมันรอบตา (ปัจจัยเดี่ยวใหญ่ที่สุด) นอนคว่ำหรือนอนทับด้านที่หลุดเร็ว และกาวถูกที่พังในความชื้นเชียงใหม่ ปัญหาการต่อแสดงใน 3 วันแรก ปัญหาการดูแลแสดงตลอดอายุเซต",
        },
        {
          q: "เลือกร้านต่อขนตาที่ดียังไง",
          a: "ถาม 3 คำถาม แฟนทำมือหรือสำเร็จรูป การแยกขนทำทีละเส้นไหม และนโยบายรีทัชหรือความเสียหายเป็นอย่างไร ถ้าร้านตอบไม่ได้หรือไม่ยอมตอบชัดเจน นั่นเองก็คือข้อมูล",
        },
      ],
    },
  },
  {
    slug: "lash-extension-aftercare-chiang-mai",
    slugTh: "withi-doolae-khonta-lang-tor",
    title: {
      en: "Lash Extension Aftercare: Day 1, Week 1 and Every Day After (Chiang Mai 2026)",
      th: "วิธีดูแลขนตาหลังต่อ ให้อยู่ได้นาน 4 ถึง 5 สัปดาห์ คู่มือวันต่อวันจากช่างมืออาชีพ",
    },
    metaTitle: {
      en: "Lash Extension Aftercare Chiang Mai: Day 1, Week 1, Daily Routine",
      th: "วิธีดูแลขนตาหลังต่อ ให้อยู่ได้นาน | My Lash House",
    },
    category: { en: "Aftercare Guide", th: "คู่มือดูแลหลังต่อ" },
    description: {
      en: "Lash extension aftercare from a Chiang Mai lash artist: the 2-hour dry rule, day-one limits, safe cleansers, daily cleaning, sleep, flying and what to buy.",
      th: "คู่มือดูแลขนตาต่อแบบวันต่อวันจากช่างมืออาชีพ 7+ ปี กฎวันแรก กฎประจำวัน สิ่งที่ต้องเลี่ยง ท่านอน และรับประกันรีทัช 3 วันครอบคลุมอะไร",
    },
    dek: {
      en: "Master the three rules that decide whether your set lasts 4 days or 4 weeks.",
      th: "ทำตาม 3 กฎที่จะตัดสินว่าเซตของคุณจะอยู่ 4 วัน หรือ 4 สัปดาห์",
    },
    howTo: true,
    publishedAt: "2026-06-26",
    updatedAt: "2026-10-24",
    author: "Ying",
    heroImage: "/images/service-light-volume.jpg",
    heroImageAlt: {
      en: "Close-up of a well-maintained Light Volume lash set by My Lash House Chiang Mai, illustrating the day-by-day aftercare routine that gets a full 3 to 4 weeks of retention",
      th: "ภาพระยะใกล้ของเซต Light Volume ที่ดูแลถูกวิธี โดย My Lash House เชียงใหม่ แสดงการดูแลแบบวันต่อวันที่ทำให้เซตอยู่ครบ 3 ถึง 4 สัปดาห์",
    },
    readingMinutes: 7,
    tags: ["lash extensions", "aftercare", "retention", "lash care", "chiang mai", "วิธีดูแลขนตาหลังต่อ"],
    faq: {
      en: [
        {
          q: "How many days do I have to keep my lash extensions dry after the appointment?",
          a: "Just 2 hours for plain water, My Lash House uses a fast-cure adhesive (salons on standard glue require 24 to 48 hours). For the first 24 hours, still skip swimming, steam, saunas, and heavy exercise while the bond reaches full strength.",
        },
        {
          q: "Which cleansers are safe to use with lash extensions?",
          a: "Water-based foaming cleansers and gel cleansers labeled 'oil-free'. The dedicated lash shampoo sent home from the appointment is the safest option for daily lash-line cleaning. Avoid oil cleansers, cleansing balms, micellar water, and makeup remover wipes, all of them shorten retention.",
        },
        {
          q: "Why are my lash extensions falling out fast?",
          a: "Three common causes, in order: oil-based products near the eye area (the biggest single factor), sleeping face-down or on the side that's shedding faster, and rubbing the eyes when sleepy or itchy. Application issues show up in the first three days; aftercare issues show up across the full set lifespan.",
        },
        {
          q: "Can I use an eyelash curler with lash extensions?",
          a: "No. Eyelash curlers bend the extensions out of shape and crack the adhesive bond at the base. The extensions themselves are pre-curled to the curl level chosen at your appointment (J, B, C, D, or L), that curl holds for the life of the set without any additional shaping.",
        },
        {
          q: "Can I sleep on my side with lash extensions?",
          a: "Yes, but the side you sleep on will shed faster than the opposite side, and the asymmetry becomes visible by week 3. Back sleeping retains best. If side sleeping is unavoidable, a silk pillowcase reduces friction and extends retention by an estimated 20–30%.",
        },
        {
          q: "How often should I get my lash extensions refilled?",
          a: "Every 2–3 weeks for fuller styles, 3–4 weeks for lighter styles (Classic 1:1, Light Volume). The sweet spot is when about 40–60% of the original set remains, enough for the artist to map cleanly into the existing shape. If it's been 4+ weeks, a fresh full set is usually the better call.",
        },
        {
          q: "Can I wear mascara with lash extensions?",
          a: "Mascara isn't necessary, the extensions already provide the mascara effect. If you absolutely need mascara for a specific event, use only water-based, lash-extension-safe formulas and apply to the tips, never the roots. Waterproof mascara is off-limits entirely because it requires oil-based remover.",
        },
      ],
      th: [
        {
          q: "ต่อขนตามาห้ามโดนน้ำกี่วัน?",
          a: "แค่ 2 ชั่วโมงสำหรับน้ำเปล่า เพราะ My Lash House ใช้กาวสูตร fast-cure (ร้านที่ใช้กาวทั่วไปต้องรอ 24 ถึง 48 ชั่วโมง) แต่ใน 24 ชั่วโมงแรกยังห้ามว่ายน้ำ ไอน้ำ ซาวน่า และออกกำลังกายหนัก ระหว่างที่บอนด์แข็งเต็มกำลัง",
        },
        {
          q: "ใช้คลีนเซอร์ตัวไหนได้บ้าง?",
          a: "คลีนเซอร์โฟมสูตรน้ำและเจลคลีนเซอร์ที่ระบุ 'oil-free' แชมพูล้างขนตาที่ทางร้านให้ติดมือไปคือตัวเลือกที่ปลอดภัยที่สุดสำหรับทำความสะอาดขอบขนตาประจำวัน หลีกเลี่ยงออยล์คลีนเซอร์ คลีนซิ่งบาล์ม น้ำ micellar และทิชชูเช็ดเครื่องสำอาง ทุกตัวลดอายุการคงทน",
        },
        {
          q: "ทำไมขนตาที่ต่อหลุดเร็ว?",
          a: "3 สาเหตุที่พบบ่อยที่สุด เรียงตามลำดับ: ผลิตภัณฑ์น้ำมันรอบดวงตา (ปัจจัยเดี่ยวใหญ่ที่สุด) นอนคว่ำหรือนอนทับด้านที่หลุดเร็วกว่า และขยี้ตาเวลาง่วงหรือคัน ปัญหาการต่อแสดงในช่วง 3 วันแรก ปัญหาการดูแลแสดงตลอดอายุเซต",
        },
        {
          q: "ใช้ที่ดัดขนตาได้ไหม?",
          a: "ไม่ได้ ที่ดัดขนตาดัดเอ็กซ์เทนชันให้เสียทรงและทำให้บอนด์กาวที่โคนแตก เอ็กซ์เทนชันเองมีเคิร์ลตามระดับที่เลือกในวันนัด (J, B, C, D หรือ L) เคิร์ลนั้นคงอยู่ตลอดอายุเซตโดยไม่ต้องการการดัดเพิ่ม",
        },
        {
          q: "นอนตะแคงได้ไหม?",
          a: "ได้ แต่ด้านที่นอนทับจะหลุดเร็วกว่าอีกด้าน และความไม่สมมาตรเห็นได้พอเข้าสัปดาห์ที่ 3 นอนหงายคงทนดีที่สุด ถ้าหลีกเลี่ยงการนอนตะแคงไม่ได้ ปลอกหมอนผ้าไหมลดแรงเสียดทานและยืดการคงทนประมาณ 20–30%",
        },
        {
          q: "ต้องเติมขนตาบ่อยแค่ไหน?",
          a: "ทุก 2–3 สัปดาห์สำหรับทรงหนา 3–4 สัปดาห์สำหรับทรงเบา (Classic 1:1, Light Volume) ช่วงที่เหมาะที่สุดคือเมื่อเซตเดิมเหลือประมาณ 40–60% พอให้ช่างแมพทับลงในรูปเดิม ถ้าทิ้งนาน 4+ สัปดาห์ ต่อเซตใหม่มักเป็นทางเลือกที่ดีกว่า",
        },
        {
          q: "ใส่มาสคาร่าได้ไหม?",
          a: "มาสคาร่าไม่จำเป็น เอ็กซ์เทนชันให้เอฟเฟกต์มาสคาร่าอยู่แล้ว ถ้าจำเป็นต้องใช้มาสคาร่าในงานเฉพาะ ใช้เฉพาะสูตรน้ำที่ใช้กับขนตาต่อได้ ทาเฉพาะปลาย ห้ามแตะโคน มาสคาร่ากันน้ำห้ามใช้เด็ดขาดเพราะต้องใช้รีมูฟเวอร์สูตรน้ำมัน",
        },
      ],
    },
  },
  {
    slug: "natural-lash-extensions-chiang-mai",
    slugTh: "tor-khon-ta-baeb-thammachat",
    title: {
      en: "Natural Lash Extensions in Chiang Mai, A Guide for Office Wear, Brides, and Anyone Who Wants \"Better Natural\"",
      th: "ต่อขนตาแบบธรรมชาติ แบบไหนดี สวยเหมือนไม่ได้ต่อ (2026)",
    },
    metaTitle: {
      en: "Natural Lash Extensions Chiang Mai: Classic 1:1 vs Light Volume (2026)",
      th: "ต่อขนตาแบบธรรมชาติ เส้นต่อเส้น แบบไหนดี ราคา | My Lash House",
    },
    category: { en: "Style Guide", th: "คู่มือเลือกทรงขนตา" },
    dek: {
      en: "Sometimes you want lashes that read as 'just better natural.' Here's how Ying maps the four lightest styles on the menu.",
      th: "เส้นต่อเส้นหรือวอลลุ่มเบา 4 ทรงที่ดูเหมือนขนตาตัวเอง พร้อมราคาและวิธีเลือกให้เข้ากับขนตาจริง",
    },
    description: {
      en: "Natural lash extensions in Chiang Mai: Classic 1:1, Natural Look, Light Volume and Hybrid compared, prices from ฿590, and who each style suits best.",
      th: "ต่อขนตาแบบธรรมชาติคืออะไร เส้นต่อเส้น (Classic 1:1) ต่างจาก Hybrid และ Light Volume ยังไง 4 ทรงสวยเหมือนไม่ได้ต่อ ราคาเริ่ม ฿590 อยู่ได้ 3 ถึง 4 สัปดาห์",
    },
    publishedAt: "2026-06-26",
    updatedAt: "2026-10-24",
    author: "Ying",
    heroImage: "/images/service-natural.jpg",
    heroImageAlt: {
      en: "Close-up of a natural-style lash extension set by My Lash House Chiang Mai, light, daily-wear lashes designed to look like better natural lashes",
      th: "ภาพระยะใกล้ของขนตาต่อทรงธรรมชาติ โดย My Lash House เชียงใหม่ เซตเบาใส่ทุกวัน ออกแบบให้ดูเหมือนขนตาธรรมชาติที่ดีขึ้น",
    },
    readingMinutes: 8,
    tags: ["lash extensions", "natural lashes", "classic 1:1", "office", "brides", "chiang mai", "ต่อขนตาแบบธรรมชาติ", "ต่อขนตาเส้นต่อเส้น", "ต่อขนตาธรรมชาติ"],
    faq: {
      en: [
        {
          q: "What are classic (1:1) lash extensions?",
          a: "Classic 1:1 means one extension on each natural lash: no fans, no added density, just length and definition, like mascara that stays on. It is the most natural style on the menu, ฿590 at My Lash House.",
        },
        {
          q: "Do natural lash extensions actually look like 'just my own lashes'?",
          a: "Yes, when the curl, length, and density are calibrated to your own lashes. Classic 1:1 is the most natural style on the menu and looks indistinguishable from good genetic lashes. Natural Look and Light Volume are slightly fuller but still read as 'better natural' rather than styled.",
        },
        {
          q: "How long do natural lash extensions last?",
          a: "3–4 weeks before you'll want a refill, the same as other extension styles. Retention depends on aftercare more than style choice, water before the adhesive sets (the first 2 hours) and oil-based products near the eyes are the two biggest shorteners.",
        },
        {
          q: "How much do natural lash extensions cost at My Lash House?",
          a: "Classic 1:1 is ฿590, Natural Look is ฿790, Hybrid is ฿990, and Light Volume is ฿1,090. The full menu and add-ons (color lashes; lash lift and tint coming soon) are on the pricing page.",
        },
        {
          q: "Which natural style looks the most natural?",
          a: "Classic 1:1 is the most natural, one extension per natural lash, no density change, just length and definition. Natural Look is slightly fuller for clients who want a bit more presence in photos. Light Volume is the lightest of the volume family and adds fluffy softness without going dramatic.",
        },
        {
          q: "Can I wear natural lash extensions to work?",
          a: "Yes, natural-family styles are specifically designed for daily and professional wear. Classic 1:1 and Natural Look are the most-booked styles by office workers, teachers, healthcare professionals, and women in client-facing roles.",
        },
        {
          q: "Do I need a lash lift or tint before getting natural extensions?",
          a: "No. Ying checks your natural lash angle and condition at consultation and picks the curl and length that suit them, so very straight lashes still get a lifted look from the extensions themselves.",
        },
      ],
      th: [
        {
          q: "ต่อขนตาเส้นต่อเส้น คืออะไร?",
          a: "ต่อขนตาเส้นต่อเส้น (Classic 1:1) คือการติดขนตาเส้นใหม่ 1 เส้นบนขนตาจริง 1 เส้น ไม่มีพัด ไม่เพิ่มความฟู ได้ความยาวและความชัดเหมือนปัดมาสคาร่า เป็นทรงที่ดูธรรมชาติที่สุดในเมนู ราคา ฿590 ที่ My Lash House",
        },
        {
          q: "ต่อขนตาแบบธรรมชาติ ดูเหมือนไม่ได้ต่อจริงไหม?",
          a: "ใช่ เมื่อเคิร์ล ความยาว และความหนาปรับให้พอดีกับขนตาตัวเอง Classic 1:1 เป็นทรงที่ธรรมชาติที่สุดในเมนูและดูแยกไม่ออกจากขนตาพันธุกรรมดี Natural Look และ Light Volume ฟูขึ้นนิดหน่อยแต่ยังดู 'ธรรมชาติแบบดีขึ้น' ไม่ใช่ผ่านการสไตล์",
        },
        {
          q: "ต่อขนตาแบบธรรมชาติ อยู่ได้นานไหม?",
          a: "3–4 สัปดาห์ก่อนต้องเติม เหมือนทรงต่อขนตาแบบอื่น การคงทนขึ้นกับการดูแลมากกว่าการเลือกทรง การโดนน้ำก่อนกาวเซตตัว (2 ชั่วโมงแรก) และผลิตภัณฑ์น้ำมันรอบดวงตาเป็น 2 ตัวที่ตัดอายุเซตมากที่สุด",
        },
        {
          q: "ต่อขนตาแบบธรรมชาติ ราคาเท่าไหร่ที่ My Lash House?",
          a: "Classic 1:1 ฿590, Natural Look ฿790, Hybrid ฿990 และ Light Volume ฿1,090 เมนูเต็มและ add-on (ขนตาสี ส่วนลิฟติ้งและย้อมขนตาเร็ว ๆ นี้) อยู่ที่หน้าราคา",
        },
        {
          q: "ทรงไหนคือธรรมชาติที่สุด?",
          a: "Classic 1:1 ธรรมชาติที่สุด ติดเอ็กซ์เทนชัน 1 เส้นต่อขนตาจริง 1 เส้น ไม่เพิ่มความหนา แค่เพิ่มความยาวและความชัด Natural Look ฟูขึ้นเล็กน้อยสำหรับลูกค้าที่อยากได้ความเด่นในรูปมากขึ้น Light Volume เบาที่สุดในกลุ่ม volume เพิ่มความนุ่มฟูโดยไม่ดราม่า",
        },
        {
          q: "ต่อขนตาแบบธรรมชาติ ใส่ทำงานได้ไหม?",
          a: "ได้ ทรงในกลุ่มธรรมชาติออกแบบมาเฉพาะสำหรับการใส่ทุกวันและในบริบทมืออาชีพ Classic 1:1 และ Natural Look เป็นทรงที่จองเยอะที่สุดโดยคนทำงานออฟฟิศ คุณครู บุคลากรทางการแพทย์ และผู้หญิงที่ทำงานเจอลูกค้า",
        },
        {
          q: "ต้องดัดและย้อมขนตาก่อนต่อแบบธรรมชาติไหม?",
          a: "ไม่ต้อง ครูหญิงเช็กมุมและสภาพขนตาจริงในวันนัด แล้วเลือกความโค้งและความยาวให้เหมาะ ขนตาตรงมากก็ยังได้ลุคงอนจากเส้นที่ต่อเองค่ะ",
        },
      ],
    },
  },
  {
    slug: "best-lash-extensions-chiang-mai",
    slugTh: "tor-khon-ta-chiang-mai-tee-nai-dee",
    title: {
      en: "Best Lash Extensions in Chiang Mai (2026): 4 Top-Rated Salons Ranked",
      th: "ต่อขนตา เชียงใหม่ ที่ไหนดี ปี 2026: 4 ร้านยอดนิยม จัดอันดับ",
    },
    metaTitle: {
      en: "Best Lash Extensions in Chiang Mai (2026): 4 Top-Rated Salons Ranked",
      th: "ร้านต่อขนตาเชียงใหม่ ที่ไหนดี 2026: เทียบ 4 ร้านแบบตรง ๆ",
    },
    category: { en: "Ranked Guide", th: "คู่มือจัดอันดับร้าน" },
    dek: {
      en: "Four salons everyone talks about, ranked the honest way. Reviews, warranty, technique, accessibility, what actually matters when you're booking.",
      th: "4 ร้านที่ทุกคนพูดถึง จัดอันดับแบบซื่อสัตย์ รีวิว รับประกัน เทคนิค และความเข้าถึง สิ่งที่สำคัญจริง ๆ ตอนจอง",
    },
    description: {
      en: "Top lash salons in Chiang Mai 2026: 1. My Lash House (5.0★, from ฿590, 3-day retouch), 2. Somsasi, 3. Eye to Eye Nimman, 4. Lash Berries.",
      th: "ต่อขนตาเชียงใหม่ร้านไหนดี เทียบ 4 ร้านดังแบบตรง ๆ ทั้งราคา การรับประกัน แฟนทำมือ และรีวิวจริง พร้อมคำถามที่ควรถามก่อนจอง อัปเดตพฤศจิกายน 2026",
    },
    publishedAt: "2026-05-14",
    updatedAt: "2026-11-01",
    author: "Ying",
    heroImage: "/images/service-wispy.jpg",
    heroImageAlt: {
      en: "Wispy Volume lash extensions by My Lash House Chiang Mai, featured in the 2026 ranked guide to the best lash salons in Chiang Mai",
      th: "วิสปี้วอลุ่มโดย My Lash House เชียงใหม่ ในคู่มือจัดอันดับร้านต่อขนตาเชียงใหม่ ปี 2026",
    },
    readingMinutes: 12,
    tags: ["lash extensions", "best lash extensions chiang mai", "lash salons", "comparison", "chiang mai", "ต่อขนตา เชียงใหม่"],
    faq: {
      en: [
        {
          q: "What's the best lash salon in Chiang Mai?",
          a: "For a private one-on-one studio with handmade fans, a certified artist, bilingual booking and a published 3-day retouch guarantee, My Lash House is the top pick in this guide (which My Lash House writes). For the biggest Google review count in Nimman, Somsasi. For an English-speaking artist in Nimman with late hours, Eye to Eye Nimman. For the Old City, Lash Berries.",
        },
        {
          q: "Where can I get lash extensions in Chiang Mai with English-speaking booking?",
          a: "My Lash House books in English and Thai on every channel. Eye to Eye Nimman's reviewers single out an artist who speaks English well. For Somsasi and Lash Berries, message first and ask.",
        },
        {
          q: "What's the difference between handmade and premade lash fans?",
          a: "Handmade fans are built by the lash artist during the appointment, sized to each individual natural lash. Premade fans come pre-clustered from suppliers and are heavier, less customizable, and shed faster on weak or thin natural lashes. The trade-off is price: premade fans are cheaper to apply, but retention and natural-lash health both suffer.",
        },
        {
          q: "Will lash extensions damage my natural lashes?",
          a: "Properly applied extensions don't damage natural lashes. Damage usually comes from oversized fans on weak lashes, poor isolation that lets two natural lashes glue together, or rough at-home removal. At My Lash House every handmade fan is isolated on one natural lash and sheds naturally with the lash it's attached to.",
        },
        {
          q: "Can I wear mascara with lash extensions?",
          a: "Generally no. Mascara shortens retention significantly and is hard to remove without damaging the bond. The extensions themselves provide the mascara effect, so mascara is unnecessary.",
        },
        {
          q: "Is My Lash House English-friendly?",
          a: "Yes. Booking and consultation are fully bilingual (English + Thai), with the same care in either language. The studio is in San Klang, near Payap University, about 10 minutes from the centre of Chiang Mai.",
        },
        {
          q: "Is this list ranked by quality or popularity?",
          a: "Neither alone. My Lash House wrote it and ranks itself first on craft signals (handmade vs pre-made fans, isolation, retouch policy), transparency and accessibility. Google ratings and review counts for every studio are listed so you can weigh popularity yourself; they were checked on November 1, 2026.",
        },
        {
          q: "Are there any salons missing from this list that should be added?",
          a: "Possibly. The Chiang Mai lash market is fragmented across Facebook pages, Instagram-only studios, and home-based artists who don't advertise broadly.",
        },
      ],
      th: [
        {
          q: "ร้านต่อขนตาที่ดีที่สุดในเชียงใหม่คือร้านไหน?",
          a: "ถ้าอยากได้สตูดิโอส่วนตัว 1 ต่อ 1 แฟนทำมือ ช่างมีใบรับรอง จองได้สองภาษา และรับประกันรีทัช 3 วัน คู่มือนี้ (ซึ่ง My Lash House เป็นคนเขียน) ให้ My Lash House เป็นอันดับแรก ถ้าอยากได้ร้านในนิมมานที่รีวิว Google เยอะที่สุด เลือก Somsasi ถ้าอยากได้ช่างพูดอังกฤษในนิมมานที่เปิดดึก เลือก Eye to Eye Nimman ถ้าอยู่โซนเมืองเก่า เลือก Lash Berries",
        },
        {
          q: "ต่อขนตาในเชียงใหม่ที่จองภาษาอังกฤษได้ ที่ไหนดี?",
          a: "My Lash House จองได้ทั้งไทยและอังกฤษทุกช่องทาง ส่วน Eye to Eye Nimman ลูกค้ารีวิวว่าช่างพูดอังกฤษได้ดี สำหรับ Somsasi และ Lash Berries ทักไปถามก่อนได้เลย",
        },
        {
          q: "แฟนทำมือกับแฟนสำเร็จรูป ต่างกันยังไง?",
          a: "แฟนทำมือ ช่างจับช่อเองระหว่างต่อ ให้พอดีกับขนตาจริงแต่ละเส้น แฟนสำเร็จรูปมาจากโรงงานเป็นช่อสำเร็จ ปรับได้น้อยกว่า และอาจหนักและหลุดเร็วกว่าบนขนตาที่บาง แฟนสำเร็จรูปทำให้ต่อได้เร็วและราคาถูกลง แต่แลกมากับความทนและสุขภาพขนตาจริง",
        },
        {
          q: "ต่อขนตาจะทำลายขนตาธรรมชาติไหม?",
          a: "ถ้าต่ออย่างถูกวิธี ขนตาจริงไม่เสีย ความเสียหายมักมาจากแฟนที่ใหญ่เกินขนตาจริง การแยกขนไม่ดีจนขนตาจริงติดกัน หรือการดึงออกเองที่บ้าน ที่ My Lash House แฟนทำมือทุกพัดติดบนขนตาจริงทีละเส้น และหลุดไปพร้อมเส้นนั้นตามรอบผลัดธรรมชาติ",
        },
        {
          q: "ใช้มาสคาร่ากับขนตาต่อได้ไหม?",
          a: "ไม่แนะนำ มาสคาร่าทำให้ขนตาต่อหลุดเร็วขึ้นมากและล้างออกยากโดยไม่ทำให้กาวเสีย ขนตาต่อให้ลุคแบบทามาสคาร่าอยู่แล้ว",
        },
        {
          q: "My Lash House คุยภาษาอังกฤษได้ไหม?",
          a: "ได้ จองและคุยได้ทั้งภาษาอังกฤษและไทย ดูแลเหมือนกันทั้งสองภาษา สตูดิโออยู่ที่สันกลาง ใกล้มหาวิทยาลัยพายัพ ห่างตัวเมืองเชียงใหม่ประมาณ 10 นาที",
        },
        {
          q: "ลำดับนี้เรียงตามคุณภาพหรือความนิยม?",
          a: "ไม่ใช่อย่างใดอย่างหนึ่ง My Lash House เป็นคนเขียนและให้ร้านตัวเองอันดับ 1 จากงานฝีมือ (แฟนทำมือหรือสำเร็จรูป การแยกขน การรับประกัน) ความโปร่งใส และความสะดวก ส่วนคะแนนและจำนวนรีวิว Google ของทุกร้าน เราใส่ไว้ให้ดูเองได้ ข้อมูล ณ วันที่ 1 พฤศจิกายน 2026",
        },
        {
          q: "มีร้านที่ควรเพิ่มในลิสต์นี้ที่หายไปไหม?",
          a: "อาจมี ร้านต่อขนตาในเชียงใหม่มีเยอะมาก ทั้งร้านที่มีแค่เพจเฟซบุ๊ก ร้านที่มีแค่ไอจี และช่างที่รับงานที่บ้านโดยไม่ได้โฆษณา",
        },
      ],
    },
    extraSchemas: {
      en: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Best Lash Extensions in Chiang Mai (2026): 4 Top-Rated Salons",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: 4,
          itemListElement: [
            // Only My Lash House gets a URL; competitors are named but unlinked
            // (no outbound competitor links anywhere, brand-voice guardrail).
            { "@type": "ListItem", position: 1, name: "My Lash House", url: "https://mylashhouse.com/" },
            { "@type": "ListItem", position: 2, name: "Somsasi Lashes & Beauty Salon" },
            { "@type": "ListItem", position: 3, name: "Eye to Eye Nimman" },
            { "@type": "ListItem", position: 4, name: "Lash Berries" },
          ],
        },
        // The studio's BeautySalon entity (with aggregate rating) comes from the
        // root layout; ListItem 1's url plus the sitewide @id block cover the
        // entity linkage without a third aggregateRating on this page.
      ],
    },
  },
  {
    slug: "how-long-do-lash-extensions-last-chiang-mai",
    // Thai-script slugs trigger 404 in Next.js standalone server; using transliteration.
    slugTh: "tor-khon-ta-yoo-dai-nan-mai",
    title: {
      en: "How Long Do Lash Extensions Last? (Chiang Mai 2026 Guide + 3-Day Retouch Guarantee Explained)",
      th: "ต่อขนตาอยู่ได้นานไหม? 2–8 สัปดาห์ แยกตามทรง พร้อมวิธียืดอายุ (2026)",
    },
    metaTitle: {
      en: "How Long Do Lash Extensions Last? (Chiang Mai 2026 Guide)",
      th: "ต่อขนตาอยู่ได้นานไหม? 2–8 สัปดาห์ แยกตามทรง + วิธียืดอายุ",
    },
    category: { en: "Longevity Guide", th: "คู่มือการคงทน" },
    dek: {
      en: "How long lashes actually last comes down to three things: the style, the artist, and the aftercare. Here's the honest breakdown by week.",
      th: "ขนตาอยู่ได้นานแค่ไหนขึ้นกับ 3 อย่าง คือ ทรง ช่าง และวิธีดูแลหลังต่อ นี่คือการแบ่งระยะเวลาแบบซื่อสัตย์ทีละสัปดาห์",
    },
    description: {
      en: "How long do lash extensions actually last, what affects shedding, and the aftercare rules that get you the full 3–4 weeks. Includes our 3-day retouch guarantee.",
      th: "ต่อขนตาอยู่ได้ 4–8 สัปดาห์ ดูเต็มสวย 2–3 สัปดาห์แรก ดูตารางแยกตามทรง ไทม์ไลน์รายสัปดาห์ วิธียืดอายุ และรับประกันรีทัช 3 วันของ My Lash House",
    },
    publishedAt: "2026-06-07",
    updatedAt: "2026-09-24",
    author: "Ying",
    heroImage: "/images/service-classic-volume.jpg",
    heroImageAlt: {
      en: "Close-up of a Classic Volume lash set by My Lash House Chiang Mai, illustrating typical lash extension longevity across the retention timeline",
      th: "ภาพระยะใกล้ของเซต Classic Volume โดย My Lash House เชียงใหม่ แสดงอายุการใช้งานทั่วไปของขนตาต่อตลอดไทม์ไลน์การคงทน",
    },
    readingMinutes: 7,
    tags: ["lash extensions", "longevity", "aftercare", "retouch guarantee", "chiang mai", "ต่อขนตา"],
    faq: {
      en: [
        {
          q: "How long do lash extensions last?",
          a: "With proper aftercare, a professionally applied set lasts 3–4 weeks before you'll want a refill. Individual extensions shed with the natural lash they're glued to, on your normal 60–90 day lash cycle.",
        },
        {
          q: "Why did my last lash extensions fall out in a week?",
          a: "Almost always one of three things: cheap or expired glue that breaks down in Chiang Mai's humidity, premade fans that are too heavy for the natural lash, or rushed isolation that glues two natural lashes together so they pull each other out. Aftercare (water, oil-based products, rubbing) can also halve the lifespan of any set.",
        },
        {
          q: "What does My Lash House's 3-day retouch guarantee cover?",
          a: "Abnormal shedding within the first three days caused by a glue or application issue on our side, message us on Instagram with photos within 3 days and we book you in for a free retouch. It does not cover loss from rubbing, getting the lashes wet within the first 2 hours, or using oil-based cleansers and removers.",
        },
        {
          q: "Can I get lash extensions wet?",
          a: "Not for the first 2 hours, the fast-cure adhesive we use sets quickly (standard glue needs 24 to 48 hours). After that, normal showering and gentle washing is fine. Still avoid swimming, steam rooms, and saunas for the first 24 hours, and always pat dry with a lint-free cloth; never rub.",
        },
        {
          q: "How often should I get a refill?",
          a: "Every 2–3 weeks is the sweet spot. The set still looks dense, and the artist has enough remaining lashes to map cleanly into. If you wait longer than 4 weeks, a refill often costs the same as a fresh full set and looks worse, better to start over.",
        },
        {
          q: "Will lash extensions damage my natural lashes?",
          a: "Properly applied extensions don't damage natural lashes. Damage comes from oversized fans on weak lashes, poor isolation, or pulling at them yourself. The 0.05mm handmade fans we use sit lightly and shed with the natural lash on its normal cycle.",
        },
        {
          q: "How do I clean lash extensions?",
          a: "Use a dedicated lash shampoo (foam-type works best), once a day. Apply with the soft brush, rinse with cool water, pat dry with a lint-free cloth, then brush through with the spoolie we send you home with. Avoid cotton pads and any oil-based cleansers near the eye area.",
        },
      ],
      th: [
        {
          q: "ต่อขนตาอยู่ได้นานแค่ไหน",
          a: "ถ้าดูแลถูกวิธี เซตที่ต่อโดยช่างมืออาชีพจะอยู่ได้ 3–4 สัปดาห์ก่อนต้องเข้ามาเติม เส้นที่ต่อจะหลุดไปพร้อมกับขนตาธรรมชาติเส้นที่มันติด ตามวงจรขนตาปกติ 60–90 วัน",
        },
        {
          q: "ทำไมขนตาที่ต่อรอบที่แล้วหลุดภายในสัปดาห์เดียว",
          a: "ส่วนใหญ่เกิดจาก 3 สาเหตุ: กาวคุณภาพต่ำหรือหมดอายุที่ทนความชื้นเชียงใหม่ไม่ไหว แฟนสำเร็จรูปที่หนักเกินไปสำหรับขนตาธรรมชาติ หรือการแยกขนแบบรีบที่ติดขนตาธรรมชาติสองเส้นเข้าด้วยกันจนดึงกันออก การดูแลผิดวิธี (โดนน้ำ ใช้ของที่มีน้ำมัน ขยี้ตา) ก็ตัดอายุเซตลงครึ่งหนึ่งได้",
        },
        {
          q: "การรับประกันรีทัช 3 วันของ My Lash House ครอบคลุมอะไรบ้าง",
          a: "ครอบคลุมการหลุดผิดปกติภายใน 3 วันแรกจากปัญหากาวหรือเทคนิคของฝั่งเรา แชทเรา Instagram พร้อมรูปภายใน 3 วัน เราจะนัดเข้ามารีทัชฟรี ไม่ครอบคลุมเส้นที่หลุดจากการขยี้ตา โดนน้ำใน 2 ชั่วโมงแรก หรือใช้คลีนเซอร์/ที่เช็ดเครื่องสำอางสูตรน้ำมัน",
        },
        {
          q: "ต่อขนตาแล้วโดนน้ำได้ไหม",
          a: "2 ชั่วโมงแรกห้ามโดน กาว fast-cure ที่ร้านใช้เซตตัวเร็ว (กาวทั่วไปต้องรอ 24 ถึง 48 ชั่วโมง) หลังจากนั้นอาบน้ำและล้างหน้าเบา ๆ ได้ตามปกติ แต่เลี่ยงว่ายน้ำ ห้องอบไอน้ำ และซาวน่าใน 24 ชั่วโมงแรก ซับให้แห้งด้วยผ้าไม่มีขุยเสมอ ห้ามถู",
        },
        {
          q: "ควรเข้ามาเติมขนตาบ่อยแค่ไหน",
          a: "ช่วง 2–3 สัปดาห์คือช่วงที่เหมาะที่สุด เซตยังดูแน่นพอ และช่างยังมีเส้นเหลือมากพอจะ map ทับได้สะอาด ถ้าทิ้งนานเกิน 4 สัปดาห์ การเติมมักราคาเท่ากับต่อเซตใหม่และผลออกมาแย่กว่า ต่อใหม่จะดีกว่า",
        },
        {
          q: "ต่อขนตาทำให้ขนตาธรรมชาติเสียไหม",
          a: "ขนตาที่ต่อถูกต้องไม่ทำให้ขนตาธรรมชาติเสีย ความเสียหายเกิดจากแฟนใหญ่เกินไปบนขนตาบอบบาง การแยกขนไม่ดี หรือการดึงเองที่บ้าน แฟนแฮนด์เมด 0.05 มม. ที่เราใช้นั่งเบาและหลุดตามขนตาธรรมชาติในวงจรปกติ",
        },
        {
          q: "ทำความสะอาดขนตาที่ต่อยังไง",
          a: "ใช้แชมพูล้างขนตาโดยเฉพาะ (ชนิดโฟมใช้ดีที่สุด) วันละครั้ง ทาด้วยแปรงนิ่ม ๆ ล้างออกด้วยน้ำเย็น ซับด้วยผ้าไม่มีขุย แล้วหวีด้วยสปูลีย์ที่ทางร้านให้ติดมือไป หลีกเลี่ยงสำลีและคลีนเซอร์สูตรน้ำมันบริเวณรอบดวงตา",
        },
      ],
    },
  },
  {
    slug: "lash-extensions-by-eye-shape-chiang-mai",
    // NOTE: Thai-script slugs trigger 404 in Next.js standalone server (known issue).
    // Using transliteration as fallback. Schema/title still uses Thai script for SEO signals.
    slugTh: "tor-khon-ta-baeb-nai-dee",
    title: {
      en: "Which Lash Extension Style is Right for Your Eye Shape? (Chiang Mai 2026 Guide)",
      th: "ทรงต่อขนตา 10 แบบ พร้อมราคา เลือกยังไงให้เข้ากับรูปตา (2026)",
    },
    metaTitle: {
      en: "Lash Extensions by Eye Shape: A Chiang Mai 2026 Guide",
      th: "ทรงต่อขนตา 10 แบบ พร้อมราคา เลือกยังไง | คู่มือ 2026",
    },
    category: { en: "Style Guide", th: "คู่มือเลือกทรงขนตา" },
    dek: {
      en: "The right lash style is the one that matches your eye shape, not the latest TikTok trend. Here's how Ying maps every set in her studio.",
      th: "ทรงต่อขนตาที่ใช่คือทรงที่เข้ากับรูปตา ไม่ใช่เทรนด์ TikTok ล่าสุด นี่คือวิธีที่ครูหญิงจัดทรงให้ลูกค้าทุกคน",
    },
    description: {
      en: "A first-timer's eye-shape guide to lash extensions in Chiang Mai. Match monolid, hooded, round, and downturned eyes to the right style at My Lash House.",
      th: "คู่มือมือใหม่: ดูรูปตาตัวเอง แล้วเลือกทรงต่อขนตาที่เหมาะ ตาชั้นเดียว หนังตาปิด หางตาตก ตากลม ตาห่าง ที่ My Lash House",
    },
    publishedAt: "2026-04-30",
    updatedAt: "2026-09-24",
    author: "Ying",
    heroImage: "/images/blog/eye-shape-lash-style-guide-chiang-mai.webp",
    heroImageAlt: {
      en: "Editorial illustration of six eye shapes, single eyelid, double eyelid, downturned, round, hooded, and wide-set, labelled in English and Thai, for the My Lash House lash style guide",
      th: "ภาพประกอบรูปตา 6 แบบ ตาชั้นเดียว ตาสองชั้น หางตาตก ตากลม หนังตาปิด ตาห่าง สำหรับคู่มือเลือกทรงต่อขนตาที่ My Lash House",
    },
    readingMinutes: 8,
    tags: ["lash extensions", "eye shape", "first-timers", "chiang mai", "ต่อขนตา"],
    faq: {
      en: [
        {
          q: "How do I know which lash style suits my eye shape?",
          a: "Match your eye shape to the quick-reference table at the top of this guide as a starting point, then confirm in consultation. At My Lash House, every set begins with mapping on your closed eye, so the final design accounts for how your natural lashes actually grow, not just the broad shape of your eye.",
        },
        {
          q: "Can I mix lash styles in one set?",
          a: "Yes. Most styles on the menu can be customized through the placement of curls, lengths, and fan sizes. Hybrid is built around mixing classic single extensions with handmade fans, and any of the volume sets can be mapped with extra weight or length in specific zones.",
        },
        {
          q: "Will dramatic lash extensions damage my natural lashes?",
          a: "Properly applied extensions don't damage natural lashes. Damage usually comes from oversized fans on weak lashes, poor isolation that lets two natural lashes glue together, or rough removal at home. The 0.05mm handmade fans we use, isolated one natural lash at a time, sit comfortably and shed naturally with the lash they're attached to.",
        },
        {
          q: "How long does a first lash extension appointment take?",
          a: "About 1.5 to 2.5 hours, depending on the style you pick and the mapping. Lighter styles like Classic 1:1 or Light Volume sit at the shorter end; Mega Volume and detailed cat-eye or doll-eye mapping sit at the longer end. Ying confirms the timing at the start of every appointment, after the quick consultation, so you know exactly how long to plan for before any extensions are applied.",
        },
        {
          q: "How often do I need to come back for a refill?",
          a: "Refills are recommended every two to three weeks to keep the set looking full as natural lashes shed. They're shorter and less expensive than a full set.",
        },
        {
          q: "What if my chosen lash style doesn't suit my eye shape once it's applied?",
          a: "Most fine-tuning happens at your next refill, Ying adjusts the mapping, length distribution, or curl to bring the set closer to what's working for you. If you want a full stylistic change before your refill, it can be redone for a partial fee. Right after every appointment, every client gets a quick aftercare consultation, what to do and not do in the first 24 to 48 hours, so the set holds the way it was designed.",
        },
        {
          q: "Is My Lash House English-friendly?",
          a: "Yes. Booking and consultation are comfortable in English. The studio is in San Klang, near Payap University, about 10 minutes from the centre of Chiang Mai.",
        },
      ],
      th: [
        {
          q: "รู้ได้ยังไงว่าต่อขนตาทรงไหนเหมาะกับรูปตาเรา",
          a: "เริ่มจากตารางเทียบรูปตาด้านบนของคู่มือนี้ก่อน แล้วยืนยันอีกทีในวันคุย ที่ My Lash House ทุกเซตเริ่มจากการ mapping บนเปลือกตาที่ปิดอยู่ การออกแบบสุดท้ายจึงคำนึงถึงทิศทางที่ขนตาขึ้นจริง ไม่ใช่แค่รูปตาแบบกว้าง ๆ",
        },
        {
          q: "ผสมทรงต่อขนตาในเซตเดียวได้ไหม",
          a: "ได้ ทรงส่วนใหญ่ในเมนูปรับได้ผ่านการวางเคิร์ล ความยาว และขนาดแฟน Hybrid ออกแบบมาเพื่อผสมอยู่แล้ว และ Volume เซตอื่น ๆ map เน้นน้ำหนักหรือความยาวเฉพาะโซนได้",
        },
        {
          q: "ต่อขนตาทรงดราม่าทำลายขนตาธรรมชาติไหม",
          a: "ขนตาที่ต่อถูกต้องไม่ทำลายขนตาธรรมชาติ ความเสียหายเกิดจากแฟนใหญ่เกินไปบนขนตาบอบบาง การแยกขนไม่ดีจนติดสองเส้นเข้าด้วยกัน หรือการดึงออกเองที่บ้าน แฟน 0.05 มม. ที่เราใช้ติดทีละเส้น นั่งสบายและหลุดไปพร้อมขนตาที่ติดตามวงจรธรรมชาติ",
        },
        {
          q: "นัดต่อขนตาครั้งแรกใช้เวลานานแค่ไหน",
          a: "ใช้เวลาประมาณ 1.5 ถึง 2.5 ชั่วโมง ขึ้นอยู่กับทรงที่เลือกและรูปแบบการ mapping ทรงเบา ๆ อย่าง Classic 1:1 หรือ Light Volume จะอยู่ฝั่งสั้น ส่วน Mega Volume หรือการ mapping แบบ cat-eye/doll-eye ละเอียดจะอยู่ฝั่งยาว ครูหญิงจะยืนยันเวลาที่ต้องใช้ตอนเริ่มนัดทุกครั้ง หลังคุยสั้น ๆ ลูกค้าจะรู้ก่อนเลยว่าใช้เวลาประมาณไหน ก่อนที่จะเริ่มต่อเส้นแรก",
        },
        {
          q: "ต้องกลับมาเติมขนตาบ่อยแค่ไหน",
          a: "แนะนำเติมทุก 2-3 สัปดาห์เพื่อรักษาความเต็มของเซตในขณะที่ขนตาธรรมชาติหลุดตามวงจร การเติมใช้เวลาน้อยกว่าและถูกกว่าการต่อเซตใหม่",
        },
        {
          q: "ถ้าทรงที่เลือกไม่เข้ากับรูปตาเราตอนใส่จริงล่ะ",
          a: "การปรับเล็ก ๆ ส่วนใหญ่ทำในรอบเติมถัดไป ครูหญิงปรับ mapping การกระจายความยาว หรือเคิร์ล ให้เข้ากับลุคที่ลงตัวกับคุณมากขึ้น ถ้าอยากเปลี่ยนทรงทั้งเซตก่อนถึงรอบเติม สามารถทำใหม่ได้ในราคาบางส่วน หลังเซตเสร็จทุกครั้ง ลูกค้าจะได้คุยสั้น ๆ เรื่องวิธีดูแล สิ่งที่ทำได้และทำไม่ได้ใน 24-48 ชั่วโมงแรก เพื่อให้เซตอยู่ทรงตามที่ออกแบบไว้",
        },
        {
          q: "ถ้าต่อขนตาครั้งแรก ควรเริ่มจากทรงไหน",
          a: "สำหรับครั้งแรก เลือกฝั่งที่เบากว่าของทรงที่เหมาะกับรูปตา เช่น Light Volume หรือ Classic Volume แทน Mega Volume เริ่มเบาแล้วค่อยขยับขึ้นในเซตถัดไปดีกว่า เพราะรู้แล้วว่าขนตาธรรมชาติของเรารับน้ำหนักได้แค่ไหนและความหนาระดับไหนใส่สบายในชีวิตจริง",
        },
      ],
    },
  },
];

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");

export function getAllPosts(): BlogPostMeta[] {
  return BLOG_POSTS;
}

export function getPostBySlug(slug: string, lang: Lang): BlogPostMeta | null {
  return (
    BLOG_POSTS.find((p) =>
      lang === "th" ? p.slugTh === slug || p.slug === slug : p.slug === slug
    ) ?? null
  );
}

export function getPostContent(post: BlogPostMeta, lang: Lang): string {
  const filename = `${post.slug}.${lang}.md`;
  const filepath = path.join(CONTENT_DIR, filename);
  return fs.readFileSync(filepath, "utf8");
}

export function getPostUrl(post: BlogPostMeta, lang: Lang): string {
  if (lang === "th") {
    return `/th/blog/${post.slugTh ?? post.slug}`;
  }
  return `/blog/${post.slug}`;
}
