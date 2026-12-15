import styles from "../page.module.css";

const setupSteps = [
  {
    title: "Run Agent Monitor",
    description: "Get the code from GitHub and start it from source. You need Windows 11 and a recent version of Node.",
  },
  {
    title: "Add the hooks",
    description: "Paste the hook settings into your Claude Code user settings, and set your shared secret.",
  },
  {
    title: "Go back to what you were doing",
    description: "A card appears in the top right corner for every Session. When one needs you, you’ll see it.",
  },
];

export default function SetupSection() {
  return (
    <section className={styles.setup} id="how-it-works">
      <p className={styles.eyebrow}>How it works</p>
      <h2>Set up in three steps</h2>
      <ol className={styles.steps}>
        {setupSteps.map((step, index) => (
          <li key={step.title}>
            <span className={styles.stepNumber}>{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
