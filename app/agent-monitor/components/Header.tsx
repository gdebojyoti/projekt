import styles from "../page.module.css";
import Brand from "./Brand";
import GitHubLink from "./GitHubLink";

export default function Header() {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <Brand />
      <div className={styles.desktopLinks}>
        <a href="#how-it-works">How it works</a>
        <a href="#faq">FAQ</a>
        <GitHubLink compact />
      </div>
      <details className={styles.mobileMenu}>
        <summary aria-label="Toggle navigation menu"><span /><span /><span /></summary>
        <div className={styles.mobileMenuLinks}>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
          <GitHubLink compact />
        </div>
      </details>
    </nav>
  );
}
