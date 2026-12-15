import styles from "../page.module.css";
import PromptCard from "./PromptCard";

export default function HeroPreview() {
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
