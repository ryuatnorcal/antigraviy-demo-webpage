import styles from "./ServicesSection.module.css";

const services = [
    {
        title: "Web Development",
        description: "Custom websites and web applications built with modern technologies like Next.js and React.",
        icon: "💻"
    },
    {
        title: "UI/UX Design",
        description: "User-centric design that creates intuitive and engaging digital experiences.",
        icon: "🎨"
    },
    {
        title: "Digital Strategy",
        description: "Strategic planning to help your business navigate the digital landscape and achieve goals.",
        icon: "🚀"
    },
    {
        title: "Cloud Solutions",
        description: "Scalable and secure cloud infrastructure setup and management.",
        icon: "☁️"
    }
];

export default function ServicesSection() {
    return (
        <section id="services" className={`section ${styles.services}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>Our Services</h2>
                    <p className={styles.subheading}>Comprehensive solutions for your digital needs.</p>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.icon}>{service.icon}</div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardText}>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
