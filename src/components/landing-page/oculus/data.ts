import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Activity,
  Brain,
  CalendarClock,
  Eye,
  GitBranch,
  PlayCircle,
  ShieldCheck,
  Star,
  Video,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  external?: boolean;
  highlight?: boolean;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type FooterColumn = {
  heading: string;
  items: NavLink[];
};

export const navLinks: NavLink[] = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Results", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#company" },
  { label: "FAQ", href: "#faq" },
];

export const primaryFeatures: Feature[] = [
  {
    title: "landing.primaryFeatures.items.0.title",
    description: "landing.primaryFeatures.items.0.description",
    icon: Eye,
  },
  {
    title: "landing.primaryFeatures.items.1.title",
    description: "landing.primaryFeatures.items.1.description",
    icon: CalendarClock,
  },
  {
    title: "landing.primaryFeatures.items.2.title",
    description: "landing.primaryFeatures.items.2.description",
    icon: ShieldCheck,
  },
];

export const advancedFeatures: Feature[] = [
  {
    title: "Body Expressions",
    description: "Track eye contact, facial affect and posture trends from video frames.",
    icon: Video,
  },
  {
    title: "Hidden Emotions",
    description: "Surface subtle sentiment shifts and tone patterns that impact delivery.",
    icon: Brain,
  },
  {
    title: "Stress ↔ Confidence Dynamics",
    description: "Measure speaking tension, confidence spikes and recovery moments over time.",
    icon: Activity,
  },
  {
    title: "Seamless Integrations",
    description: "Connect Zoom or Google Meet, or upload recordings. Export clips and insights anywhere.",
    icon: GitBranch,
  },
];

export const heroCtas = {
  primary: {
    label: "landing.hero.ctas.primary.label",
    href: "/signup",
    icon: ArrowRight,
  },
  secondary: {
    label: "landing.hero.ctas.secondary.label",
    href: "/signup?demo=true",
    icon: PlayCircle,
  },
};

export const testimonials: Testimonial[] = [
  {
    quote: "landing.testimonials.items.0.quote",
    author: "landing.testimonials.items.0.author",
    role: "landing.testimonials.items.0.role",
  },
  {
    quote: "landing.testimonials.items.1.quote",
    author: "landing.testimonials.items.1.author",
    role: "landing.testimonials.items.1.role",
  },
  {
    quote: "landing.testimonials.items.2.quote",
    author: "landing.testimonials.items.2.author",
    role: "landing.testimonials.items.2.role",
  },
  {
    quote: "landing.testimonials.items.3.quote",
    author: "landing.testimonials.items.3.author",
    role: "landing.testimonials.items.3.role",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "landing.pricing.plans.0.name",
    price: "landing.pricing.plans.0.price",
    description: "landing.pricing.plans.0.description",
    features: [
      "landing.pricing.plans.0.features.0",
      "landing.pricing.plans.0.features.1",
      "landing.pricing.plans.0.features.2",
      "landing.pricing.plans.0.features.3",
      "landing.pricing.plans.0.features.4",
    ],
    cta: "landing.pricing.plans.0.cta",
    ctaHref: "/signup",
  },
  {
    name: "landing.pricing.plans.1.name",
    price: "landing.pricing.plans.1.price",
    cadence: "landing.pricing.plans.1.cadence",
    description: "landing.pricing.plans.1.description",
    features: [
      "landing.pricing.plans.1.features.0",
      "landing.pricing.plans.1.features.1",
      "landing.pricing.plans.1.features.2",
      "landing.pricing.plans.1.features.3",
      "landing.pricing.plans.1.features.4",
      "landing.pricing.plans.1.features.5",
      "landing.pricing.plans.1.features.6",
    ],
    cta: "landing.pricing.plans.1.cta",
    ctaHref: "/signup",
    highlight: true,
  },
  {
    name: "landing.pricing.plans.2.name",
    price: "landing.pricing.plans.2.price",
    cadence: "landing.pricing.plans.2.cadence",
    description: "landing.pricing.plans.2.description",
    features: [
      "landing.pricing.plans.2.features.0",
      "landing.pricing.plans.2.features.1",
      "landing.pricing.plans.2.features.2",
      "landing.pricing.plans.2.features.3",
      "landing.pricing.plans.2.features.4",
      "landing.pricing.plans.2.features.5",
      "landing.pricing.plans.2.features.6",
      "landing.pricing.plans.2.features.7",
    ],
    cta: "landing.pricing.plans.2.cta",
    ctaHref: "mailto:sales@audiodata.ai",
    external: true,
  },
];

export const faqs: FAQItem[] = [
  {
    question: "landing.faq.items.0.question",
    answer: "landing.faq.items.0.answer",
  },
  {
    question: "landing.faq.items.1.question",
    answer: "landing.faq.items.1.answer",
  },
  {
    question: "landing.faq.items.2.question",
    answer: "landing.faq.items.2.answer",
  },
  {
    question: "landing.faq.items.3.question",
    answer: "landing.faq.items.3.answer",
  },
  {
    question: "landing.faq.items.4.question",
    answer: "landing.faq.items.4.answer",
  },
];

export const footerLinks: FooterColumn[] = [
  {
    heading: "landing.footer.columns.0.heading",
    items: [
      { label: "landing.footer.columns.0.links.0", href: "#product" },
      { label: "landing.footer.columns.0.links.1", href: "#pricing" },
      { label: "landing.footer.columns.0.links.2", href: "#docs" },
      { label: "landing.footer.columns.0.links.3", href: "#docs" },
    ],
  },
  {
    heading: "landing.footer.columns.1.heading",
    items: [
      { label: "landing.footer.columns.1.links.0", href: "#company" },
      { label: "landing.footer.columns.1.links.1", href: "#blog" },
      { label: "landing.footer.columns.1.links.2", href: "#company" },
      { label: "landing.footer.columns.1.links.3", href: "mailto:hello@audiodata.ai" },
    ],
  },
  {
    heading: "landing.footer.columns.2.heading",
    items: [
      { label: "landing.footer.columns.2.links.0", href: "#testimonials" },
      { label: "landing.footer.columns.2.links.1", href: "#faq" },
      { label: "landing.footer.columns.2.links.2", href: "https://status.example.com" },
      { label: "landing.footer.columns.2.links.3", href: "#docs" },
    ],
  },
  {
    heading: "landing.footer.columns.3.heading",
    items: [
      { label: "landing.footer.columns.3.links.0", href: "#privacy" },
      { label: "landing.footer.columns.3.links.1", href: "#terms" },
      { label: "landing.footer.columns.3.links.2", href: "#cookies" },
    ],
  },
];

export const ratingIcon = Star;
export const listIcon = CheckCircle2;
export const pricingCheckIcon = Check;

