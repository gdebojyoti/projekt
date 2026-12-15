import type { Metadata } from "next";
import styles from "./page.module.css";

const GITHUB_URL = "https://github.com/gdebojyoti/agent-monitor/";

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

const setupSteps = [
  {
    title: "Run Agent Monitor",
    description:
      "Get the code from GitHub and start it from source. You need Windows 11 and a recent version of Node.",
  },
  {
    title: "Add the hooks",
    description:
      "Paste the hook settings into your Claude Code user settings, and set your shared secret.",
  },
  {
    title: "Go back to what you were doing",
    description:
      "A card appears in the top right corner for every Session. When one needs you, you’ll see it.",
  },
];

const faqs = [
  {
    question: "What happens if the overlay isn’t running?",
    answer: "Claude Code works as normal, with no errors, notes or delays.",
  },
  {
    question: "What if I don’t answer in time?",
    answer:
      "The overlay holds each prompt or question for 50 seconds, with a countdown. After that, you answer in VS Code.",
  },
  {
    question: "Does it read my code or conversations?",
    answer:
      "No. It sees only tool calls and Subagent reports, and it saves nothing about your Sessions.",
  },
  {
    question: "Does it change my Claude Code settings?",
    answer: "No. You paste the hook settings in yourself.",
  },
  {
    question: "Does it work with claude in a terminal?",
    answer:
      "It’s designed for the Claude Code extension for VS Code. Jump back can’t reach a Session running in a terminal.",
  },
  {
    question: "Does it work in Auto permission mode?",
    answer:
      "Your Sessions still show up, but Claude Code sends no permission prompts in that mode, so there’s nothing to answer.",
  },
  {
    question: "Does it run on macOS or Linux?",
    answer: "No. It runs on Windows 11 only, on the primary monitor.",
  },
  {
    question: "Does it play sounds or send notifications?",
    answer: "No. Every signal is visual, on the card itself.",
  },
  {
    question: "Is it made by Anthropic?",
    answer: "No. Agent Monitor is an independent open source project.",
  },
  {
    question: "What does it cost?",
    answer: "Nothing. It’s free and open source.",
  },
];

function AgentMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="32 29.67 202.33 202.33"
      fill="none"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M92 80H164A44 44 0 0 1 208 124H212A12 12 0 0 1 224 136V152A12 12 0 0 1 212 164H208A44 44 0 0 1 164 208H92A44 44 0 0 1 48 164H44A12 12 0 0 1 32 152V136A12 12 0 0 1 44 124H48A44 44 0 0 1 92 80ZM102 116A12 12 0 0 0 90 128V140A12 12 0 0 0 114 140V128A12 12 0 0 0 102 116ZM154 116A12 12 0 0 0 142 128V140A12 12 0 0 0 166 140V128A12 12 0 0 0 154 116ZM149.3 172.91A26 26 0 0 1 106.7 172.91A4 4 0 0 1 113.26 168.32A18 18 0 0 0 142.74 168.32A4 4 0 0 1 149.3 172.91Z"
      />
      <circle cx="216.33" cy="71.67" r="18" fill="#E8256F" />
    </svg>
  );
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.28-2.61 5.22-5.1 5.5.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function Brand() {
  return (
    <a className={styles.brand} href="#top" aria-label="Agent Monitor home">
      <AgentMark className={styles.brandMark} />
      <span>Agent Monitor</span>
    </a>
  );
}

function GitHubLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? styles.navButton : styles.primaryButton}
      href={GITHUB_URL}
      target="_blank"
      rel="noreferrer"
    >
      <GitHubMark className={styles.githubMark} />
      {compact ? "GitHub" : "Get Agent Monitor on GitHub"}
    </a>
  );
}

