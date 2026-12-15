import styles from "../page.module.css";
import AgentMark from "./AgentMark";

export default function StatementBanner() {
  return (
    <section className={styles.statement}>
      <div className={styles.statementInner}>
        <p>Your agents do the work.<br />Agent Monitor <span>tells you when they need you.</span></p>
        <AgentMark className={styles.statementMark} />
      </div>
    </section>
  );
}
