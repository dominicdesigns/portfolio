/* The Work page cards, as set on the live page (domenicoloia.com/work). */

export type WorkMedia =
  | { kind: "video"; src: string; poster: string }
  /** `mobile`: the image the live page shows at tablet and phone sizes, where it differs */
  | { kind: "image"; src: string; srcSet?: string; mobile?: { src: string; srcSet?: string } };

export type WorkCard = {
  slug: string;
  name: string;
  subtitle: string;
  tags: [string, string];
  media: WorkMedia;
};

const png = (name: string) => ({
  kind: "image" as const,
  src: `/media/work/${name}-2048.png`,
  srcSet: `/media/work/${name}-1024.png 1024w, /media/work/${name}-2048.png 2048w`,
});

export const WORK: WorkCard[] = [
  {
    slug: "contovista",
    name: "Contovista",
    subtitle: "Support better decision making",
    tags: ["B2B2C", "AI, Product Design"],
    media: { kind: "video", src: "/media/work/contovista.mp4", poster: "/media/work/contovista-poster.jpg" },
  },
  {
    slug: "lisk",
    name: "Lisk Mobile",
    subtitle: "Designing for a secure wallet",
    tags: ["Mobile App", "UX Research & Testing"],
    media: { kind: "video", src: "/media/lisk-home.mp4", poster: "/media/lisk-home.jpg" },
  },
  {
    slug: "aiaibot",
    name: "Aiaibot",
    subtitle: "Simplifying NLP for non-expert users",
    tags: ["B2B", "Interaction Design"],
    media: png("aiaibot"),
  },
  {
    slug: "unexpected-italy",
    name: "Unexpected Italy",
    subtitle: "Transforming the tourism experience",
    tags: ["Website", "Interaction Design"],
    media: { ...png("unexpected-italy"), mobile: png("unexpected-italy-mobile") },
  },
];

/* The "See next" cards at the end of the case studies use a different Aiaibot picture than the Work page. */
export const NEXT_MEDIA: Partial<Record<string, WorkMedia>> = {
  aiaibot: png("aiaibot-next"),
};
