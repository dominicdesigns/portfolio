import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Hero, Stack, SectionTitle, Lead, Picture } from "@/components/case/blocks";
import Reveal from "@/components/Reveal";
import s from "@/components/case/Case.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/unexpected-italy", "Unexpected Italy - Domenico Loia");

const M = "/media/case/unexpected-italy";

export default function UnexpectedItaly() {
  return (
    <div className={s.page}>
      <Header />
      <main className={`${s.content} ${s.contentLoose}`}>
        <Hero
          client="Unexpected Italy"
          year="2025"
          title="Transforming the tourism experience"
          media={{ plain: true, src: `${M}/hero.png`, ratio: 4 / 3, radius: 16, caption: "Unexpected Italy" }}
          intro="Unexpected Italy curates a network of local, independent partners to offer authentic, off-the-beaten-path experiences for conscious travelers. Their platform directly connects users with these unique, sustainable, and untouched regional destinations to promote responsible tourism."
          meta={[
            { label: "Role", value: "Web Designer" },
            { label: "Team", value: "Front & Back End Developers\nProduct Manager" },
            { label: "Industry", value: "Travel Arrangements" },
            { label: "Year", value: "2025" },
          ]}
          compact
          topPad={[1, 2]}
        />

        <Stack rise gap={24} className={s.tightTablet}>
          <SectionTitle>{"\n**2025 · Transforming tourism into a sustainable, local-first digital experience.**"}</SectionTitle>
          {/* one text block on the live page: its paragraphs sit with no gap between them */}
          <div>
            <Lead>
              {"Most travel platforms are built for mass tourism.\n**Unexpected Italy is built for someone discovering a territory through the eyes of a local.**"}
            </Lead>
            <Lead>{"\nWe designed the product to reflect that from the first screen."}</Lead>
            <Lead>
              {
                "Design approach: let the territory lead, let the locals speak.\n\nInstead of explaining the platform in abstract, we put real craftsmen, boutique winemakers, and real product UI front and centre."
              }
            </Lead>
            <Lead>
              {
                "\nThe product shows how it works: building an authentic route, bypassing tourist traps, supporting true local businesses. Always grounded in real people doing it: olive farmers, artisans, small family teams. Each section pairs the interface with what’s actually happening around it. You see the product in use, not in isolation.\n\n"
              }
            </Lead>
            <Lead>
              {
                "The goal was to make the ethical, responsible model feel clear without needing to explain it.\n\nWhile I did the website design, development was handled by the internal team at Unexpected Italy."
              }
            </Lead>
          </div>
        </Stack>

        <Reveal><Picture src={`${M}/website.png`} ratio={6126 / 15286} radius={16} alt="Unexpected Italy website" /></Reveal>
        <Reveal><Picture src={`${M}/screens.png`} ratio={7590 / 5314} /></Reveal>
        <Reveal><Picture src={`${M}/closing.png`} ratio={4446 / 2152} /></Reveal>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
