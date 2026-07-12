// All page content lives here in CMS-shaped structures.
// Later this module is replaced by Prisma queries / a CMS client
// without touching any component markup.

export type ClassType = {
  slug: string;
  name: string;
  description: string;
  duration: string;
  level: string;
  image: string;
};

export type Instructor = {
  slug: string;
  name: string;
  focus: string;
  bio: string;
  image: string;
};

export type ScheduleSession = {
  time: string;
  className: string;
  instructor: string;
  spots: number;
};

export type ScheduleDay = {
  day: string;
  sessions: ScheduleSession[];
};

export type StudioEvent = {
  slug: string;
  kind: "Workshop" | "Special event" | "Community session";
  date: string;
  title: string;
  description: string;
  image?: string;
  featured?: boolean;
};

export type MemberVideo = {
  title: string;
  duration: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export const nav = [
  { label: "Classes", href: "#classes" },
  { label: "Schedule", href: "#schedule" },
  { label: "Membership", href: "#membership" },
  { label: "Instructors", href: "#instructors" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  headline: "Movement,",
  headlineItalic: "refined.",
  subtext:
    "Reformer Pilates in an intimate boutique studio, guided by instructors who know your name.",
  primaryCta: { label: "Book a Class", href: "#booking" },
  secondaryCta: { label: "Explore Membership", href: "#membership" },
  // Stock footage (Mixkit free license, 10.7s loop, 720p); swap for real
  // studio film when available, same path.
  videoSrc: "/videos/hero.mp4",
  posterImage: "https://images.unsplash.com/photo-1747238415033-b74eec07eb59?q=80&w=2000&auto=format&fit=crop",
};

export const about = {
  headline: "A studio built around attention.",
  paragraphs: [
    "The Pilates Hub is a small reformer studio with a simple conviction: movement improves when someone is truly watching. Classes stay small, corrections stay personal, and progress is measured in how you feel, not how loud the room is.",
    "The space itself is part of the method. Natural light, quiet materials and carefully maintained reformers create a room you want to return to, week after week.",
  ],
  image: "https://images.unsplash.com/photo-1717500252709-05a73fc4f1da?q=80&w=1400&auto=format&fit=crop",
  imageAlt: "The studio interior with reformer machines in natural light",
  detailImage: "https://images.unsplash.com/photo-1747237602396-20cb5331ee7b?q=80&w=900&auto=format&fit=crop",
  detailImageAlt: "Close detail of a reformer exercise",
};

export const whyUs = {
  headline: "Why people stay.",
  reasons: [
    {
      title: "Small classes, real corrections",
      body: "Never more than eight people on the reformers. Your instructor sees every rep and adjusts your form in the moment.",
    },
    {
      title: "Instructors who study the craft",
      body: "Our team trains continuously, from classical repertoire to prenatal specialisation. You feel the difference in the first class.",
    },
    {
      title: "A calm room in a loud city",
      body: "No mirrors-and-neon gym floor. The studio is designed to lower your pulse before the work raises it.",
    },
  ],
};

export const classTypes: ClassType[] = [
  {
    slug: "reformer-foundations",
    name: "Reformer Foundations",
    description: "Learn the machine, the breath and the principles at a deliberate pace.",
    duration: "55 min",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1747239685045-fcbcf98985db?q=80&w=1000&auto=format&fit=crop",
  },
  {
    slug: "dynamic-reformer",
    name: "Dynamic Reformer",
    description: "A flowing, strength-focused sequence for practiced movers.",
    duration: "55 min",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1747239891485-0f98c4ee9c76?q=80&w=1000&auto=format&fit=crop",
  },
  {
    slug: "prenatal-postnatal",
    name: "Prenatal & Postnatal",
    description: "Safe, specific strength work for pregnancy and recovery.",
    duration: "50 min",
    level: "All levels",
    image: "https://images.unsplash.com/photo-1697060739671-586c21fa5e30?q=80&w=1000&auto=format&fit=crop",
  },
  {
    slug: "private-coaching",
    name: "Private Coaching",
    description: "One instructor, one reformer, a plan written for your body.",
    duration: "60 min",
    level: "Personalised",
    image: "https://images.unsplash.com/photo-1717500251741-cdbc93342d5a?q=80&w=1000&auto=format&fit=crop",
  },
];

export const instructors: Instructor[] = [
  {
    slug: "reka-szabo",
    name: "Réka Szabó",
    focus: "Classical reformer, founder",
    bio: "Trained in classical Pilates in London, Réka opened the studio to teach the way she was taught: precisely and personally.",
    image: "https://images.unsplash.com/photo-1713201435382-bb915a39be16?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "lilla-nagy",
    name: "Lilla Nagy",
    focus: "Dynamic reformer, athletic conditioning",
    bio: "A former dancer, Lilla builds flowing sequences that make strength feel like choreography.",
    image: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "eszter-horvath",
    name: "Eszter Horváth",
    focus: "Prenatal & postnatal specialist",
    bio: "Eszter has guided hundreds of women through pregnancy and recovery with patience and exact technique.",
    image: "https://images.unsplash.com/photo-1579454566790-f9e5697ddf36?q=80&w=1200&auto=format&fit=crop",
  },
];

export const schedule: ScheduleDay[] = [
  {
    day: "Monday",
    sessions: [
      { time: "07:30", className: "Reformer Foundations", instructor: "Réka", spots: 3 },
      { time: "12:15", className: "Dynamic Reformer", instructor: "Lilla", spots: 5 },
      { time: "18:00", className: "Dynamic Reformer", instructor: "Lilla", spots: 2 },
    ],
  },
  {
    day: "Tuesday",
    sessions: [
      { time: "08:00", className: "Prenatal & Postnatal", instructor: "Eszter", spots: 4 },
      { time: "17:30", className: "Reformer Foundations", instructor: "Réka", spots: 6 },
      { time: "19:00", className: "Dynamic Reformer", instructor: "Lilla", spots: 1 },
    ],
  },
  {
    day: "Wednesday",
    sessions: [
      { time: "07:30", className: "Dynamic Reformer", instructor: "Lilla", spots: 4 },
      { time: "12:15", className: "Reformer Foundations", instructor: "Réka", spots: 7 },
      { time: "18:00", className: "Prenatal & Postnatal", instructor: "Eszter", spots: 3 },
    ],
  },
  {
    day: "Thursday",
    sessions: [
      { time: "08:00", className: "Reformer Foundations", instructor: "Réka", spots: 5 },
      { time: "17:30", className: "Dynamic Reformer", instructor: "Lilla", spots: 2 },
    ],
  },
  {
    day: "Friday",
    sessions: [
      { time: "07:30", className: "Dynamic Reformer", instructor: "Lilla", spots: 6 },
      { time: "12:15", className: "Prenatal & Postnatal", instructor: "Eszter", spots: 4 },
      { time: "16:30", className: "Reformer Foundations", instructor: "Réka", spots: 8 },
    ],
  },
  {
    day: "Saturday",
    sessions: [
      { time: "09:00", className: "Dynamic Reformer", instructor: "Lilla", spots: 3 },
      { time: "10:30", className: "Reformer Foundations", instructor: "Réka", spots: 5 },
    ],
  },
];

export const events: StudioEvent[] = [
  {
    slug: "spine-mobility-workshop",
    kind: "Workshop",
    date: "26 July 2026",
    title: "The Articulate Spine",
    description:
      "A three-hour deep dive into spinal mobility on the reformer, led by Réka. Twelve places, tea afterwards.",
    image: "https://images.unsplash.com/photo-1747240549807-fc3962949818?q=80&w=2000&auto=format&fit=crop",
    featured: true,
  },
  {
    slug: "summer-evening-session",
    kind: "Community session",
    date: "8 August 2026",
    title: "Open Evening for New Faces",
    description: "A relaxed introduction to the studio for friends of members. Free, registration required.",
  },
  {
    slug: "postnatal-circle",
    kind: "Special event",
    date: "22 August 2026",
    title: "Postnatal Strength Circle",
    description: "A guided session and honest conversation for new mothers, hosted by Eszter.",
  },
];

export const membership = {
  eyebrow: "Membership",
  headline: "What you get for 8,000 Ft",
  priceNote: "per month, cancel any time",
  // Price is CMS-editable; this is the display value.
  price: "8,000 Ft",
  includes: [
    {
      title: "Unlimited group classes",
      body: "Every reformer class on the weekly schedule, as often as you want to come.",
    },
    {
      title: "Priority booking",
      body: "Members book five days before the public calendar opens.",
    },
    {
      title: "The member library",
      body: "Exclusive training videos and educational content, filmed in the studio.",
    },
    {
      title: "Monthly workshops",
      body: "One members-only workshop included every month.",
    },
    {
      title: "Private member events",
      body: "Seasonal gatherings, guest teachers and community sessions.",
    },
    {
      title: "Progress check-ins",
      body: "A personal conversation with your instructor every quarter.",
    },
  ],
  cta: { label: "Explore Membership", href: "#contact" },
};

export const membersOnly = {
  eyebrow: "Members Only",
  headline: "The studio, wherever you are.",
  body: "Members receive a private library of training films and educational series, produced in the studio with the same care as our classes.",
  videos: [
    {
      title: "Morning Reformer Flow with Lilla",
      duration: "24 min",
      image: "https://images.unsplash.com/photo-1754257319751-1c3aa6d210ec?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Foundations: Breath and the Powerhouse",
      duration: "18 min",
      image: "https://images.unsplash.com/photo-1591258370814-01609b341790?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Postnatal Core, Week by Week",
      duration: "31 min",
      image: "https://images.unsplash.com/photo-1593810450967-f9c42742e326?q=80&w=1200&auto=format&fit=crop",
    },
  ] as MemberVideo[],
  cta: { label: "Member Sign In", href: "/members" },
};

export const booking = {
  headline: "Your place is waiting.",
  body: "Choose a class, reserve your reformer and arrive ten minutes early. We take care of the rest.",
  cta: { label: "Book a Class", href: "#schedule" },
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I came for the exercise and stayed for the way this place makes me feel. It is the calmest hour of my week.",
    name: "Dóra M.",
    detail: "Member since 2024",
  },
  {
    quote: "Réka corrected my form in ways three years of gym classes never did.",
    name: "Zsófia K.",
    detail: "Member since 2025",
  },
  {
    quote: "Trained here through my whole pregnancy. Eszter made me feel safe every single session.",
    name: "Petra L.",
    detail: "Member since 2023",
  },
];

export const faqs: Faq[] = [
  {
    question: "I have never done Pilates. Where do I start?",
    answer:
      "Start with Reformer Foundations. The class moves at a deliberate pace and your instructor will set up the machine with you before you begin.",
  },
  {
    question: "What should I bring?",
    answer:
      "Comfortable clothes you can move in and grip socks, which are also available at the studio. Water and towels are provided.",
  },
  {
    question: "How does booking work?",
    answer:
      "Reserve your place online through the schedule. Members can book five days ahead, non-members three days ahead. Cancellation is free up to twelve hours before class.",
  },
  {
    question: "Can I train during pregnancy?",
    answer:
      "Yes. Our Prenatal & Postnatal classes are designed for every trimester and led by a certified specialist. Please let us know how far along you are when booking.",
  },
  {
    question: "Is there a trial class?",
    answer:
      "Your first Reformer Foundations class is half price. If you join as a member within a week, the class is free.",
  },
];

export const contact = {
  headline: "Visit us.",
  address: ["Király utca 26.", "1061 Budapest"],
  email: "hello@thepilateshub.hu",
  phone: "+36 30 847 1928",
  hours: [
    { days: "Monday to Friday", time: "07:00 to 20:00" },
    { days: "Saturday", time: "09:00 to 13:00" },
    { days: "Sunday", time: "Closed" },
  ],
  image: "https://images.unsplash.com/photo-1761971975962-9cc397e2ba2a?q=80&w=1200&auto=format&fit=crop",
  imageAlt: "Detail of the studio entrance",
};

export const footer = {
  tagline: "A boutique reformer Pilates studio in Budapest.",
  newsletterNote: "A short monthly letter on movement, classes and studio news.",
  legal: "© 2026 The Pilates Hub. All rights reserved.",
};

export const mantra = ["Breathe", "Strengthen", "Restore", "Return"];
