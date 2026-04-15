import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      {/* 1. Asymmetric Hero */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <span className={styles.heroSubtitle}>UI/UX DESIGNER & DEVELOPER</span>
          <h1 className={styles.heroTitle}>MARIYAM<br />SHAIKH</h1>
          <p className={styles.heroBody}>
            Architecting digital experiences through raw honesty and editorial precision. Specialized in brutalist interfaces that command attention and drive conversion.
          </p>
          <div className={styles.heroActions}>
            <button className="button-primary">VIEW MY WORK</button>
          </div>
        </div>
        <div className={styles.heroImageWrapper}>
          <div className={styles.heroImageContainer}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHwIq_a9RkpR7rPjnBZAWaHpw-VwE90h6WwyhTJ1dBCFCS9wBq1oysKLgM8oxKni0X85Uf52nkRE9NjnJo4czotgBZmkRnb74ajATbSbCxBlabmqMcGJJrU9p6_Wq-jp8kfSFIGuQE43Wr_THyECAo9diW4VaUq8QjFVDGNa235npdmuu2Jzj-4AtTgaZrAgxdq93YhbLxQwZJiE4Mx_AlnqjEv9UIqukjfKd1d2u--VCYfDlnh3mrBkR_qlJn6b-lciMg9Kn-HQwl"
              alt="Portrait"
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* 2. Projects Grid (Bento Style) */}
      <section id="projects" className={styles.projectsSection}>
        <div className={styles.sectionHeader}>
          <h2>SELECTED<br />PROJECTS</h2>
          <span className={styles.projectsCount}>( 04 TOTAL )</span>
        </div>

        <div className="bento-grid">
          <div className={`${styles.bentoItem} ${styles.bentoLarge} card-white card`}>
            <div className={styles.bentoItemHeader}>
              <div>
                <span className={styles.bentoCategory}>Fintech / 2024</span>
                <h3>NEO-BANKING<br />INTERFACE</h3>
              </div>
              <span className={styles.arrowIcon}>↗</span>
            </div>
            <div className={styles.bentoImageWrap}>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX67exHFsfmQDblaR7q3zk75CZPJYge5H1qUqcib5LQX_zcNFzFrqvusaAOoVsgTQCSwdqLjCkQlPEOywISsG_z7_BovSk3hXe0mT8cAaoQiFsiyWDMZrECQKJ5F3Nqwd2B_9F7Q4eL0RI9inDJ2l2yGygBtnLNuzEsOTgHmJ9fDzonUfFPzpFbtn3tXx3zY8pus1BAH7dBArtKcYNLfEzFIL7OoPlKzYEdqA0kIdU9mSBpTNY9hWJdezpLVzsLZM3OlI9IObxM4Us" alt="Project 1" />
            </div>
          </div>

          <div className={`${styles.bentoItem} ${styles.bentoSmall} ${styles.bgDark}`}>
            <div className={styles.bentoContentVertical}>
              <h3>ZINE ARCHIVE</h3>
              <div>
                <span className={styles.bentoCategory}>E-Commerce / 2023</span>
                <p>A digital repository for underground architecture publications.</p>
                <span className={styles.arrowIcon}>→</span>
              </div>
            </div>
          </div>

          <div className={`${styles.bentoItem} ${styles.bentoMedium} card`}>
            <div className={styles.bentoAspectImage}>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB36c_SXsCmGIG_RwqM6AE6V5H4b5gBTFxeacuaLOH9__SVLaYy5V81kFBAlO9vA3tF94fwY0vaCyn_6IvppjLwXMv5TVyTqeGLmFx0WYsnSNfPobIxbIC7Z5N3w_76k5pcZXJWrhdb_4CU8uCpydKbqv-Tlob5CaIXsZ4mpshmOW56uAZyQ_AcmEee0V3lo8P4T207tD5aZdCOffft3LodrgRqLfZvohb1ymv0tx9cjOMlJS03fryKxPuXkzaiBaBumAoeD9GBeG-o" alt="Circuit Flow" />
            </div>
            <h3>CIRCUIT FLOW</h3>
            <span className={styles.bentoCategory}>Product Design</span>
          </div>

          <div className={`${styles.bentoItem} ${styles.bentoMedium} card-white card`}>
            <div className={styles.bentoContentVertical}>
              <h3>URBAN<br />MONOGRAPH</h3>
              <div className={styles.bentoFooterRow}>
                <p>Interactive editorial site for an architectural photography collection.</p>
                <span className={styles.arrowIcon}>+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Experience */}
      <section id="experience" className={styles.experienceSection}>
        <div className={styles.experienceTitleCol}>
          <h2>PROFESSIONAL<br />TRAJECTORY</h2>
        </div>
        <div className={styles.experienceListCol}>
          <div className={`card-white card ${styles.experienceItem}`}>
            <div className={styles.experienceHeader}>
              <div>
                <h3>SENIOR UI DESIGNER</h3>
                <p className={styles.experienceCompany}>STUDIO ARCHETYPE</p>
              </div>
              <span className={styles.experienceDate}>2022 — PRESENT</span>
            </div>
            <ul className={styles.experiencePts}>
              <li><span className={styles.checkIcon}>✔</span> Led redesign of core mobile platform, increasing user retention by 42%.</li>
              <li><span className={styles.checkIcon}>✔</span> Developed internal design system documented with 100+ shared components.</li>
              <li><span className={styles.checkIcon}>✔</span> Mentored junior designers in adopting neo-brutalist and editorial methodologies.</li>
            </ul>
          </div>

          <div className={`card ${styles.experienceItem} ${styles.cardLow}`}>
            <div className={styles.experienceHeader}>
              <div>
                <h3>UX DEVELOPER</h3>
                <p className={styles.experienceCompany}>KINETIC DIGITAL</p>
              </div>
              <span className={styles.experienceDate}>2020 — 2022</span>
            </div>
            <ul className={styles.experiencePts}>
              <li><span className={styles.checkIcon}>✔</span> Bridged the gap between high-fidelity design and performant React code.</li>
              <li><span className={styles.checkIcon}>✔</span> Executed interactive animations and state-driven UI for e-commerce clients.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Skills */}
      <section className={styles.skillsSection}>
        <h2 className={styles.skillsTitle}>CORE COMPETENCIES</h2>
        <div className={styles.skillsGrid}>
          <div className={styles.skillCol}>
            <h4>Design</h4>
            <ul>
              <li>Visual Identity</li>
              <li>UI Systems</li>
              <li>Typography</li>
              <li>Prototyping</li>
            </ul>
          </div>
          <div className={styles.skillCol}>
            <h4>Technical</h4>
            <ul>
              <li>React / Next.js</li>
              <li>Tailwind CSS</li>
              <li>Motion Graphics</li>
              <li>Three.js</li>
            </ul>
          </div>
          <div className={styles.skillCol}>
            <h4>Strategy</h4>
            <ul>
              <li>User Research</li>
              <li>Wireframing</li>
              <li>Accessibility</li>
              <li>Product Roadmap</li>
            </ul>
          </div>
          <div className={styles.skillCol}>
            <h4>Tools</h4>
            <ul>
              <li>Figma</li>
              <li>Adobe CC</li>
              <li>VS Code</li>
              <li>Blender</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. About */}
      <section id="about" className={styles.aboutSection}>
        <div className={styles.aboutQuoteCol}>
          <blockquote>
            "GOOD DESIGN IS NOT AN APOLOGY. IT IS A <span className={styles.highlight}>STATEMENT</span> OF INTENT."
          </blockquote>
        </div>
        <div className={styles.aboutTextCol}>
          <div className={`card-white card ${styles.aboutCard}`}>
            <h3>PHILOSOPHY</h3>
            <div className={styles.aboutText}>
              <p>I believe in the beauty of functionality. Influenced by international typographic style and brutalist architecture, my work strips away the unnecessary to reveal the core purpose of a product.</p>
              <p>With a background in both fine arts and computer science, I approach every project as a balance between aesthetic authority and technical rigor. I don't just build websites; I build digital landmarks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact CTA */}
      <section id="contact" className={styles.contactSection}>
        <div className={styles.contactBox}>
          <div className={styles.contactInner}>
            <h2>START A<br />PROJECT?</h2>
            <p>Open for collaborations and freelance opportunities for 2024-2025.</p>
            <a href="mailto:hello@mariyamshaikh.com" className={styles.contactBtn}>GET IN TOUCH</a>
          </div>
        </div>
      </section>
    </main>
  );
}
