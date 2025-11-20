import styles from "./AboutSection.module.css";

export default function AboutSection() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.imageWrapper}>
                    <div className={styles.imagePlaceholder}>
                        <span>About Us Image</span>
                    </div>
                </div>
                <div className={styles.content}>
                    <h2 className={styles.heading}>Who We Are</h2>
                    <p className={styles.text}>
                        Founded in 2024, NovaCorp has been at the forefront of digital innovation. We believe in the power of technology to solve complex problems and create meaningful experiences.
                    </p>
                    <p className={styles.text}>
                        Our team of experts is dedicated to delivering excellence in every project. From web development to strategic consulting, we partner with our clients to drive growth and success.
                    </p>
                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <span className={styles.number}>50+</span>
                            <span className={styles.label}>Projects</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.number}>20+</span>
                            <span className={styles.label}>Clients</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.number}>100%</span>
                            <span className={styles.label}>Satisfaction</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
