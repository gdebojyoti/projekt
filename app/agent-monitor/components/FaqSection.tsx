import styles from "../page.module.css";

const faqs = [
  { question: "What happens if the overlay isn’t running?", answer: "Claude Code works as normal, with no errors, notes or delays." },
  { question: "What if I don’t answer in time?", answer: "The overlay holds each prompt or question for 50 seconds, with a countdown. After that, you answer in VS Code." },
  { question: "Does it read my code or conversations?", answer: "No. It sees only tool calls and Subagent reports, and it saves nothing about your Sessions." },
  { question: "Does it change my Claude Code settings?", answer: "No. You paste the hook settings in yourself." },
  { question: "Does it work with claude in a terminal?", answer: "It’s designed for the Claude Code extension for VS Code. Jump back can’t reach a Session running in a terminal." },
  { question: "Does it work in Auto permission mode?", answer: "Your Sessions still show up, but Claude Code sends no permission prompts in that mode, so there’s nothing to answer." },
  { question: "Does it run on macOS or Linux?", answer: "No. It runs on Windows 11 only, on the primary monitor." },
  { question: "Does it play sounds or send notifications?", answer: "No. Every signal is visual, on the card itself." },
  { question: "Is it made by Anthropic?", answer: "No. Agent Monitor is an independent open source project." },
  { question: "What does it cost?", answer: "Nothing. It’s free and open source." },
];

export default function FaqSection() {
  return (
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
  );
}
