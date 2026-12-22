/* Every line of text in the 3D hero, as set on the live site. */
export const HERO_TEXTS = {
  greeting: "Ciao! What's happening today?",
  design: "Back to crafting pixels.",
  bake: "Let's bake something",
  ride: "Ready to ride.",
  shoot: "Good light today.",
  relax: "Ahh, giusto 5 minuti di relax.",
  bakeIn: "In they go.",
  bakeTime: "Twenty minutes and they are ready.",
  bakeOut: "Super warm.",
  click: "Click.",
  thinkIdle: ["What are we up to today?", "Time for some pixels? Hit the desk.", "Hungry? Let's head to the kitchen."],
  thinkDesign: ["What if the card collapsed?", "One more iteration.", "Is that 8 or 16 px?", "Prototype it first."],
  thinkRide: [
    "Tailwind, please.",
    "Ride to the Albis pass?",
    "Tyres look fine.",
    "Coffee stop halfway?",
    "Legs feel good today.",
    "Lake loop or hills?",
  ],
  thinkShoot: ["One more shot.", "Golden hour soon.", "Time to capture some memories.", "That light though."],
  thinkRelax: ["Time to chill.", "Let's do some meditation.", "Window open & sound of rain.", "Relaxing music 🎶"],
  title: "I’m Domenico,",
  subIdle:
    "an Italian product designer building end-to-end digital experiences that make complex products feel simple.",
  subDesign: "a neapolitan product designer crafting end-to-end digital experiences.",
  subBake: "a neapolitan product designer who usually has something in the oven.",
  subRide: "a neapolitan product designer with 2,300 km on the road bike this year.",
  subShoot: "a neapolitan product designer with a compact camera always in my pocket.",
  subRelax: "a neapolitan product designer, currently on a short break.",
  hint: "Move me around or point to a location for an activity.",
  loading: "Almost there! Setting up the space…",
};

/* the card above Domenico while he sits at the desk */
export const HERO_CASES = {
  label: "On my desk",
  cta: "View case study",
  top: 56,
  cardMs: 60 * 1000,
  items: [
    { title: "Contovista", tag: "Fintech · AI", line: "Financial assistant for businesses", href: "/contovista", img: "/media/hero-case-contovista.jpg" },
    { title: "Aiaibot", tag: "Machine learning", line: "Simplifying NLP for non-expert users", href: "/aiaibot", img: "/media/hero-case-aiaibot.jpg" },
    { title: "Lisk", tag: "Blockchain", line: "Building a crypto mobile wallet from scratch", href: "/lisk", img: "/media/hero-case-lisk.jpg" },
    { title: "Unexpected Italy", tag: "Travel", line: "Transforming the tourism experience", href: "/unexpected-italy", img: "/media/hero-case-unexpected-italy.jpg" },
  ],
};

/* layout settings, as on the live site */
export const HERO_LAYOUT = {
  gutter: 0,
  topInset: 24,
  roomTop: 0,
  roomTopPhone: 62,
  roomBottom: 72,
  headroom: 40,
};
