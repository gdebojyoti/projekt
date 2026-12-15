import styles from "../page.module.css";

export default function QuestionCard() {
  return (
    <article className={`${styles.promptCard} ${styles.questionCard}`}>
      <div className={styles.promptHeading}>
        <span className={`${styles.projectIcon} ${styles.projectGreen}`}>D</span>
        <span className={styles.projectName}>design-tokens</span>
        <span className={styles.needsYou}>● Needs you</span>
        <span className={styles.cardIcon} aria-hidden="true">↗</span>
        <span className={styles.cardIcon} aria-hidden="true">×</span>
      </div>
      <p className={styles.promptSummary}>Rename the spacing scale to t-shirt sizes…</p>
      <div className={styles.cardDivider} />
      <p className={styles.promptCopy}>Claude asks</p>
      <span className={styles.questionTag}>Approach</span>
      <p className={styles.questionTitle}>How should the old names keep working?</p>
      <div className={styles.choiceSelected}>
        <span className={styles.radioSelected} />
        <span><strong>Aliases</strong><small>Keep the old names as aliases for one release.</small></span>
      </div>
      <div className={styles.choice}>
        <span className={styles.radio} />
        <span><strong>Codemod</strong><small>Rewrite every usage now.</small></span>
      </div>
      <div className={styles.choice}>
        <span className={styles.radio} />
        <span><strong>Break it</strong><small>Remove the old names, and consumers update.</small></span>
      </div>
      <div className={styles.otherOption}>Other…</div>
      <div className={styles.cardDivider} />
      <p className={styles.scopeLine}><span className={styles.questionTag}>Scope</span> Choose any</p>
      <p className={styles.questionTitle}>Which packages should I update?</p>
      <div className={styles.chipRow}>
        <span className={styles.checkedChip}>☑ web</span>
        <span className={styles.chip}>□ mobile</span>
        <span className={styles.chip}>□ email-templates</span>
      </div>
      <div className={styles.countdown}><span /><small>41 s left</small></div>
      <span className={styles.submitButton}>Submit</span>
    </article>
  );
}
