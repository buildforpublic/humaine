import type { CaseStudy } from "@/lib/caseStudies";
import styles from "./CaseStudyCard.module.css";

/** Quiet preview card: the whole card is one link to the case study on mfrashad.com. */
export function CaseStudyCard({ study, className }: { study: CaseStudy; className?: string }) {
  return (
    <a href={study.url} className={`${styles.card} ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- hotlinked case-study thumbnail */}
      <img src={study.image} alt={study.title} width={1200} height={750} loading="lazy" className={styles.image} />
      <span className={styles.body}>
        <span className={styles.label}>Case study</span>
        <span className={styles.title}>{study.title}</span>
        <span className={styles.tagline}>{study.tagline}</span>
        <span className={styles.cta}>Read the case study on mfrashad.com &rarr;</span>
      </span>
    </a>
  );
}
