import type { Metadata } from "next";
import styles from "./page.module.css";
import ActivityCard from "./components/ActivityCard";
import FaqSection from "./components/FaqSection";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import GitHubLink from "./components/GitHubLink";
import Header from "./components/Header";
import HeroPreview from "./components/HeroPreview";
import PromptCard from "./components/PromptCard";
import QuestionCard from "./components/QuestionCard";
import SetupSection from "./components/SetupSection";
import StatementBanner from "./components/StatementBanner";

export const metadata: Metadata = {
  title: "Agent Monitor — Answer your agent without leaving what you're doing",
  description:
    "A small Windows 11 overlay that lets you see and answer Claude Code prompts without leaving what you're doing.",
  alternates: {
    canonical: "https://agent-monitor.debojyotighosh.com/",
  },
  openGraph: {
    url: "https://agent-monitor.debojyotighosh.com/",
  },
};

// TODO: Pending fixes
// 1. The download CTA should always be visible, irrespective of the scroll position
// 2. Consider having a "Download Agent Monitor" primary CTA, and a "Star on Github" secondary CTA
// 3. Make the session cards interactable. Fix the icons in session cards. Make the glow pulse
// 4. Make "things happen" on scroll
// 5. Include the config. Don't rely on people visiting the repo - few will do that
//    Hopefully the config itself can be streamlined by a plugin (or something else) in the near future
// 6. Add a Windows 11 taskbar to the splash section
// 7. The text color in the pink section ("Your agents do the work...") in the middle of the page should dynamically change depending on the scroll position

export default function AgentMonitor() {
  return (
    <div className={styles.page} id="top">
      <Header />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroGlow} />
          <div className={styles.heroCopy}>
            <h1>
              <span>Answer </span>
              <em>your agent</em>
              <br />
              without leaving
              <br />
              what you’re doing
            </h1>
            <p>
              Agent Monitor is a small overlay for Windows 11 that stays on top
              of other windows. When a Claude Code Session needs you, you’ll see
              it, even if you’re reading or watching something, and you can
              answer right there.
            </p>
            <div className={styles.heroActions}>
              <GitHubLink />
              <span>Free and open source. Runs only on your PC.</span>
            </div>
          </div>
          <HeroPreview />
        </section>

        <section className={styles.features} aria-label="Features">
          <div className={styles.featureRow}>
            <div className={styles.featureCopy}>
              <p className={styles.eyebrow}>Never miss a waiting Session</p>
              <h2>See it the moment Claude stops for you</h2>
              <p>
                A card that Needs you jumps to the front and glows, and its Hold
                counts down. When a Session finishes replying, its card pulses
                green as it turns Idle.
              </p>
            </div>
            <div className={`${styles.demoPanel} ${styles.promptDemo}`}>
              <PromptCard idleCard />
            </div>
          </div>

          <div className={`${styles.featureRow} ${styles.featureRowReverse}`}>
            <div className={styles.featureCopy}>
              <p className={styles.eyebrow}>Answer without switching windows</p>
              <h2>Allow, Deny or answer Claude’s question right on the card</h2>
              <p>
                Always allow lists the exact rule it would add. Questions take
                one option or several, with a box for your own answer. Whichever
                answer comes first wins, here or in VS Code.
              </p>
            </div>
            <div className={`${styles.demoPanel} ${styles.questionDemo}`}>
              <QuestionCard />
            </div>
          </div>

          <div className={styles.featureRow}>
            <div className={styles.featureCopy}>
              <p className={styles.eyebrow}>See what each Session is doing</p>
              <h2>Every Step, in order</h2>
              <p>
                Click a card to see each tool call and whether it worked.
                Subagent work sits indented inside its parent, with its final
                report at the end.
              </p>
            </div>
            <div className={`${styles.demoPanel} ${styles.activityDemo}`}>
              <ActivityCard />
            </div>
          </div>

          <div className={styles.benefits}>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden="true">↗</div>
              <h3>Stays out of your way</h3>
              <p>
                It never takes keyboard focus, and clicks pass through its empty
                parts. Ctrl+Alt+A shows and hides it.
              </p>
            </article>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden="true">◈</div>
              <h3>Private by design</h3>
              <p>
                It listens only on 127.0.0.1, rejects requests without your
                shared secret and writes nothing about your Sessions to disk.
              </p>
            </article>
          </div>
        </section>

        <StatementBanner />
        <SetupSection />
        <FaqSection />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
