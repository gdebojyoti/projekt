import styles from "../page.module.css";

export default function ActivityCard() {
  return (
    <article className={`${styles.promptCard} ${styles.activityCard}`}>
      <div className={styles.promptHeading}>
        <span className={`${styles.projectIcon} ${styles.projectBlue}`}>W</span>
        <span className={styles.projectName}>website</span>
        <span className={styles.working}>◉ &nbsp;Working</span>
        <span className={styles.cardIcon} aria-hidden="true">↗</span>
        <span className={styles.cardIcon} aria-hidden="true">×</span>
      </div>
      <p className={styles.promptSummary}>Fix the flaky login test in auth.spec.ts</p>
      <div className={styles.cardDivider} />
      <p className={styles.promptCopy}>Steps</p>
      <div className={styles.activityStep}>✓ &nbsp; Read &nbsp; <code>src/auth/login.ts</code></div>
      <div className={styles.activityStep}>✓ &nbsp; Grep &nbsp; <code>retryCount</code></div>
      <div className={styles.failedStep}>⊗ &nbsp; PowerShell &nbsp; <code>npm test -- auth.spec.ts</code></div>
      <div className={styles.outputPanel}>
        <small>Input</small><p>command</p><code>npm test -- auth.spec.ts</code>
        <p>description</p><code>Run the auth tests</code>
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
