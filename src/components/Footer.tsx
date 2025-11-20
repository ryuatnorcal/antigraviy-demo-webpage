import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            NovaCorp<span className={styles.dot}>.</span>
                        </Link>
                        <p className={styles.description}>
                            Innovating for a better tomorrow. We build technology that empowers businesses and individuals.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <div className={styles.column}>
                            <h4>Company</h4>
                            <Link href="/#about">About</Link>
                            <Link href="/#team">Team</Link>
                            <Link href="/contact">Careers</Link>
                        </div>
                        <div className={styles.column}>
                            <h4>Services</h4>
                            <Link href="/#services">Consulting</Link>
                            <Link href="/#services">Development</Link>
                            <Link href="/#services">Design</Link>
                        </div>
                        <div className={styles.column}>
                            <h4>Connect</h4>
                            <a href="#">Twitter</a>
                            <a href="#">LinkedIn</a>
                            <a href="#">GitHub</a>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} NovaCorp Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