function PromptCard({ idleCard = false }: { idleCard?: boolean }) {
  return (
    <div className={styles.promptStack}>
      <article className={styles.promptCard}>
        <div className={styles.promptHeading}>
          <span className={`${styles.projectIcon} ${styles.projectOrange}`}>
            B
          </span>
          <span className={styles.projectName}>billing-service</span>
          <span className={styles.needsYou}>● Needs you</span>
          <span className={styles.cardIcon} aria-hidden="true">
            ↗
          </span>
          <span className={styles.cardIcon} aria-hidden="true">
            ×
          </span>
        </div>
        <p className={styles.promptSummary}>
          Add retry with backoff to the webhook handler.
        </p>
        <div className={styles.cardDivider} />
        <p className={styles.promptCopy}>
          Claude wants to use <strong>PowerShell</strong>
        </p>
        <code className={styles.command}>
          npm run test -- --watch=false src/webhooks/retry.test.ts
        </code>
        <p className={styles.projectPath}>▱ &nbsp;in D:\Work\billing-service</p>
        <div className={styles.permissionSelect}>Full input <span>⌄</span></div>
        <div className={styles.countdown}>
          <span />
          <small>38 s left</small>
        </div>
        <div className={styles.promptActions}>
          <span className={styles.denyButton}>
            ⊘ &nbsp; Deny
          </span>
          <span className={styles.allowButton}>
            ✓ &nbsp; Allow
          </span>
        </div>
      </article>
      {idleCard && (
        <div className={styles.idleCard}>
          <span className={`${styles.projectIcon} ${styles.projectBlue}`}>W</span>
          <span className={styles.projectName}>website</span>
          <span className={styles.working}>◉ &nbsp;Working</span>
          <span className={styles.cardIcon} aria-hidden="true">
            ×
          </span>
        </div>
      )}
    </div>
  );
}

function QuestionCard() {
  return (
    <article className={`${styles.promptCard} ${styles.questionCard}`}>
      <div className={styles.promptHeading}>
        <span className={`${styles.projectIcon} ${styles.projectGreen}`}>D</span>
        <span className={styles.projectName}>design-tokens</span>
        <span className={styles.needsYou}>● Needs you</span>
        <span className={styles.cardIcon} aria-hidden="true">
          ↗
        </span>
        <span className={styles.cardIcon} aria-hidden="true">
          ×
        </span>
      </div>
      <p className={styles.promptSummary}>
        Rename the spacing scale to t-shirt sizes…
      </p>
      <div className={styles.cardDivider} />
      <p className={styles.promptCopy}>Claude asks</p>
      <span className={styles.questionTag}>Approach</span>
      <p className={styles.questionTitle}>How should the old names keep working?</p>
      <div className={styles.choiceSelected}>
        <span className={styles.radioSelected} />
        <span>
          <strong>Aliases</strong>
          <small>Keep the old names as aliases for one release.</small>
        </span>
      </div>
      <div className={styles.choice}>
        <span className={styles.radio} />
        <span>
          <strong>Codemod</strong>
          <small>Rewrite every usage now.</small>
        </span>
      </div>
      <div className={styles.choice}>
        <span className={styles.radio} />
        <span>
          <strong>Break it</strong>
          <small>Remove the old names, and consumers update.</small>
        </span>
      </div>
      <div className={styles.otherOption}>Other…</div>
      <div className={styles.cardDivider} />
      <p className={styles.scopeLine}>
        <span className={styles.questionTag}>Scope</span> Choose any
      </p>
      <p className={styles.questionTitle}>Which packages should I update?</p>
      <div className={styles.chipRow}>
        <span className={styles.checkedChip}>☑ web</span>
        <span className={styles.chip}>□ mobile</span>
        <span className={styles.chip}>□ email-templates</span>
      </div>
      <div className={styles.countdown}>
        <span />
        <small>41 s left</small>
      </div>
      <span className={styles.submitButton}>
        Submit
      </span>
    </article>
  );
}

