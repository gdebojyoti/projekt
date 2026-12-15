import styles from "../page.module.css";
import AgentMark from "./AgentMark";

export default function Brand() {
  return (
    <a className={styles.brand} href="#top" aria-label="Agent Monitor home">
      <AgentMark className={styles.brandMark} />
      <span>Agent Monitor</span>
    </a>
  );
}
