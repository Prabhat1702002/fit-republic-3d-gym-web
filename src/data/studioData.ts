import logoImg from '../assets/images/fit_republic_logo_square_1797842876495.jpg';
import heroDarkImg from '../assets/images/fit_republic_hero_dark_hd_1797842877466.jpg';
import crossfitFloorImg from '../assets/images/fit_republic_crossfit_floor_indore_1797842902496.jpg';
import strengthZoneImg from '../assets/images/fit_republic_strength_zone_hd_1797842879256.jpg';

export const STUDIO_PHONE = '+91 98262 12222';
export const STUDIO_TEL = 'tel:+919826212222';
export const WHATSAPP_NUMBER = '919826212222';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  logo: logoImg,
  heroBg: heroDarkImg,
  crossfitFloor: crossfitFloorImg,
  strengthZone: strengthZoneImg,
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Programs', href: '#programs' },
  { label: '3D Goal Calculator', href: '#calculator' },
  { label: 'Studios', href: '#arena' },
  { label: 'Transformations', href: '#testimonials' },
  { label: 'Locations', href: '#locations' },
];

export interface HeroStat {
  target: number;
  suffix: string;
  decimals: number;
  label: string;
  highlight?: boolean;
}

export const HERO_STATS: HeroStat[] = [
  { target: 4.9, suffix: '★', decimals: 1, label: 'Google Rating', highlight: true },
  { target: 738, suffix: '+', decimals: 0, label: 'Verified Google Reviews' },
  { target: 2, suffix: '', decimals: 0, label: 'Indore Studios (Saket & Bypass)' },
  { target: 100, suffix: '%', decimals: 0, label: 'Coached Sessions', highlight: true },
];

export type ProgramIconName =
  | 'dumbbell'
  | 'flame'
  | 'timer'
  | 'trophy'
  | 'wind'
  | 'globe';

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  ctaLabel: string;
  whatsappMessage: string;
  icon: ProgramIconName;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'crossfit',
    title: 'CrossFit & Functional Training',
    description:
      'Daily varied WODs, Olympic barbell mastery, and functional strength circuits designed to build real-world power and stamina.',
    tag: 'Onsite Studio Coaching',
    ctaLabel: 'Try Free',
    whatsappMessage: "Hi Vineet, I'm interested in CrossFit & Functional Training.",
    icon: 'dumbbell',
  },
  {
    id: 'transformation',
    title: 'Personal Transformation',
    description:
      '1-on-1 coaching directly with Vineet Huria. Tailored fat loss, lean muscle gain, and sustainable nutrition accountability.',
    tag: '1-on-1 With Vineet Huria',
    ctaLabel: 'Apply Now',
    whatsappMessage: 'Hi Vineet, I want to start 1-on-1 Personal Transformation.',
    icon: 'flame',
  },
  {
    id: 'hiit',
    title: 'F45 & HIIT Conditioning',
    description:
      'High-energy, team-style metabolic conditioning intervals that torch calories, elevate heart rate, and keep every session electric.',
    tag: 'Group Challenges',
    ctaLabel: 'Join Class',
    whatsappMessage: "Hi Vineet, I'd like to join an F45 & HIIT Conditioning session.",
    icon: 'timer',
  },
  {
    id: 'kettlebell',
    title: 'Kettlebell & Olympic Strength',
    description:
      'Form-focused progressive overload with competition kettlebells, squat racks, and compound lifts for explosive core power.',
    tag: 'Form-Focused Strength',
    ctaLabel: 'Book Trial',
    whatsappMessage: "Hi Vineet, I'm interested in Kettlebell & Olympic Strength.",
    icon: 'trophy',
  },
  {
    id: 'mobility',
    title: 'Yoga, Mobility & Recovery',
    description:
      'Guided mobility flows, joint decompression, and breathwork to fix posture, prevent injuries, and accelerate recovery.',
    tag: 'Flexibility & Posture',
    ctaLabel: 'Learn More',
    whatsappMessage: "Hi Vineet, I'd like to try Yoga & Mobility sessions.",
    icon: 'wind',
  },
  {
    id: 'online',
    title: 'Online & Outdoor Coaching',
    description:
      'Flexible hybrid coaching via live online classes and weekend outdoor bootcamps — stay consistent wherever your schedule takes you.',
    tag: 'Online & Outdoor',
    ctaLabel: 'Get Started',
    whatsappMessage: "Hi Vineet, I'm interested in Online & Outdoor Coaching.",
    icon: 'globe',
  },
];

export type GoalOption = 'Fat Loss' | 'Muscle Gain' | 'Athletic Conditioning';
export type BranchName = 'Saket Flagship' | 'Bicholi Mardana Bypass';