function ActivityCard() {
  return (
    <article className={`${styles.promptCard} ${styles.activityCard}`}>
      <div className={styles.promptHeading}>
        <span className={`${styles.projectIcon} ${styles.projectBlue}`}>W</span>
        <span className={styles.projectName}>website</span>
        <span className={styles.working}>◉ &nbsp;Working</span>
        <span className={styles.cardIcon} aria-hidden="true">
          ↗
        </span>
        <span className={styles.cardIcon} aria-hidden="true">
          ×
        </span>
      </div>
      <p className={styles.promptSummary}>
        Fix the flaky login test in auth.spec.ts
      </p>
      <div className={styles.cardDivider} />
      <p className={styles.promptCopy}>Steps</p>
      <div className={styles.activityStep}>✓ &nbsp; Read &nbsp; <code>src/auth/login.ts</code></div>
      <div className={styles.activityStep}>✓ &nbsp; Grep &nbsp; <code>retryCount</code></div>
      <div className={styles.failedStep}>⊗ &nbsp; PowerShell &nbsp; <code>npm test -- auth.spec.ts</code></div>
      <div className={styles.outputPanel}>
        <small>Input</small>
        <p>command</p>
        <code>npm test -- auth.spec.ts</code>
        <p>description</p>
        <code>Run the auth tests</code>
        <p className={styles.errorLabel}>Error</p>
        <code>FAIL tests/auth.spec.ts<br />× logs in after a retry (5012 ms)<br />Tests: 2 failed, 14 passed</code>
      </div>
      <div className={styles.activityStep}>✓ &nbsp; Subagent: Explore</div>
      <div className={styles.nestedStep}>✓ &nbsp; Glob &nbsp; <code>**/*.spec.ts</code></div>
      <div className={styles.nestedStep}>✓ &nbsp; Read &nbsp; <code>tests/auth.spec.ts</code></div>
      <div className={styles.activityStep}>✓ &nbsp; Subagent finished: Explore</div>
      <div className={styles.activityStep}>✓ &nbsp; Edit &nbsp; <code>src/auth/login.ts</code></div>
    </article>
  );
}

function HeroPreview() {
  return (
    <div
      className={styles.heroPreview}
      role="img"
      aria-label="Agent Monitor cards displayed over a sunset desktop background"
    >
      <div className={styles.sun} />
      <div className={styles.mountainBack} />
      <div className={styles.mountainMiddle} />
      <div className={styles.mountainFront} />
      <div className={styles.heroNotifications}>
        <PromptCard idleCard />
      </div>
    </div>
  );
}

export default function AgentMonitor() {
  return (
    <div className={styles.page} id="top">
      <nav className={styles.nav} aria-label="Main navigation">
        <Brand />
        <div className={styles.desktopLinks}>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
          <GitHubLink compact />
        </div>
        <details className={styles.mobileMenu}>
          <summary aria-label="Toggle navigation menu">
            <span />
            <span />
            <span />
          </summary>
          <div className={styles.mobileMenuLinks}>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQ</a>
            <GitHubLink compact />
          </div>
        </details>
      </nav>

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
              <div className={styles.benefitIcon} aria-hidden="true">
                ↗
              </div>
              <h3>Stays out of your way</h3>
              <p>
                It never takes keyboard focus, and clicks pass through its empty
                parts. Ctrl+Alt+A shows and hides it.
              </p>
            </article>
            <article className={styles.benefitCard}>
              <div className={styles.benefitIcon} aria-hidden="true">
                ◈
              </div>
              <h3>Private by design</h3>
              <p>
                It listens only on 127.0.0.1, rejects requests without your
                shared secret and writes nothing about your Sessions to disk.
              </p>
            </article>
          </div>
        </section>

        <section className={styles.statement}>
          <div className={styles.statementInner}>
            <p>
              Your agents do the work.
              <br />
              Agent Monitor <span>tells you when they need you.</span>
            </p>
            <AgentMark className={styles.statementMark} />
          </div>
        </section>

        <section className={styles.setup} id="how-it-works">
          <p className={styles.eyebrow}>How it works</p>
          <h2>Set up in three steps</h2>
          <ol className={styles.steps}>
            {setupSteps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.faq} id="faq">
          <div className={styles.faqHeading}>
            <p className={styles.eyebrow}>FAQ</p>
            <h2>Questions</h2>
          </div>
          <div className={styles.faqGrid}>
            {faqs.map((item) => (
              <article className={styles.faqItem} key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.finalCta}>
          <div className={styles.ctaGlow} />
          <AgentMark className={styles.ctaMark} />
          <h2>
            Answer <em>your agent</em>
            <br />
            without leaving
            <br />
            what you’re doing
          </h2>
          <p>
            Free and open source, for Windows 11 and the Claude Code extension
            for VS Code.
          </p>
          <GitHubLink />
        </section>
      </main>

      <footer className={styles.footer}>
        <Brand />
        <p>
          Agent Monitor is an independent project and isn’t affiliated with
          Anthropic.
        </p>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer">
          <GitHubMark className={styles.footerGithub} />
          GitHub
        </a>
      </footer>
    </div>
  );
}
