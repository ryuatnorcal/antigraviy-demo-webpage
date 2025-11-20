import Link from "next/link";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        Building the <span className={styles.gradientText}>Future</span> of Digital Experience
                    </h1>
                    <p className={styles.subtitle}>
                        We craft premium digital solutions that transform businesses. Elevate your brand with our cutting-edge technology and design.
                    </p>
                    <div className={styles.actions}>
                        <Link href="/contact" className="btn btn-primary">
                            Get Started
                        </Link>
                        <Link href="#services" className="btn btn-outline">
                            Explore Services
                        </Link>
                    </div>
                </div>
                <div className={styles.visual}>
                    <div className={styles.circle}></div>
                    <div className={styles.card}>
                        <div className={styles.cardHeader}>
                            <div className={styles.dot}></div>
                            <div className={styles.dot}></div>
                            <div className={styles.dot}></div>
                        </div>
                        <div className={styles.cardBody}>
                            <div className={styles.line}></div>
                            <div className={styles.line}></div>
                            <div className={styles.line}></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
