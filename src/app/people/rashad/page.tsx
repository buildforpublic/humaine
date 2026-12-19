import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { caseStudies } from "@/lib/caseStudies";
import { absoluteUrl, jsonLdString, ORG_ID, pageMetadata, SITE_URL } from "@/lib/seo";
import styles from "../../reading.module.css";

/**
 * Profile of a founding member. Reachable from his card in the Founding
 * Members grid on the home page and from the sitemap.
 */
const PATH = "/people/rashad";
const SUBTITLE = "AI engineer · AI safety advocate · Founding member, HumAIne";
const DESCRIPTION =
  "Muhammad Fathy Rashad (Rashad) is an AI engineer and AI safety advocate who wants AI to make people more capable without making them less human.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Muhammad Fathy Rashad (Rashad) — AI Engineer & AI Safety Advocate",
  description: DESCRIPTION,
});

const LINKS = [
  { label: "mfrashad.com", href: "https://www.mfrashad.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mfathyrashad" },
  { label: "GitHub", href: "https://github.com/mfrashad" },
  { label: "Instagram", href: "https://www.instagram.com/rashadventure/" },
];

export default function RashadPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(PATH),
    name: "Muhammad Fathy Rashad (Rashad)",
    description: DESCRIPTION,
    inLanguage: "en",
    datePublished: "2026-12-20",
    dateModified: "2026-12-20",
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "HumAIne", url: SITE_URL },
    relatedLink: [caseStudies.humaine.url, "https://www.mfrashad.com/projects"],
    mainEntity: {
      "@type": "Person",
      "@id": "https://www.mfrashad.com/#person",
      name: "Muhammad Fathy Rashad",
      alternateName: ["Rashad", "Fathy Rashad"],
      url: "https://www.mfrashad.com",
      image: `${SITE_URL}/people/rashad.jpg`,
      jobTitle: SUBTITLE,
      knowsAbout: [
        "Artificial intelligence",
        "AI safety",
        "Startups",
        "Public speaking",
        "Open-source software",
        "Tech for good",
      ],
      memberOf: { "@type": "Organization", "@id": ORG_ID, name: "HumAIne", url: SITE_URL },
      sameAs: [
        "https://www.linkedin.com/in/mfathyrashad",
        "https://github.com/mfrashad",
        "https://www.instagram.com/rashadventure/",
        "https://www.tiktok.com/@rashadventure",
        "https://twitter.com/rashadventure",
      ],
    },
  };

  return (
    <article className={`section ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <div className="container">
        <div className={styles.column}>
          {/* eslint-disable-next-line @next/next/no-img-element -- small static headshot */}
          <img src="/people/rashad.jpg" alt="Muhammad Fathy Rashad" width={112} height={112} className={styles.photo} />
          <h1 className={`display ${styles.title}`}>Muhammad Fathy Rashad</h1>
          <p className={styles.subtitle}>{SUBTITLE}</p>
          <p className={styles.published}>Profile published by HumAIne · Updated December 2026</p>

          <p className={`${styles.body} ${styles.first}`}>
            Rashad is one of HumAIne&rsquo;s 19 founding members and built this website with Build for Public.
          </p>
          <p className={styles.body}>
            <a href="https://www.mfrashad.com" className={styles.link}>
              Muhammad Fathy Rashad
            </a>{" "}
            (Rashad) is an AI engineer and AI safety advocate who wants AI to make people more capable without making
            them less human. He is one of the 19 founding members of HumAIne and built its website through{" "}
            <Link href="/build-for-public" className={styles.link}>
              Build for Public
            </Link>
            , the volunteer community he founded to build open-source tech for NGOs. He is the co-founder &amp; CTO of
            Cleve (
            <a href="https://cleve.ai" className={styles.link}>
              cleve.ai
            </a>
            ), a VC-backed startup that raised US$110K and is used by over 40,000 people, and he{" "}
            <a href="https://doi.org/10.1115/DETC2021-68103" className={styles.link}>
              published research with MIT on CreativeGAN
            </a>{" "}
            at 19. He has given 30+ talks on AI and technology, judges hackathons, and makes AI safety advocacy content
            that has reached 10M+ views and 40K+ followers (as of December 2026) across TikTok, Instagram, LinkedIn and
            X.
          </p>

          <p className={styles.founder}>
            <span>Founder of</span>
            <a href="https://www.buildforpublic.com" aria-label="Build for Public">
              {/* eslint-disable-next-line @next/next/no-img-element -- transparent PNG logo */}
              <img src="/people/buildforpublic-logo.png" alt="Build for Public" width={984} height={240} />
            </a>
          </p>

          <ul className={styles.links} aria-label="Elsewhere">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="btn btn-secondary btn-sm">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <p className={`${styles.body} ${styles.spaced}`}>Read more about how this site was built in this case study.</p>
          <CaseStudyCard study={caseStudies.humaine} />
        </div>
      </div>
    </article>
  );
}
