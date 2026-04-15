import styles from "./page.module.css";

export default function Contact() {
    return (
        <main className="container" style={{ maxWidth: "1280px", margin: "0 auto", padding: "4rem 2rem" }}>
            <section className={styles.heroSection}>
                <h1 className={styles.heroTitle}>SAY <br /> HELLO</h1>
                <div style={{ marginTop: "2rem", maxWidth: "36rem" }}>
                    <p className={styles.heroBody}>
                        Have a project in mind or just want to talk shop? I'm always open to discussing new opportunities, creative ideas, or being part of your visions.
                    </p>
                </div>
            </section>

            <div className={styles.gridLayout}>
                <section className={styles.formSection}>
                    <form action="#" method="POST">
                        <div className={styles.formGrid}>
                            <div className={styles.inputGroup}>
                                <label>YOUR NAME</label>
                                <input className={styles.inputField} placeholder="John Doe" type="text" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>EMAIL ADDRESS</label>
                                <input className={styles.inputField} placeholder="john@example.com" type="email" />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label>SUBJECT</label>
                            <select className={styles.inputField} style={{ appearance: "none" }}>
                                <option>NEW PROJECT ENQUIRY</option>
                                <option>GENERAL CHAT</option>
                                <option>JOB OPPORTUNITY</option>
                                <option>OTHER</option>
                            </select>
                        </div>

                        <div className={styles.inputGroup}>
                            <label>MESSAGE</label>
                            <textarea className={`${styles.inputField} ${styles.textArea}`} placeholder="Tell me about your project..." rows="6"></textarea>
                        </div>

                        <button className={styles.submitBtn} type="submit">SEND MESSAGE</button>
                    </form>
                </section>

                <aside className={styles.sidebar}>
                    <div className={styles.emailCard}>
                        <h3>EMAIL ME</h3>
                        <p style={{ marginBottom: "1rem" }}>I usually respond within 24 hours.</p>
                        <a href="mailto:hello@mariyams.com">hello@mariyams.com</a>
                    </div>

                    <div className={styles.socialGrid}>
                        <div className={`${styles.socialCard} ${styles.linkedin}`}>
                            <h4>LINKEDIN</h4>
                            <a href="#" className={styles.socialBtn}>CONNECT</a>
                        </div>
                        <div className={`${styles.socialCard} ${styles.github}`}>
                            <h4>GITHUB</h4>
                            <a href="#" className={styles.socialBtn}>FOLLOW</a>
                        </div>
                    </div>

                    <div className={styles.officeCard}>
                        <h3>OFFICE HOURS</h3>
                        <ul className={styles.officeList}>
                            <li><span>MON — FRI</span> <span>09:00 - 18:00</span></li>
                            <li><span>SATURDAY</span> <span>10:00 - 14:00</span></li>
                            <li><span>SUNDAY</span> <span>RECOVERY</span></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </main>
    );
}