export interface ArenaShowcaseItem {
  id: string;
  image: string;
  alt: string;
  badge: string;
  title: string;
  description: string;
}

export const ARENA_ITEMS: ArenaShowcaseItem[] = [
  {
    id: 'community-floor',
    image: IMAGES.crossfitFloor,
    alt: 'Fit Republic CrossFit floor with members squatting and wall motto BE CONSISTENT. WORK HARD. DOMINATE.',
    badge: 'COMMUNITY & CROSSFIT FLOOR',
    title: 'Women-Friendly, Team-Driven Atmosphere',
    description:
      'Train alongside a supportive crew under watchful coaching eyes. Every barbell lift and WOD is scaled safely for beginners and athletes alike.',
  },
  {
    id: 'strength-zone',
    image: IMAGES.strengthZone,
    alt: 'Fit Republic strength zone with Smith machine, yellow weight plates, and pull-up rig',
    badge: 'STRENGTH & CONDITIONING ZONE',
    title: 'Sanitized Studio & Pro-Grade Rigs',
    description:
      'Spotless training zones, bumper plates, kettlebells, and gender-neutral restrooms maintained to strict hygiene standards every day.',
  },
];

export interface BranchHour {
  days: string;
  hours: string;
  closed?: boolean;
}

export interface BranchInfo {
  id: 'saket' | 'bypass';
  tabLabel: BranchName;
  heading: string;
  ratingLabel: string;
  statusLabel: string;
  address: string;
  ctaLabel: string;
  whatsappMessage: string;
  hours: BranchHour[];
  footerHeading: string;
  footerAddress: string;
  footerMeta: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'saket',
    tabLabel: 'Saket Flagship',
    heading: 'Fit Republic — Saket Flagship',
    ratingLabel: '4.9★ • 492 Google Reviews',
    statusLabel: 'Mon–Sat Open',
    address:
      'Bhaskar Apartment, Saket, Gulmohar Extension, Paliwal Nagar, Indore, Madhya Pradesh 452018',
    ctaLabel: 'Book Trial at Saket',
    whatsappMessage: "Hi Vineet, I'd like to book a free trial at Saket Flagship Studio.",
    hours: [
      { days: 'Monday – Wednesday', hours: '6:30 AM – 9:00 PM' },
      { days: 'Thursday – Friday', hours: '6:00 AM – 9:00 PM' },
      { days: 'Saturday', hours: '7:00 AM – 9:00 PM' },
      { days: 'Sunday', hours: 'Closed', closed: true },
    ],
    footerHeading: 'Saket Flagship',
    footerAddress:
      'Bhaskar Apartment, Saket, Gulmohar Extension, Paliwal Nagar, Indore, MP 452018',
    footerMeta: STUDIO_PHONE,
  },
  {
    id: 'bypass',
    tabLabel: 'Bicholi Mardana Bypass',
    heading: 'Fit Republic — Bicholi Mardana Bypass',
    ratingLabel: '4.9★ • 246 Google Reviews',
    statusLabel: 'Mon–Sat Open',
    address:
      '170/3, Bypass Road, Behind Prince Hyundai, Near Snow City, Bicholi Mardana, Indore, Madhya Pradesh 452016',
    ctaLabel: 'Book Trial at Bypass Studio',
    whatsappMessage:
      "Hi Vineet, I'd like to book a free trial at Bicholi Mardana Bypass Studio.",
    hours: [
      { days: 'Monday – Friday', hours: '6:30 AM – 9:00 PM' },
      { days: 'Saturday', hours: '6:30 AM – 8:30 PM' },
      { days: 'Sunday', hours: 'Closed', closed: true },
    ],
    footerHeading: 'Bypass Studio',
    footerAddress:
      '170/3, Bypass Road, Behind Prince Hyundai, Near Snow City, Bicholi Mardana, Indore, MP 452016',
    footerMeta: 'Cards, Google Pay & NFC Accepted',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  branch: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ananya',
    quote:
      "\"Vineet sir gives personal attention to every single member's posture and form. I dropped 11 kg in 4 months without crash dieting — genuinely the best transformation studio in Indore.\"",
    name: 'Ananya Sharma',
    branch: 'Saket Flagship Member',
  },
  {
    id: 'rohan',
    quote:
      "\"Zero boredom here. One day it's CrossFit and Olympic lifts, next day F45 conditioning, kettlebells, or mobility yoga. You feel like part of an athletic team.\"",
    name: 'Rohan Deshmukh',
    branch: 'Bypass Studio Member',
  },
  {
    id: 'meera',
    quote:
      '"Super clean, women-friendly, and motivating environment. As a complete beginner to barbells, the coaches made me feel confident from day one."',
    name: 'Meera Patel',
    branch: 'Saket Flagship Member',
  },
];
