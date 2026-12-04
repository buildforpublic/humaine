import type { Metadata } from "next";
import Link from "next/link";
import { VALUES } from "@/content";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About HumAIne",
  description:
    "How HumAIne positions Human-AI Synergy, why the four values were chosen, and the meaning behind the fingerprint mark and color system.",
  alternates: { canonical: "/about" },
};

const PALETTE_MEANINGS = [
  {
    name: "Ancient Parchment",
    hex: "#F4F1EA",
    swatchClass: "swatchPaper",
    role: "Human history & foundation",
    meaning:
      "Trust, breathability, and our non-digital origin—reminding us that technology sits on top of human story, not the other way around.",
  },
  {
    name: "Carbon Slate",
    hex: "#2F353B",
    swatchClass: "swatchInk",
    role: "AI, data & digital complexity",
    meaning:
      "Represents the weight, speed, and density of the computational era that requires clear human grounding.",
  },
  {
    name: "Sun-Flare Amber",
    hex: "#E6A532",
    swatchClass: "swatchAmber",
    role: "Purposeful Use",
    meaning:
      "Energy, direction, and high-value intent—using AI deliberately rather than drifting into passive consumption.",
  },
  {
    name: "Ancient Moss",
    hex: "#2D5A27",
    swatchClass: "swatchMoss",
    role: "Active Thinking",
    meaning:
      "Life, deep-rooted logic, and organic growth—keeping human curiosity and reasoning alive.",
  },
  {
    name: "Burned Terracotta",
    hex: "#A35C44",
    swatchClass: "swatchTerracotta",
    role: "Human Agency",
    meaning:
      "Weight, grounding, and physical responsibility—owning the decisions we make with AI tools.",
  },
  {
    name: "Dusk Rose",
    hex: "#D4908B",
    swatchClass: "swatchRose",
    role: "Deepen Humanness",
    meaning:
      "Empathy, warmth, and connection—protecting what cannot be automated.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* -------------------------------------------------------------- HERO */}
      <section className={`section-tight ${styles.hero}`}>
        <div className="container container-narrow stack">
          <p className={styles.kicker}>About the Movement</p>
          <h1 className="display">Embrace AI. Become more human.</h1>
          <p className="lead">
            HumAIne is a global movement for people who refuse the false choice
            between adopting AI fully and staying deeply human.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ POSITIONING MATRIX */}
      <section className="section band-cream">
        <div className="container stack-lg">
          <div className="stack" style={{ maxWidth: "54ch" }}>
            <h2>Where HumAIne stands</h2>
            <p className="muted">
              Public debate often traps people between blind hype and fearful
              rejection. Human-AI Synergy sits in the fourth quadrant: high AI
              adoption paired with deep human agency.
            </p>
          </div>

          <div className={styles.matrix} role="region" aria-label="HumAIne positioning matrix">
            <div className={styles.matrixCell}>
              <span className={styles.quadrantTag}>Low AI · Low Human Agency</span>
              <h3>Stagnation</h3>
              <p>
                Avoiding new tools while remaining passive—missing both
                technological capability and human growth.
              </p>
            </div>

            <div className={`${styles.matrixCell} ${styles.matrixHighlight}`}>
              <span className={styles.quadrantTag}>High AI · High Human Agency</span>
              <h3>Human-AI Synergy (HumAIne)</h3>
              <p>
                Embracing AI fully while deepening judgement, creativity,
                accountability, and genuine human connection.
              </p>
            </div>

            <div className={styles.matrixCell}>
              <span className={styles.quadrantTag}>Low AI · High Human Agency</span>
              <h3>Manual Resistance</h3>
              <p>
                Protecting human craft by refusing AI altogether, at the cost of
                scale and modern leverage.
              </p>
            </div>

            <div className={styles.matrixCell}>
              <span className={styles.quadrantTag}>High AI · Low Human Agency</span>
              <h3>Automated Drift</h3>
              <p>
                Chasing efficiency-at-all-costs until algorithms replace
                critical thinking and personal responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------- HOW VALUES WERE CHOSEN */}
      <section className="section">
        <div className="container container-narrow stack-lg">
          <div className="stack">
            <h2>How the four values were chosen</h2>
            <p className="lead">
              Each value is written as a practical tension—naming what we
              choose to elevate over the default habit AI makes easy.
            </p>
          </div>

          <ul className={styles.valueList}>
            {VALUES.map((value) => (
              <li
                key={value.left}
                className={`${styles.valueRow} ${styles[value.color]}`}
              >
                <div>
                  <strong>{value.left}</strong>
                  <span className={styles.overText}> over {value.right}</span>
                </div>
              </li>
            ))}
          </ul>

          <p>
            Together, these four commitments guide everyday choices—from how we
            frame a prompt to when we close our laptops and show up in person.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------- LOGO & PALETTE */}
      <section className="section band-cream">
        <div className="container stack-lg">
          <div className={styles.logoSplit}>
            <div className="stack">
              <h2>The mark &amp; the palette</h2>
              <p>
                The HumAIne mark weaves a human thumbprint together with an
                intentional signal—a reminder that every AI-assisted output
                still carries a human signature.
              </p>
              <p className="muted">
                Every color in the system pairs tactile parchment and carbon
                slate with one of the four manifesto commitments.
              </p>
            </div>
            <div className={styles.logoBox}>
              <img
                src="/humaine-logo.png"
                alt="HumAIne Movement fingerprint emblem"
                className={styles.logoImg}
              />
            </div>
          </div>

          <div className={styles.paletteGrid}>
            {PALETTE_MEANINGS.map((item) => (
              <article key={item.name} className={styles.swatchCard}>
                <div className={`${styles.swatch} ${styles[item.swatchClass]}`} />
                <div className={styles.swatchBody}>
                  <div className={styles.swatchHeader}>
                    <h3>{item.name}</h3>
                    <code>{item.hex}</code>
                  </div>
                  <p className={styles.swatchRole}>{item.role}</p>
                  <p className={styles.swatchMeaning}>{item.meaning}</p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.ctaRow}>
            <Link href="/manifesto" className="btn btn-primary btn-lg">
              Read the Manifesto
            </Link>
            <Link href="/resources" className="btn btn-secondary btn-lg">
              Explore Resources
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}