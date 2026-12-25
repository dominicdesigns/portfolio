import { optimized, posterUrl } from "./img";

/* The first image of each case study, exactly as its page asks for it (components/case/blocks, Hero), so
   PageSwipe can have it ready before the visitor opens the page. Keep in step with the pages' `media`. */
const M = "/media/case";
const WIDE = "(max-width: 1104px) 100vw, 1024px";

export type HeroImage = { src: string; srcSet?: string; sizes?: string };

export const CASE_HEROES: Record<string, HeroImage> = {
  "/contovista": optimized(`${M}/contovista/hero-2048.png`, WIDE),
  "/lisk": { src: posterUrl(`${M}/lisk/hero-poster.jpg`, 1024)! },
  "/aiaibot": optimized(`${M}/aiaibot/hero.png`, WIDE),
  "/unexpected-italy": optimized(`${M}/unexpected-italy/hero.png`, WIDE),
};
