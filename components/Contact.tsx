import { site } from "@/lib/site";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={`${styles.contact} section container`}>
      <h2 className="sectionTitle">Get in touch</h2>
      <p className={styles.description}>
        I&apos;m open to conversations about backend systems, cloud-native
        infrastructure, and product engineering. If you have a question or just
        want to say hi, my inbox is open.
      </p>
      <a href={`mailto:${site.email}`} className="btn btnPrimary">
        Say hello
      </a>
      <p className={styles.location}>{site.location}</p>
      <footer className={styles.footer}>
        <p>Designed and built by {site.name}</p>
        <div className={styles.social}>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
        </div>
      </footer>
    </section>
  );
}
