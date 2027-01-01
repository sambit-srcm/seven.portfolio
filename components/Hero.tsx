import { site, skills } from "@/lib/site";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="about" className={`${styles.hero} container`}>
      <p className={styles.greeting}>Hi, my name is</p>
      <h1 className={styles.title}>{site.name}.</h1>
      <h2 className={styles.subtitle}>I build backend services and cloud-native systems.</h2>
      <p className={styles.description}>
        I&apos;m an {site.role} at {site.company}. I work on TypeScript and Go services,
        Kubernetes job systems, and full-stack apps with Next.js and SvelteKit.
      </p>
      <ul className={styles.skills}>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className={styles.cta}>
        <a href="#projects" className="btn btnPrimary">
          Check out my work
        </a>
        <a href="#contact" className="btn btnSecondary">
          Get in touch
        </a>
      </div>
    </section>
  );
}
