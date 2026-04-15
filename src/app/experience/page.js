import styles from "./page.module.css";

export default function Experience() {
    return (
        <main className="container" style={{ maxWidth: "1440px", margin: "0 auto", padding: "5rem 2rem", display: "flex", flexDirection: "column", gap: "6rem" }}>
            <section className={styles.heroSection}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>HISTORY <br /> & GRIT.</h1>
                    <p className={styles.heroBody}>
                        A curated archive of professional milestones, technical proficiencies, and the academic foundation that powers my creative logic.
                    </p>
                </div>
                <div className={styles.heroMeta}>
                    <span className={styles.badgeCV}>Curriculum Vitae</span>
                    <span className={styles.updateDate}>UPDATED OCT 2024</span>
                </div>
            </section>

            <div className={styles.mainGrid}>
                <section className={styles.workHistory}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionIcon}>+</span>
                        <h2 className={styles.sectionTitle}>WORK HISTORY</h2>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
                        <article className={styles.jobArticle}>
                            <div className={styles.jobMeta}>
                                <span className={styles.jobDate}>2022 — PRESENT</span>
                                <span className={styles.jobRole}>Senior Product Designer</span>
                            </div>
                            <div className={styles.jobDetails}>
                                <h3 className={styles.jobCompany}>Metropolis Digital Agency</h3>
                                <ul className={styles.jobList}>
                                    <li className={styles.jobListItem}>
                                        <span className={styles.arrowRight}>→</span>
                                        <span>Architected end-to-end design systems for Fortune 500 fintech clients, reducing developer handoff time by 40%.</span>
                                    </li>
                                    <li className={styles.jobListItem}>
                                        <span className={styles.arrowRight}>→</span>
                                        <span>Led a multidisciplinary team of 6 designers to launch a SaaS platform that secured $12M in Series B funding.</span>
                                    </li>
                                </ul>
                            </div>
                        </article>

                        <article className={styles.jobArticle}>
                            <div className={styles.jobMeta}>
                                <span className={styles.jobDate}>2020 — 2022</span>
                                <span className={styles.jobRole}>UX/UI Designer</span>
                            </div>
                            <div className={styles.jobDetails}>
                                <h3 className={styles.jobCompany}>Vanguard Solutions</h3>
                                <ul className={styles.jobList}>
                                    <li className={styles.jobListItem}>
                                        <span className={styles.arrowRight}>→</span>
                                        <span>Designed accessible, high-performance interfaces for complex data visualization dashboards using React and Tailwind.</span>
                                    </li>
                                    <li className={styles.jobListItem}>
                                        <span className={styles.arrowRight}>→</span>
                                        <span>Conducted 50+ moderated user testing sessions to iterate on core navigation patterns for e-commerce growth.</span>
                                    </li>
                                </ul>
                            </div>
                        </article>

                        <article className={styles.jobArticle}>
                            <div className={styles.jobMeta}>
                                <span className={styles.jobDate}>2018 — 2020</span>
                                <span className={styles.jobRole}>Junior Creative</span>
                            </div>
                            <div className={styles.jobDetails}>
                                <h3 className={styles.jobCompany}>Studio Graphite</h3>
                                <p style={{ fontSize: "1.125rem", lineHeight: 1.6 }}>
                                    Executed visual identity systems and digital interfaces for boutique retail brands, focusing on typography-first layouts and print-to-web transitions.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>

                <aside className={styles.sidebar}>
                    <div className={`${styles.bentoBox} ${styles.bgLowest}`}>
                        <h2 className={styles.bentoTitle}>TECHNICAL STACK</h2>
                        <div className={styles.skillCategory}>
                            <div>
                                <span className={styles.skillTitle}>01 DESIGN</span>
                                <div className={styles.tagGroup}>
                                    <span className={styles.tag}>FIGMA</span>
                                    <span className={styles.tag}>PRINCIPLE</span>
                                    <span className={styles.tag}>ADOBE CC</span>
                                    <span className={styles.tag}>TYPOGRAPHY</span>
                                </div>
                            </div>
                            <div>
                                <span className={styles.skillTitle}>02 FRONTEND</span>
                                <div className={styles.tagGroup}>
                                    <span className={styles.tag}>HTML5/CSS3</span>
                                    <span className={styles.tag}>TAILWIND</span>
                                    <span className={styles.tag}>JAVASCRIPT</span>
                                    <span className={styles.tag}>REACT</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.bentoBox} ${styles.bgPrimary}`}>
                        <h2 className={styles.bentoTitle}>EDUCATION</h2>
                        <div className={styles.eduBlock}>
                            <div>
                                <span className={styles.eduItemTitle}>B.S. INTERACTIVE DESIGN</span>
                                <span className={styles.eduItemMeta}>Institute of Modern Arts / 2014 — 2018</span>
                            </div>
                            <div className={styles.eduDivider}>
                                <span className={styles.eduItemTitle}>HCI CERTIFICATION</span>
                                <span className={styles.eduItemMeta}>Stanford Online / 2019</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.imageBox}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuABGFqUJL1UdQoP7UGS1Qbzmr6ZmqWz2DhfdjeweXhPKo6R6aLynCT4-kXS2618TUBBzpY-ID7JX8H3-TMvQA94A8y1nX60uJ6ROMy67S2ggNTSbv1nk5Y5qjjG6Hd0Hhj3A2iU9BlhvDeNUQQ47utuJYKPx_OND9W6xMNmTwdIWBpOACBhKsG8AN4fofu_jBLLfF5vx0ViunxyId7r6NOixmWku_ZunvFT9PEZ1fRXcV9QhEPtCNTgOxSQqf8OeQ7NcG0oedFDAgbs" alt="Workspace" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(100%) contrast(125%)" }} />
                        <div className={styles.imageOverlay}></div>
                        <div className={styles.imageBadge}>BUILDING THE FUTURE</div>
                    </div>
                </aside>
            </div>

            <section className={styles.achievementBox}>
                <div className={styles.achievementNumber}>01</div>
                <div>
                    <span className={styles.achievementLabel}>Key Achievement</span>
                    <h2 className={styles.achievementTitle}>Optimized Design Velocity</h2>
                    <p className={styles.achievementText}>
                        By implementing a proprietary atomic design framework, I enabled a team of 15 developers to build complex dashboards in hours rather than days, resulting in a 300% increase in product shipment frequency over 12 months.
                    </p>
                </div>
            </section>
        </main>
    );
}
