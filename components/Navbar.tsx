"use client";

import { useCallback, useEffect, useState } from "react";
import ThemePicker from "@/components/ThemePicker";
import styles from "./Navbar.module.css";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#about" className={styles.logo}>
          Portfolio<span>.</span>
        </a>

        <div className={`${styles.links} ${isOpen ? styles.open : ""}`}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
          <ThemePicker />
        </div>

        <button
          type="button"
          className={styles.hamburger}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={`${styles.line} ${isOpen ? styles.lineOpen : ""}`} />
          <span className={`${styles.line} ${isOpen ? styles.lineOpen : ""}`} />
          <span className={`${styles.line} ${isOpen ? styles.lineOpen : ""}`} />
        </button>
      </div>
    </nav>
  );
}
