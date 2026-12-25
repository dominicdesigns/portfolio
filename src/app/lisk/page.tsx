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
  SignalList,
  ImpactGrid,
  MediaSection,
  Video,
  Figure,
  Picture,
  NumberedList,
  Process,
  SeeNext,
} from "@/components/case/blocks";
import Reveal from "@/components/Reveal";
import s from "@/components/case/Case.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/lisk", "Lisk Mobile - Domenico Loia");

const M = "/media/case/lisk";
/* the original files from Framer: re-encoding them only made them larger */
const png = (name: string) => ({ src: `${M}/${name}.png` });

export default function Lisk() {
  return (
    <div className={s.page}>
      <Header />
      <main className={`${s.content} ${s.contentLoose}`}>
        <Hero
          client="Lisk"
          year="2018-2019"
          title="Designing a secure mobile crypto wallet"
          media={{ video: true, src: `${M}/hero.mp4`, poster: `${M}/hero-poster.jpg`, caption: "Lisk Mobile wallet" }}
          intro="The Lisk Mobile wallet allows you to easily transfer LSK tokens to others, view your transaction history and account balance. Given the ease of use and accessibility of smartphones, Lisk Mobile aims to attract all the users of Lisk in general. Every user needs an easy to use and customizable wallet in their smartphone for easy and fast transfers and status updates."
          meta={[
            { label: "Role", value: "UI/UX Designer" },
            { label: "Team", value: "Front & Back End Developers\nProduct Manager\nQA Engineers" },
            { label: "Industry", value: "Blockchain" },
            { label: "Skills", value: "UX Research\nUser Testing\nPrototyping" },
          ]}
          topPad={[2, 2]}
        />

        <QuickSummary
          items={[
            {
              label: "The problem",
              text: "In 2018, crypto was new to most people, require users to familiarize with numerous new concepts. Lisk didn't store passwords, so a lost passphrase meant a lost account.",
              wide: "In 2018, crypto was new and unfamiliar to most people. Lisk didn’t store passwords, so a lost passphrase meant a lost account.",
              tablet: "In 2018, crypto was new and unfamiliar to most people. Lisk didn’t store passwords, so a lost passphrase meant a lost account.",
            },
            {
              label: "What I did",
              text: "As first designer, led research, prototyping and testing for Lisk Mobile, with onboarding that guides users and protects their passphrase.",
              wide: "As first designer, led research, prototyping and testing for Lisk Mobile, with onboarding that keeps the passphrase safe.",
              tablet: "As first designer, led research, prototyping and testing for Lisk Mobile, with onboarding that keeps the passphrase safe.",
            },
            {
              label: "What changed",
              text: "In testing, users understood why the passphrase mattered before committing to it. Task completion rate on sign up went up 30%.",
            },
          ]}
        />

        <SignalList
          title="**Key challenges**"
          items={[
            {
              icon: "bitcoin",
              title: "Lack of familiarity with crypto",
              text: "Designing a user experience that educated and guided users through this learning curve was essential.",
            },
            {
              icon: "keyhole",
              title: "The 12-words passphrase",
              text: "The requirement of a UX solution that emphasized the importance of passphrase management.",
            },
            {
              icon: "scales",
              title: "Striving for the right balance",
              text: "Determining which features to prioritize and how to present them in an intuitive manner.",
            },
          ]}
        />

        <Stack rise gap={24} className={s.tightTablet}>
          <Stack gap={62}>
            <Stack gap={24}>
              <SectionTitle>**Impact**</SectionTitle>
              <ImpactGrid
                items={[
                  {
                    value: "+10%",
                    label: "90-day retention",
                    text: "for active users, following clearer eligibility and onboarding around passphrase management.",
                  },
                  {
                    value: "+30%",
                    label: "Task completion rate on sign up",
                    text: "reached through repeated rounds of testing and refinement of the flow. This helped reduce drastically lost access incidents.",
                  },
                ]}
              />
            </Stack>
            <Statement>The Solution: Lisk Mobile Wallet</Statement>
          </Stack>
          <Stack gap={64}>
            <Lead>
              {
                "Lisk Mobile App launched in October 4, 2018 at Lisk Berlin Meetup and it was successful. The Lisk Mobile App __**has significantly improved accessibility and engagement**__ by providing a user-friendly mobile platform for managing LSK tokens, staking, and interacting with the Lisk blockchain, making it easier for both technical and non-technical users to participate.\n\nThis has led to increased adoption, enhanced community involvement, and a stronger, more decentralized Lisk ecosystem. The community shared with us great feedback, and helped us further improve the initial concept."
              }
            </Lead>
            <Stack gap={84}>
              <MediaSection
                title="**Onboarding**"
                text="Designed to to build trust before asking for commitment. The onboarding shows the value first and sets clear expectations, letting users start account creation feeling confident rather than overwhelmed."
              >
                <Video src={`${M}/onboarding.mp4`} label="Onboarding flow" />
              </MediaSection>
              <MediaSection
                title="**Account creation**"
                text="Structured account creation flow to ensure the user would store the passphrase safely and verify it before proceeding to the final steps."
              >
                <Video src={`${M}/account-creation.mp4`} label="Account creation flow" />
              </MediaSection>
              <MediaSection
                title="**Sign in**"
                text="Face ID and Touch ID capabilities introduced to overcome the challenge of manually entering every login the 12-word passphrase. This contributed to remove the friction from the typically exhaustive login process of cryptocurrency wallets."
              >
                <Figure {...png("sign-in")} caption="Sign in" ratio={4001 / 2251} framed />
              </MediaSection>
              <MediaSection title="**Home Activity**" text="Lightweight home screen displaying a quick overview of the account's recent activity.">
                <div className={s.wide169}>
                  <Figure {...png("home")} caption="Home activity" ratio={5000 / 2734} framed />
                </div>
              </MediaSection>
            </Stack>
          </Stack>
        </Stack>

        <Stack rise gap={24} className={`${s.tightTablet} ${s.liskProcess}`}>
          <Stack gap={64} className={s.liskProcessHead}>
            <Divider />
            <Statement>The process</Statement>
          </Stack>
          <Lead>
            {
              "We started inside with the Ideation phase, sketching the initial wireframes basing it off the desktop application, starting with must-have functionalities. It needed to be organized, allowing them to perform their tasks frictionlessly.Based on the experiences of our previous research team and the development of the Lisk Desktop wallet, we had the chance to include their knowledge into the mobile application.\n\nWe then focused on who is going to use it and what's the benefit they would get out of it, by offering a convenient addition for enhanced usability and overall convenience, as you can access your account anywhere you can take your mobile device. With the information from our desktop application, we created a minimum viable product (MVP) roadmap."
            }
          </Lead>
          <Subhead>Target</Subhead>
          <Lead>
            The target user base at Lisk are developers and companies looking to get their ideas bootstrapped onto a blockchain, as well as crypto holders (basic
            users) and delegates (experienced users) deeply invested in Lisk applications.
          </Lead>
          <Subhead>Analysis</Subhead>
          <Lead>
            The most common pain point identified was the need for better accessibility and functionality without overwhelming users with unnecessary complexity.
          </Lead>
        </Stack>

        <Reveal><Picture src={`${M}/analysis.png`} ratio={4 / 3} alt="" /></Reveal>

        <Stack rise gap={24} className={s.tightTablet}>
          <SectionTitle>**Information architecture**</SectionTitle>
          <div>
            <Lead>
              {
                "Information architecture helped us to better understand the complexity and future functionality we want to include in the Lisk Mobile Application.\n\n"
              }
            </Lead>
            <NumberedList
              items={[
                "**Home: **Main wallet overview for the user, which includes informations such as: address, balance, conversion rate. The main role of the home view is to showcase all the recent activities, meaning incoming and outgoing transactions of the account. As an user, you can enable the discreet mode, that allows users to hide sensitive data, such as amounts (either activity feed and transaction details) and balance, when they are in a public area and/or surrounded by people.\n\n",
                "**Transaction Detail: **Here the user can find information related to a specific transaction, such as: sender, recipient, transaction fee, confirmations and transaction ID.\n\n",
                "**Request: **The request page allows users to easily request a given token, offering the possibility to share the QR code that includes account information as well as amount requested, if included.\n\n",
                "**Send: **Send tokens to a given account, by easily pasting their address or scanning the code of the given receiver.\n\n",
                "**Bookmarks: **Through this view users can simply add, edit or remove their favorite or most used accounts.\n\n",
                "**Settings: **Here the user can manage their security access information, change the look of the app and gather more information about Lisk.",
              ]}
            />
          </div>
          <Subhead>Product requirements</Subhead>
          <NumberedList
            items={[
              "A way for users to manage and check their account activity.",
              "A way for users to send tokens to other accounts, for the given token selected.",
              "A way for users to request tokens from a given account.",
              "A clear arrangement of the informations.",
              "Timely and not over-whelming application.",
            ]}
          />
        </Stack>

        <Stack rise gap={24} className={s.tightTablet}>
          <SectionTitle>**How I validated the designs**</SectionTitle>
          <Stack gap={64}>
            <Stack gap={52}>
              <Lead>
                Decisions made for this platform have been based on the insights we gathered through our user interviews in the research stage of this project.
                However, an appropriate next step would be to test our assumptions and validate the user experience choices that we have made.
              </Lead>
              <Process
                wide
                steps={[
                  {
                    title: "User Research: Acquire Knowledge",
                    text: "Basic and more-advanced users. We want to make sure that the interface is clear and efficient to use for different target groups and we gather as much feedback as possible. We composed a group of circa 10 users for each persona.",
                  },
                  {
                    title: "Setting up the Environment",
                    text: "Focus on setting up the environment, ensuring that the test environment is as close to the real surroundings in which the product is expected to be used.",
                  },
                  {
                    title: "User Research: Tools Definition",
                    text: "User video recording of the user and their interaction with the screen is our pick. This is very useful for later review where you can see some details that you might have missed the first time around. We gather interaction heat-maps from users which will quantify the data in a way that you just cannot see the other way.",
                  },
                  {
                    title: "Take aways",
                    text: "Shipping was never the end. We kept iterating based on community feedback, releasing updates that fixed real issues and added features people actually asked for. Seeing the community grow and stay engaged made the work feel meaningful.",
                  },
                ]}
              />
              <Lead>
                I have left the company Feb, 2020 to pursue another adventure. It was an amazing experience working on such a wide scale application with a great
                team.
              </Lead>
            </Stack>
            <Reveal><Picture {...png("testing")} ratio={2600 / 1800} /></Reveal>
            <Reveal><Picture {...png("closing")} ratio={4592 / 2400} /></Reveal>
          </Stack>
        </Stack>

        <SeeNext slugs={["aiaibot", "unexpected-italy"]} />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
