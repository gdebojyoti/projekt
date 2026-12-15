import styles from "../page.module.css";
import GitHubMark from "./GitHubMark";

export const GITHUB_URL = "https://github.com/gdebojyoti/agent-monitor/";

export default function GitHubLink({ compact = false }: { compact?: boolean }) {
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
