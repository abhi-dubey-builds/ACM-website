// ─── Club & Pillars ──────────────────────────────────────────────────────────

export interface Pillar {
  /** Zero-padded display number, e.g. "01" */
  number: string;
  /** Short all-caps label shown as the section tag, e.g. "ABOUT" */
  tag: string;
  /** Full heading rendered in editorial serif */
  heading: string;
  /** Body copy paragraph(s) */
  body: string;
}

export interface ClubDetails {
  name: string;
  acronym: string;
  university: string;
  founded: number;
  tagline: string;
  /** Short one-liner shown beneath the hero headline */
  subheading: string;
  pillars: Pillar[];
}

// ─── Events ──────────────────────────────────────────────────────────────────

export type EventStatus = "upcoming" | "past";

export type EventCategory =
  | "Hackathon"
  | "Workshop"
  | "Contest"
  | "Talk"
  | "Seminar"
  | "Social"
  | "Event";

export interface ACMEvent {
  id: string;
  title: string;
  /** ISO 8601 date string, e.g. "2025-03-14" */
  date: string;
  /** Human-readable location or "Virtual" */
  location?: string;
  category: EventCategory;
  /** One-to-two sentence teaser shown on the card */
  summary: string;
  status: EventStatus;
  /** High-res Unsplash URL (w=1600) */
  imageUrl: string;
  /** Optional registration / recap link */
  ctaUrl?: string;
  /** Optional label for the CTA button */
  ctaLabel?: string;
}

// ─── Team ─────────────────────────────────────────────────────────────────────

export type TeamCategory = "Executive Board" | "Technical Executives";

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: TeamCategory;
  /** Two-to-three sentence bio */
  bio: string;
  /** Portrait URL — Unsplash or similar placeholder */
  avatarUrl: string;
  socials: SocialLinks;
}

