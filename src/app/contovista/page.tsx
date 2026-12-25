import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import {
  Hero,
  QuickSummary,
  Stack,
  Divider,
  SectionTitle,
  Statement,
  Lead,
  Subhead,
  Callout,
  SignalList,
  FeaturePair,
  Quote,
  CardGrid,
  Process,
  Figure,
  SeeNext,
} from "@/components/case/blocks";
import Reveal from "@/components/Reveal";
import s from "@/components/case/Case.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/contovista", "Contovista - Domenico Loia");

const M = "/media/case/contovista";
const png = (name: string) => ({ src: `${M}/${name}-2048.png`, srcSet: `${M}/${name}-1024.png 1024w, ${M}/${name}-2048.png 2048w` });

export default function Contovista() {
  return (
    <div className={s.page}>
      <Header />
      <main className={s.content}>
        <Hero
          mediaFade={false}
          client="Contovista"
          year="2025"
          title="Helping businesses better understand their financial health"
          media={{ ...png("hero"), caption: "Business Finance Manager" }}
          intro="I led the end-to-end design of Financial Key Metrics for Contovista's AI-powered Business Finance Manager, transforming complex transaction data into actionable financial guidance for thousands of small businesses using digital banking. Validated through two rounds of research showing faster comprehension and higher confidence in financial decisions."
          meta={[
            { label: "Role", value: "Product Design, UX Research, Prototyping", wide: "Product Designer\n\n", tablet: "Product Designer\n\n", phone: "Product Designer" },
            { label: "Team", value: "Front & Back End Developers Product Manager\nProduct Designers", phone: "Front & Back End Developers\nProduct Manager Product Designers" },
            { label: "Industry", value: "Finance, AI, B2B2C" },
            { label: "Skills", value: "Product Design\nUX Research\nPrototyping" },
          ]}
        />

        <QuickSummary
          items={[
            {
              label: "The problem",
              text: "Businesses had their transactions, but not what they meant. “Is my cash position healthy?” took an export and a spreadsheet to answer.",
            },
            {
              label: "What I did",
              text: "Led research, metric prioritisation and prototyping for Financial Key Metrics, ensuring clarity and simplifying scanning.",
            },
            {
              label: "What changed",
              text: "In testing, users understood their finances faster, trusted what they saw more and felt more confident making decisions.",
            },
          ]}
        />

        <Stack rise gap={24} className={`${s.tightTablet} ${s.afterSummary}`}>
          <Stack gap={64}>
            <Stack gap={64}>
              <Stack gap={24}>
                <Stack gap={42}>
                  <Divider />
                  <SectionTitle>**Overview**</SectionTitle>
                </Stack>
                <Statement>Users knew what they needed, but the challenge was displaying it clearly.</Statement>
                <Lead>
                  {
                    "After several months of research, prototyping and collaboration across Product, Engineering and Data teams, we introduced __**Financial Key Metrics**__, a new capability inside Contovista's Business Finance Manager that helps __**micro to small businesses**__ understand their financial situation without requiring accounting expertise."
                  }
                </Lead>
              </Stack>
              <SignalList
                title="**Key signals**"
                items={[
                  { icon: "gridDots", title: "Qualitative research to validate direction", text: "14 users across two research rounds validated the direction." },
                  { icon: "tag", title: "Prototypes to shape the final outcome", text: "2 prototype directions tested to shape the final experience. " },
                  { icon: "laptop", title: "Usability testing taught us what mattered", text: "Provide guidance to businesses in an accessible and viable way." },
                ]}
              />
            </Stack>
            <Stack gap={24}>
              <SectionTitle>**Solution**</SectionTitle>
              <Stack gap={62}>
                <Stack gap={42}>
                  <Statement>An interface that gives businesses clear financial signals and guidance, so they can decide with confidence.</Statement>
                  <FeaturePair
                    items={[
                      {
                        video: `${M}/cash-runway.mp4`,
                        caption: "More control, without the complexity",
                        label: "More control, without the complexity",
                        title: "Cash Runway",
                        text: "Users see at a glance how long their cash will last, with clear thresholds (risky, recommended, stable) and the option to take action if needed, taking advantage of a list of recommendations provided.",
                      },
                      {
                        video: `${M}/cash-out.mp4`,
                        caption: "Clear signals",
                        label: "Clear signals",
                        title: "High cash out detection",
                        text: "When monthly cash out is significantly higher than the previous month (increased >20%), users get a clear, high-signal notification that links directly to the costs that caused it.",
                      },
                    ]}
                  />
                </Stack>
                <Divider />
              </Stack>
            </Stack>
          </Stack>

          <SectionTitle>{"\n**Why it mattered**"}</SectionTitle>
          <Lead>
            {
              'Throughout research while working on the BFM Strategy revealed a crucial information: users don\'t lack data, they lack *understanding* of it. Bank transactions told them what happened, but not what it meant. Owners couldn\'t easily answer questions like "is my cash position healthy?" or "are my costs trending the wrong way?" without exporting data and building their own views. \n\n'
            }
          </Lead>
          <Quote kicker="How might we">help businesses understand their financial situation, given their limited financial literacy?</Quote>
          <SectionTitle>{"\n**Constrains & challenges**"}</SectionTitle>
          <CardGrid
            items={[
              { icon: "currency", title: "Lack of financial expertise", text: "Dashboard and Analytics showed pure numbers, leaving interpretation to the business." },
              { icon: "userCircle", title: "Limited user access", text: "No direct contact with end users, constrained budget and no dedicated research resources. " },
              {
                icon: "gauge",
                title: "B2B2C complexity",
                text: "The product lives inside partner banks' environments. Decisions had to work across interfaces, within Contovista's system.",
              },
              { icon: "clock", title: "Lean team, fast deadlines", text: "Research and prototyping had to fit a tight timeframe without compromising the quality of findings." },
            ]}
          />
        </Stack>

        <Stack rise gap={42}>
          <Divider />
          <Stack gap={24}>
            <SectionTitle>**My process**</SectionTitle>
            <Process
              steps={[
                {
                  title: "User Research: Acquire Knowledge",
                  text: "I ran 1:1 sessions to map how small business owners currently track financial health: which tools they use, which metrics they monitor and where their understanding breaks down.",
                },
                {
                  title: "Secondary Research",
                  text: "I conducted Competitors Analysis and used external sources, including Harvard Business School studies and Federal Reserve data on small business financial literacy to pressure-test assumptions.",
                },
                {
                  title: "User Research: Metric Prioritization",
                  text: "A second round to validate which metrics would be most meaningful and actionable, giving the users the chance to do card sorting and motivate their selection. This directly informed which candidates to take into prototyping and which to cut.",
                },
                {
                  title: "Prototype Testing",
                  text: "Test and assess whether users can interpret and understand metrics at a glance, trust what they see and engage naturally with alerts, in-depth data. As well as eagerness to return regularly, building the habit.",
                },
              ]}
            />
          </Stack>
        </Stack>

        <Stack rise gap={24} className={s.tightTablet}>
          <Subhead>Cross-functional collaboration</Subhead>
          <Lead>
            After each round I synthesised findings into shared documents and ran structured reviews with the Product Manager and Engineers, aligning the team on
            priorities before moving to the next iteration. I collaborated with the Product Manager to prioritize the metrics and map them cross checking data and
            technical feasibility.
          </Lead>
        </Stack>

        <Stack rise gap={24} className={s.tightTablet}>
          <SectionTitle>{"\n**Conclusions**"}</SectionTitle>
          <Subhead>The decision that shaped the outcome</Subhead>
          <Lead>
            {
              "Looking back, the success of the project didn't come from individual screens. It came from a handful of product decisions that changed the experience. __We stopped reporting data and started explaining it.__\n\nInstead of asking users to interpret financial metrics themselves, every insight explains what happened, why it matters and when attention is required.\n\n"
            }
          </Lead>
          <Subhead>Looking back</Subhead>
          <Lead>
            {
              "Research consistently showed that participants understood financial concepts faster, trusted the information more and felt significantly more confident making decisions. For me, the project reinforced something that continues to shape how I design products today. "
            }
          </Lead>
          <Callout>People rarely need more information. They need help understanding the information they already have.</Callout>
          <Lead>{"Designing Financial Key Metrics wasn't about building another dashboard, it was about designing confidence.\n\n"}</Lead>
          <Subhead>Design System contribution</Subhead>
          <Lead>
            {
              "The components used for Financial Key Metrics were added to Contovista's design system, giving the team a reusable foundation for future data-heavy features.\n\nDesigning Financial Key Metrics wasn't about building another dashboard, it was about designing confidence."
            }
          </Lead>
        </Stack>

        <Stack gap={84} className={s.closing}>
          <Reveal><Figure {...png("components")} caption="Design system components" /></Reveal>
          <SeeNext slugs={["lisk", "aiaibot"]} />
        </Stack>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
