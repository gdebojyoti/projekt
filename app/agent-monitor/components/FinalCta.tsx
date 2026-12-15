import styles from "../page.module.css";
import AgentMark from "./AgentMark";
import GitHubLink from "./GitHubLink";

export default function FinalCta() {
  return (
    <section className={styles.finalCta}>
      <div className={styles.ctaGlow} />
      <AgentMark className={styles.ctaMark} />
      <h2>Answer <em>your agent</em><br />without leaving<br />what you’re doing</h2>
      <p>Free and open source, for Windows 11 and the Claude Code extension for VS Code.</p>
      <GitHubLink />
    </section>
  );
}
