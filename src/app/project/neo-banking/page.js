import styles from "./page.module.css";

export default function NeoBankingCaseStudy() {
    return (
        <main className="container" style={{ maxWidth: "1440px", margin: "0 auto", padding: "4rem 2rem", }}>
            <header className={styles.header}>
                <div className={styles.badge}>
                    <span className={styles.badgeText}>Case Study — 2024</span>
                </div>
                <h1 className={styles.title}>Neo-Banking <br /> Interface</h1>
                <p className={styles.subtitle}>
                    Redefining the digital wealth experience through hyper-transparency, brutalist aesthetics, and high-velocity interaction patterns.
                </p>
            </header>

            <section className={styles.heroImageWrap}>
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDG8LGchkdCN1XT0rZYyVk-E_g9yKU2dGcaMVdfHMdzE6Em_JvlI3nc_S4HLfJrELKkE7R3-Uryhab7hbzKeglyt2mzrc8Fqvh1nowJylTUhCcXOLNwRJaKKN8VhOgfFvmUTRakrCyBPCddgv5JNLgZ4UcxzceRcGrcnHlGp4NShGH-pfnQrglW40DcErJ_sJwM9pIfOLg06VHbmoVC2eIyAewET5D_j9rhcZjyP4upTNLMiDyAD-UVxkwVRxm_xB2OxrD1mFRnqnP5"
                    alt="Project Hero"
                    className={styles.heroImage}
                />
            </section>

            <div className={styles.contentGrid}>
                <section style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <h2 className={`${styles.sectionTitle} ${styles.titlePrimary}`}>
                        THE CHALLENGE
                    </h2>
                    <div className={`${styles.boxBase} ${styles.bgLowest}`}>
                        <p className={styles.pText}>
                            The traditional banking landscape is cluttered with soft gradients and friendly illustrations that mask complexity. The challenge was to strip away the "friendliness" and replace it with raw, high-utility honesty.
                        </p>
                        <ul className={styles.checkList}>
                            <li className={styles.checkItem}>
                                <span className={styles.icon}>✕</span> Overwhelming data density without hierarchy
                            </li>
                            <li className={styles.checkItem}>
                                <span className={styles.icon}>✕</span> Friction in cross-border crypto-to-fiat transfers
                            </li>
                            <li className={styles.checkItem}>
                                <span className={styles.icon}>✕</span> Lack of visual "soul" in digital asset management
                            </li>
                        </ul>
                    </div>
                </section>

                <section style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <h2 className={`${styles.sectionTitle} ${styles.titleDefault}`}>
                        THE SOLUTION
                    </h2>
                    <div className={styles.solutionGrid}>
                        <div className={`${styles.boxBase} ${styles.bgPrimaryCont}`}>
                            <h3 className={styles.subTitle}>Editorial Logic</h3>
                            <p style={{ lineHeight: 1.6 }}>
                                Applying magazine-style layout constraints to financial data. Using negative space and heavy typography to create instant focus on high-priority metrics.
                            </p>
                        </div>
                        <div className={`${styles.boxBase} ${styles.bgDark}`}>
                            <h3 className={`${styles.subTitle} ${styles.textHighlight}`}>Velocity UI</h3>
                            <p style={{ lineHeight: 1.6 }}>
                                Interactive widgets designed for rapid execution. Zero-depth buttons and tactile borders provide immediate feedback for complex transactions.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <section className={styles.gallerySection}>
                <h2 className={styles.galleryTitle}>
                    INTERFACE GALLERY <span className={styles.galleryLine}></span>
                </h2>
                <div className={styles.galleryGrid}>
                    <div className={`${styles.boxBase} ${styles.mainScreen}`} style={{ padding: 0 }}>
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvdxcdU-L20EkAn0IQ2vfkKYmtaD1niwAYYC2H70_wVsRckQgshYOYB3K1j57ERDkKdpLqpvsxxGsFvhEiOcaJPzLecRoNMzRFZZsBW06prHziX_h_JIMyFhj8fkrqljzyLC4M2GkU-6EL9Q3hPWBGD37BNZDNIixQPNu8eLkKACXSmVfG4vf6I0ZTQlGBJZvs1866NBm3Or4mbmROQUWXIEcDOGwyVAi_ZUbKYDUpXtDrBD08fQAWqvRCvOF2PwwiUWX27v8fcZ84"
                            alt="Interface 1"
                        />
                    </div>

                    <div className={`${styles.boxBase} ${styles.bgPrimaryCont} ${styles.cardDetail}`}>
                        <div className={styles.creditCard}>
                            <div className={styles.cardTop}>
                                <span style={{ fontSize: "2.25rem", fontWeight: "bold" }}>●</span>
                                <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 700 }}>NEO-PLATINUM</span>
                            </div>
                            <div className={styles.cardNum}>**** **** **** 8802</div>
                            <div className={styles.cardBot}>
                                <span>Mariyam Shaikh</span>
                                <span>12/28</span>
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.boxBase} ${styles.bgLowest} ${styles.chartBox}`}>
                        <h4 className={styles.chartTitle}>Growth Index</h4>
                        <div className={styles.bars}>
                            <div className={`${styles.bar} ${styles.barDark}`} style={{ height: "30%" }}></div>
                            <div className={`${styles.bar} ${styles.barPrimary}`} style={{ height: "60%" }}></div>
                            <div className={`${styles.bar} ${styles.barDark}`} style={{ height: "45%" }}></div>
                            <div className={`${styles.bar} ${styles.barLight}`} style={{ height: "90%" }}></div>
                            <div className={`${styles.bar} ${styles.barDark}`} style={{ height: "55%" }}></div>
                        </div>
                    </div>

                    <div className={`${styles.boxBase} ${styles.bgDark} ${styles.statBox}`}>
                        <span style={{ fontSize: "3rem", color: "var(--primary-container)" }}>⚡</span>
                        <span className={styles.statVal}>0.02ms</span>
                        <span className={styles.statLabel}>Latency Rate</span>
                    </div>
                </div>
            </section>

            <section className={styles.quoteSection}>
                <blockquote className={styles.quoteText}>
                    "The future of finance isn't soft and round. It's sharp, transparent, and built with technical grit."
                </blockquote>
            </section>
        </main>
    );
}
