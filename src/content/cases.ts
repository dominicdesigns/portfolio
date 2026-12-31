export type ImpactIcon = "users" | "target";

export type Media = { src: string; poster?: string; label: string; background?: string };

export type CaseStudy = {
  slug: string;
  name: string;
  headline: string;
  description: string;
  impact?: { icon: ImpactIcon; text: string };
  role: string;
  industry: string;
  media: Media[];
};

export const CASES: CaseStudy[] = [
  {
    slug: "contovista",
    name: "Contovista",
    headline: "Helping businesses better understand their financial health",
    description:
      "I led the end-to-end design of Financial Key Metrics for Contovista's AI-powered Business Finance Manager, turning complex transaction data into clear financial guidance for thousands of small businesses.",
    impact: {
      icon: "users",
      text: "Validated with 14 users across two rounds, faster comprehension and higher confidence.",
    },
    role: "Product Designer",
    industry: "Fintech, AI",
    media: [
      { src: "/media/contovista-dashboard.mp4", poster: "/media/contovista-dashboard.webp", label: "Dashboard" },
      { src: "/media/contovista-analytics.mp4", poster: "/media/contovista-analytics.webp", label: "Analytics" },
      { src: "/media/contovista-components-display.png", label: "Components", background: "#f8faf9" },
    ],
  },
  {
    slug: "lisk",
    name: "Lisk",
    headline: "Designing a secure mobile crypto wallet",
    description:
      "As the first designer at Lisk, I designed the Lisk Mobile Wallet alongside the existing desktop wallet: an intuitive and secure app to send LSK tokens, view transaction history and manage account balances.",
    impact: { icon: "target", text: "+30% task completion rate on creating an account with passphrase." },
    role: "UI/UX Designer",
    industry: "Blockchain",
    media: [
      { src: "/media/lisk-onboarding.mp4", poster: "/media/lisk-onboarding.jpg", label: "Onboarding" },
      { src: "/media/lisk-discreet-mode.mp4", poster: "/media/lisk-discreet-mode.jpg", label: "Discreet mode" },
      { src: "/media/lisk-home.mp4", poster: "/media/lisk-home.jpg", label: "Home" },
    ],
  },
  {
    slug: "aiaibot",
    name: "Aiaibot",
    headline: "Simplifying NLP for non-expert users",
    description:
      "As UI/UX Designer in a team of 25 people, my primary role was to simplify the experience of our NLP platform for non-expert users, while keeping it flexible for advanced users who needed more control.",
    role: "UI/UX Designer",
    industry: "IT, Machine Learning",
    media: [
      { src: "/media/aiaibot-training-reports.jpg", label: "Training and reports" },
      { src: "/media/aiaibot-classifier.jpg", label: "Classifier workspace", background: "#f8f9fb" },
      { src: "/media/aiaibot-storybook.jpg", label: "Storybook", background: "#f6f7f9" },
    ],
  },
  {
    slug: "unexpected-italy",
    name: "Unexpected Italy",
    headline: "Transforming the tourism experience",
    description:
      "Redesigning the website and experience for Unexpected Italy, a platform that curates a network of local and independent partners offering authentic, off-the-beaten-path experiences for conscious travelers.",
    role: "Web Designer",
    industry: "Travel",
    media: [
      { src: "/media/unexpected-italy-about.jpg", label: "About us", background: "#9fb46a" },
      { src: "/media/unexpected-italy-homepage.jpg", label: "Homepage", background: "#ecebea" },
      { src: "/media/unexpected-italy-local-hosts.jpg", label: "Local hosts", background: "#ecebea" },
    ],
  },
];
