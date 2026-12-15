import styles from "../page.module.css";
import Brand from "./Brand";
import GitHubMark from "./GitHubMark";
import { GITHUB_URL } from "./GitHubLink";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Brand />
      <p>Agent Monitor is an independent project and isn’t affiliated with Anthropic.</p>
      <a href={GITHUB_URL} target="_blank" rel="noreferrer">
        <GitHubMark className={styles.footerGithub} />
        GitHub
      </a>
    </footer>
  );
}
