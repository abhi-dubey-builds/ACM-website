import type { ClubDetails, ACMEvent, TeamMember } from "../types";

// ─── Club Details & Pillars ───────────────────────────────────────────────────

export const clubDetails: ClubDetails = {
  name: "ACM Student Chapter",
  acronym: "",
  university: "Medicaps University",
  founded: 1947,
  tagline: "More than a club!",
  subheading:
    "A community of curious engineers, designers, and thinkers",
  pillars: [
    {
      number: "01",
      tag: "ABOUT",
      heading: "Who We Are",
      body: "We are the official ACM Student Chapter at Medicaps University. A student-run organisation affiliated with the Association for Computing Machinery, the world's largest computing society. We bring together undergraduates and postgraduates passionate about computer science, software engineering, AI, and everything in between. From first-year curious minds to final-year builders, every member finds their place here.",
    },
    {
      number: "02",
      tag: "VISION",
      heading: "Where We're Headed",
      body: "We envision a campus where technical excellence meets creative thinking, where students don't just study computing but actively shape its future.",
    },
    {
      number: "03",
      tag: "MISSION",
      heading: "What We Stand For",
      body: "Our mission is to cultivate a culture of continuous learning, open collaboration, and meaningful impact. We do this through hands-on workshops, competitive programming, industry talks, open-source contributions, and an inclusive community that celebrates curiosity at every skill level. We believe the best learning happens when you build things that matter — together.",
    },
  ],
};

// ─── Events ──────────────────────────────────────────────────────────────────

export const events: ACMEvent[] = [
  // ── Upcoming ────────────────────────────────────────────────────────────────
  {
    id: "evt-001",
    title: "Hacktoberfest 2026",
    date: "2026-09-21",
    category: "Hackathon",
    summary:
      "An interactive session on learning about open-source and contributing in real-world projects.",
    status: "past",
    imageUrl:
      "/images/Hacktoberfest.jpeg",
  },
  {
    id: "evt-002",
    title: "TechTonic 2026",
    date: "2026-10-31",
    location: "Major Auditorium, F Block, Medicaps University",
    category: "Event",
    summary:
      "An event with industry insights, panel discussions, technical tambola, and lots of fun!",
    status: "past",
    imageUrl:
      "/images/TechTonic.jpeg",
  },

  // ── Past ────────────────────────────────────────────────────────────────────
  {
    id: "evt-003",
    title: "ICPC Preparatory Contest",
    date: "2024-11-09",
    location: "Virtual — HackerRank",
    category: "Contest",
    summary:
      "An ICPC-style team contest featuring 10 algorithmic problems across graph theory, dynamic programming, and number theory. 42 teams competed over three hours — congratulations to the top three who advanced to the regional qualifier.",
    status: "past",
    imageUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&auto=format&fit=crop&q=80",
    ctaUrl: "#recap",
    ctaLabel: "View Results",
  },
  {
    id: "evt-004",
    title: "Tech Talk: The Future of Generative AI",
    date: "2024-10-03",
    location: "Seminar Hall 2, DSU",
    category: "Talk",
    summary:
      "An evening with a senior applied scientist from Google DeepMind who explored large language models, multimodal systems, and the responsible deployment of AI in production — followed by an open Q&A session.",
    status: "past",
    imageUrl:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1600&auto=format&fit=crop&q=80",
    ctaUrl: "#recap",
    ctaLabel: "Read Recap",
  },
];

// ─── Team ─────────────────────────────────────────────────────────────────────

export const teamMembers: TeamMember[] = [
  // ── Executive Board ─────────────────────────────────────────────────────────
  {
    id: "mem-001",
    name: "Aryan Mehta",
    role: "Chapter President",
    category: "Executive Board",
    bio: "Final-year CS student specialising in distributed systems. Aryan has led the chapter through its most active semester yet, tripling event attendance and securing two industry sponsorships. He interned at Atlassian last summer.",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "mem-002",
    name: "Priya Nair",
    role: "Vice President",
    category: "Executive Board",
    bio: "Third-year student with a research background in machine learning and computer vision. Priya coordinates cross-functional teams, manages partnerships with ACM HQ, and runs the chapter's mentorship programme for first-years.",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "mem-003",
    name: "Rohan Desai",
    role: "Treasurer",
    category: "Executive Board",
    bio: "Second-year CS & Economics double-major who keeps the chapter's finances transparent and healthy. Rohan built the internal budgeting dashboard used to track event expenditure and sponsorship ROI in real time.",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },

  // ── Technical Executives ─────────────────────────────────────────────────────
  {
    id: "mem-004",
    name: "Sneha Kulkarni",
    role: "Head of Web Development",
    category: "Technical Executives",
    bio: "Full-stack engineer passionate about design systems and performance. Sneha architected and shipped this very website and leads the open-source projects committee, where members contribute to real-world repositories.",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "mem-005",
    name: "Karan Joshi",
    role: "Head of Competitive Programming",
    category: "Technical Executives",
    bio: "Competitive programmer rated Expert on Codeforces and 5★ on CodeChef. Karan organises weekly CP sessions, curates problem sets for internal contests, and coaches teams heading to ICPC regionals.",
    avatarUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "mem-006",
    name: "Ananya Rao",
    role: "Head of AI & Research",
    category: "Technical Executives",
    bio: "Third-year student with a published paper on transformer fine-tuning for low-resource languages. Ananya leads reading groups, demo days, and the chapter's annual AI symposium that draws speakers from academia and industry.",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
];

// ─── Derived helpers ──────────────────────────────────────────────────────────

export const upcomingEvents = events.filter((e) => e.status === "upcoming");
export const pastEvents = events.filter((e) => e.status === "past");

export const executiveBoard = teamMembers.filter(
  (m) => m.category === "Executive Board"
);
export const technicalExecutives = teamMembers.filter(
  (m) => m.category === "Technical Executives"
);

