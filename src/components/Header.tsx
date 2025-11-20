"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "./Header.module.css";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logo}>
                    NovaCorp<span className={styles.dot}>.</span>
                </Link>

                <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.open : ""}`}>
                    <Link href="/#about" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
                    <Link href="/#services" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
                    <Link href="/#team" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Team</Link>
                    <Link href="/contact" className={`${styles.link} ${styles.cta}`} onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
                </nav>

                <button className={styles.menuBtn} onClick={toggleMenu} aria-label="Toggle menu">
                    <span className={`${styles.bar} ${isMobileMenuOpen ? styles.barOpen : ""}`}></span>
                    <span className={`${styles.bar} ${isMobileMenuOpen ? styles.barOpen : ""}`}></span>
                    <span className={`${styles.bar} ${isMobileMenuOpen ? styles.barOpen : ""}`}></span>
                </button>
            </div>
        </header>
    );
}
