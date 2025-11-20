"use client";

import { useState, FormEvent } from "react";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("submitting");

        // Simulate API call
        setTimeout(() => {
            setStatus("success");
            (e.target as HTMLFormElement).reset();
        }, 1500);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.group}>
                <label htmlFor="name" className={styles.label}>Name</label>
                <input type="text" id="name" name="name" required className={styles.input} placeholder="John Doe" />
            </div>

            <div className={styles.group}>
                <label htmlFor="email" className={styles.label}>Email</label>
                <input type="email" id="email" name="email" required className={styles.input} placeholder="john@example.com" />
            </div>

            <div className={styles.group}>
                <label htmlFor="subject" className={styles.label}>Subject</label>
                <input type="text" id="subject" name="subject" required className={styles.input} placeholder="Project Inquiry" />
            </div>

            <div className={styles.group}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea id="message" name="message" required className={styles.textarea} rows={5} placeholder="Tell us about your project..."></textarea>
            </div>

            <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={status === "submitting"}>
                {status === "submitting" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
                <div className={styles.success}>
                    Message sent successfully! We'll get back to you soon.
                </div>
            )}
        </form>
    );
}
