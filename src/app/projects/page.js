import styles from "./page.module.css";
import Link from 'next/link';
import Image from 'next/image';

export default function Projects() {
    return (
        <main className="container" style={{ maxWidth: "1280px", margin: "0 auto", padding: "5rem 2rem" }}>
            <section className={styles.heroSection}>
                <h1 className={styles.heroTitle}>PROJECTS<br /><span className={styles.textPrimary}>ARCHIVE</span></h1>
                <div className={styles.heroDescriptionBox}>
                    <p className={styles.heroDescription}>
                        A curated selection of work spanning across digital product design, experimental development, and visual identities produced between 2021 and 2024.
                    </p>
                </div>
            </section>

            <div className={styles.gridSystem}>
                <article className={`${styles.brutalistCard} ${styles.bgLowest} ${styles.col8}`}>
                    <div className={styles.imageWrap}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf8XSDZ89N6Tr6z4N__j6tQ76tdc68FyuHzzucfbwGxK2xTXXvrybmqbO0qffayor6jeO1fEu-43uppvhluFnsHjClsySBdXfSFWKnoi7xjRf3IqtwzgWTOovo_1_lXtI3zbdULPwzQv_gDx-b4qVHyOPqSiJcjp6rhWxbni1M-sL9QjXMmsrgOgnWn2N26fnyLzB5I57fHHrJeCdFwCivhLIbtz9Hv0boT4MQgB7aXCOn6GaizwwJTlfHaGl_g6lgr7rsxEbxUPXA" alt="Neo Fintech" className={styles.imageItem} />
                        <div className={styles.badge}>FEATURED / 2024</div>
                    </div>
                    <div className={styles.cardPad}>
                        <div className={styles.cardHeader}>
                            <h2 className={styles.cardTitle}>NEO-FINTECH ECOSYSTEM</h2>
                            <span className={styles.cardCategory}>UX / UI / WEBAPP</span>
                        </div>
                        <p className={styles.cardText}>Complete redesign of a digital banking platform focusing on radical transparency and high-performance financial tracking.</p>
                        <Link href="/project/neo-banking" className={styles.cardLink}>VIEW CASE STUDY →</Link>
                    </div>
                </article>

                <article className={`${styles.brutalistCard} ${styles.bgPrimaryContainer} ${styles.col4} ${styles.cardPad} ${styles.flexCol}`}>
                    <div>
                        <div className={styles.cardCategory} style={{ marginBottom: "1rem" }}>IDENTITY / 2023</div>
                        <h2 className={styles.cardTitle} style={{ fontSize: "1.875rem", marginBottom: "1rem" }}>BRUTALIST BEATS</h2>
                        <p style={{ fontWeight: 500 }}>Visual identity and web presence for an underground electronic music label.</p>
                    </div>
                    <div className={styles.squareImgWrap}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtvB1NTLToQoPPZKgTbHXurKT2m49g4HposjLP-ooQiugmFeJ-z5SSg6K_AYuK7tccW6jxhChAwQilS7jyZngXWXBuZOZWEADYZhoIaQAVHKHjCZsFSfRGhAcnRjJoG7Qy3F6Ku48t0CIBfA9pfDq9Nl5hTrdGwE9soz1ainAnjMKm_yNgsSOjYwl6GobBvyEqrPmdcg7s_vUhVAH-xsYYVcPHdbL9DF5a67CLDeKk3PG6E3LhhEk7yiDixaXznfa_xxRLWFMNeuNF" alt="Brutalist Beats" className={styles.imageItem} style={{ filter: "none" }} />
                    </div>
                </article>

                <article className={`${styles.brutalistCard} ${styles.bgLowest} ${styles.col12} ${styles.grid50}`}>
                    <div className={styles.halfPad}>
                        <div className={styles.cardCategory} style={{ marginBottom: "1rem" }}>E-COMMERCE / 2023</div>
                        <h2 className={styles.cardTitle} style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>OBJECTS OF<br />DESIRE</h2>
                        <p style={{ fontSize: "1.25rem", marginBottom: "2rem" }}>An experimental boutique shop exploring the intersection of 3D rendering and headless commerce architecture.</p>
                        <div className={styles.tagGroup}>
                            <span className={styles.tag}>NEXT.JS</span>
                            <span className={styles.tag}>THREE.JS</span>
                            <span className={styles.tag}>STRIPE</span>
                        </div>
                    </div>
                    <div style={{ minHeight: "400px" }}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFmVQHnzw9DrWrld3UYCE9ZFeeOxNwFn-ETQR2hfnUsJIZ3D2UNmMTjuQ6OcnY-8crQda6sqR3NM3m4Ra0rBM0QDJaYQyCYG3MGcyBq4a4xgotBAIRnHFdZ5RES3Lf429ed3vAbWHyZAvDDdLdD1unvnXvLbPqQA9jK3KoO5n0S71rFTL6Y3by5NdF8qb91o-xzQ2YiAqT6JIfAFxpduy9Jn_RW0EXQDbuB2Vzd4qB_PC3rYZZkYXhWu-yHI4PExG0h3JzhULCW6g7" alt="E-Commerce" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                </article>

                <article className={`${styles.brutalistCard} ${styles.bgSpecial} ${styles.col6}`}>
                    <div className={styles.imageWrap}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0W3jmaS5cJwxM4QbKkllPzNSqfDxAavDlu4h5Rt7Z3bj0JHClUE_a_oz58zlueFAXKeQNF0HAxZHTK1hB0ADiv_y2smH9q_5RrkaUmHfQT4LdiuoPc3IkrC68Pm_cor5qV5MbCJnR2qeAh-VwgCLaUg-Cfjj6bmwTrJa3bg8yH7q2n-smFPscXy4YPeisc-Xh3SIP6oc6Z8GOWKunLwCV-qK70TxdP04HHSONd-Wi_MaQ-Hfmo2qDCO3qL1FhS1K6FNOSBvh5nvRm" alt="Ghost Engine" className={styles.imageItem} />
                    </div>
                    <div className={styles.cardPad}>
                        <div className={styles.cardCategory} style={{ marginBottom: "0.5rem" }}>OPEN SOURCE / 2022</div>
                        <h2 className={styles.cardTitle} style={{ fontSize: "1.875rem", marginBottom: "1rem" }}>GHOST-THEME ENGINE</h2>
                        <p style={{ fontWeight: 500 }}>A lightweight, blazing-fast CSS framework designed specifically for headless CMS deployments.</p>
                    </div>
                </article>

                <article className={`${styles.brutalistCard} ${styles.bgLowest} ${styles.col6}`}>
                    <div className={styles.imageWrap}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsWT1RXGpSBQQKlTRPKcMoy82MdBZYIHdB_DkSQmy_9JwhvCZzTAAXM4PYvV9pezpqRbIdSzmSeDWixnyCbYO9cgvshRX5pKsCe7oRHXToYCGF5vfJeJT_HkpUZKj3iL9_lei87r6SHm44RZ3rMqTZWo7DIOC_dcDykvlgZpwy2wh-2offq77QDKMMjnetQwvo6aDxB8q3adl9u6INLKPUQqrljpNE5w_dSYOsuLuiJ0JqH7QAbXlK-3LjMLwVWtK2sK2BDLsmXmH-" alt="Digital Tactility" className={styles.imageItem} style={{ filter: "grayscale(100%)" }} />
                    </div>
                    <div className={styles.cardPad}>
                        <div className={styles.cardCategory} style={{ marginBottom: "0.5rem" }}>3D ART / 2022</div>
                        <h2 className={styles.cardTitle} style={{ fontSize: "1.875rem", marginBottom: "1rem" }}>DIGITAL TACTILITY</h2>
                        <p style={{ fontWeight: 500 }}>A study of physical textures translated into digital environments through custom shaders and lighting rigs.</p>
                    </div>
                </article>
            </div>

            <section className={styles.archiveSection}>
                <h3 className={styles.archiveTitle}>PREVIOUS EXPLORATIONS</h3>
                <div className={styles.archiveList}>
                    <div className={`${styles.brutalistCard} ${styles.bgLowest} ${styles.archiveItem} ${styles.archiveItem0}`}>
                        <div className={styles.archiveLeft}>
                            <span className={styles.archiveNum}>01</span>
                            <h4 style={{ fontSize: "1.5rem", fontWeight: 700, textTransform: "uppercase" }}>Krypton Mobile App</h4>
                        </div>
                        <div className={styles.archiveRight}>
                            <span className={styles.archiveRole}>Product Design</span>
                            <span style={{ fontWeight: 700 }}>2021</span>
                        </div>
                    </div>
                    <div className={`${styles.brutalistCard} ${styles.bgLowest} ${styles.archiveItem} ${styles.archiveItem1}`}>
                        <div className={styles.archiveLeft}>
                            <span className={styles.archiveNum}>02</span>
                            <h4 style={{ fontSize: "1.5rem", fontWeight: 700, textTransform: "uppercase" }}>Vanguard Portfolio</h4>
                        </div>
                        <div className={styles.archiveRight}>
                            <span className={styles.archiveRole}>Web Development</span>
                            <span style={{ fontWeight: 700 }}>2021</span>
                        </div>
                    </div>
                    <div className={`${styles.brutalistCard} ${styles.bgLowest} ${styles.archiveItem} ${styles.archiveItem2}`}>
                        <div className={styles.archiveLeft}>
                            <span className={styles.archiveNum}>03</span>
                            <h4 style={{ fontSize: "1.5rem", fontWeight: 700, textTransform: "uppercase" }}>Modular Design System</h4>
                        </div>
                        <div className={styles.archiveRight}>
                            <span className={styles.archiveRole}>System Design</span>
                            <span style={{ fontWeight: 700 }}>2020</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.ctaSection}>
                <h2 className={styles.ctaTitle}>HAVE A PROJECT<br />IN MIND?</h2>
                <p className={styles.ctaBody}>I am currently accepting new freelance opportunities and collaborative projects for late 2024.</p>
                <button className={styles.ctaBtn}>START A CONVERSATION</button>
            </section>
        </main>
    );
}
