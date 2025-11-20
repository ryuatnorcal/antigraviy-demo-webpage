import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function ContactPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={`container ${styles.container}`}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Get in Touch</h1>
                        <p className={styles.subtitle}>
                            Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </div>

                    <div className={styles.content}>
                        <div className={styles.formWrapper}>
                            <ContactForm />
                        </div>

                        <div className={styles.info}>
                            <div className={styles.infoItem}>
                                <h3>Office</h3>
                                <p>123 Innovation Drive<br />Tech City, TC 90210</p>
                            </div>
                            <div className={styles.infoItem}>
                                <h3>Email</h3>
                                <p>hello@novacorp.com</p>
                            </div>
                            <div className={styles.infoItem}>
                                <h3>Phone</h3>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
