import styles from "../page.module.css";

export default function PromptCard({ idleCard = false }: { idleCard?: boolean }) {
  return (
    <div className={styles.promptStack}>
      <article className={styles.promptCard}>
        <div className={styles.promptHeading}>
          <span className={`${styles.projectIcon} ${styles.projectOrange}`}>B</span>
          <span className={styles.projectName}>billing-service</span>
          <span className={styles.needsYou}>● Needs you</span>
          <span className={styles.cardIcon} aria-hidden="true">↗</span>
          <span className={styles.cardIcon} aria-hidden="true">×</span>
        </div>
        <p className={styles.promptSummary}>Add retry with backoff to the webhook handler.</p>
        <div className={styles.cardDivider} />
        <p className={styles.promptCopy}>Claude wants to use <strong>PowerShell</strong></p>
        <code className={styles.command}>npm run test -- --watch=false src/webhooks/retry.test.ts</code>
        <p className={styles.projectPath}>▱ &nbsp;in D:\Work\billing-service</p>
        <div className={styles.permissionSelect}>Full input <span>⌄</span></div>
        <div className={styles.countdown}><span /><small>38 s left</small></div>
        <div className={styles.promptActions}>
          <span className={styles.denyButton}>⊘ &nbsp; Deny</span>
          <span className={styles.allowButton}>✓ &nbsp; Allow</span>
        </div>
      </article>
      {idleCard && (
        <div className={styles.idleCard}>
          <span className={`${styles.projectIcon} ${styles.projectBlue}`}>W</span>
          <span className={styles.projectName}>website</span>
          <span className={styles.working}>◉ &nbsp;Working</span>
          <span className={styles.cardIcon} aria-hidden="true">×</span>
        </div>
      )}
    </div>
  );
}
