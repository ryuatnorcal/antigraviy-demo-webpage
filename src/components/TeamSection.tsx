import styles from "./TeamSection.module.css";

const team = [
    {
        name: "Alex Morgan",
        role: "CEO & Founder",
        bio: "Visionary leader with 15+ years in tech innovation."
    },
    {
        name: "Sarah Chen",
        role: "CTO",
        bio: "Expert in scalable architecture and AI solutions."
    },
    {
        name: "James Wilson",
        role: "Head of Design",
        bio: "Award-winning designer passionate about user experience."
    }
];

export default function TeamSection() {
    return (
        <section id="team" className={`section ${styles.team}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>Meet the Team</h2>
                    <p className={styles.subheading}>The minds behind the magic.</p>
                </div>

                <div className={styles.grid}>
                    {team.map((member, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.avatar}>
                                {member.name.charAt(0)}
                            </div>
                            <h3 className={styles.name}>{member.name}</h3>
                            <p className={styles.role}>{member.role}</p>
                            <p className={styles.bio}>{member.bio}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
