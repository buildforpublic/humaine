import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { caseStudies, caseStudyUrl } from "@/lib/caseStudies";
import { absoluteUrl, jsonLdString, pageMetadata, SITE_URL } from "@/lib/seo";
import styles from "../reading.module.css";

/** About the volunteer community that built this site. Linked from /people/rashad and the sitemap. */
const PATH = "/build-for-public";
const DESCRIPTION =
  "Build for Public is a volunteer community using AI to build free, open-source tech for NGOs. Its volunteers built HumAIne's website.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Build for Public — volunteers using AI to build tech for NGOs",
  description: DESCRIPTION,
  shareTitle: "Build for Public",
});

const PROJECTS = [
  { name: "Pocket of Pink", slug: "pocketofpink", url: "https://www.pocketofpink.com", text: "a youth-led gender justice NGO in Malaysia" },
  { name: "Jom Jelas", slug: "jomjelas", url: "https://www.jomjelas.com", text: "a youth civic media initiative and its GE16 youth manifesto" },
  { name: "VOICE English Initiative", slug: "voicenglish", url: "https://www.voice-nglish.com", text: "a nonprofit English-learning community in Indonesia" },
  { name: "HumAIne", slug: "humaine", url: "https://www.humaine-movement.com", text: "a global movement, started in Kuala Lumpur, for using AI while staying human", self: true },
  { name: "TitikLab", slug: "titiklab", url: "https://www.titiklab.org", text: "a learning site for Tagunggu', the Bajau kulintangan music of Semporna, Sabah" },
  { name: "Open NGO Directory", slug: "openngo", url: "https://www.openngo.my", text: "an open directory and API of Malaysian NGOs and volunteer roles" },
  { name: "Clublist", slug: "clublist", url: "https://www.clublist.my", text: "a directory of Malaysian clubs and communities you can walk into" },
  { name: "Bookshelf", slug: "bookshelf", url: "https://bookshelf.buildforpublic.com", text: "turns a reading library into a poster you can share" },
];

const WHY = [
  "These days AI writes most of the code. A professional who gives an NGO one to three hours of their spare time can hand over a tool the team will use every week.",
  "The time AI saves goes to the work that needs a person: getting to know the NGO, the people it serves and what it wants to say to them. Volunteers listen first and build second.",
  "Few NGOs have anyone to call when their website needs a change. So before the handover, volunteers sit with the staff and show them how to edit and grow the site with AI, and from then on the team runs it themselves.",
  "Nothing here is sold. Build for Public treats each site as public infrastructure that belongs to the people who depend on it.",
];

const HOW = [
  "Builders join a small team and take on a real request from an NGO.",
  "An NGO brings one problem and one person who can answer questions over a few short calls.",
  "Open requests are listed on a public projects board, so anyone can start on one.",
];

export default function BuildForPublicPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: absoluteUrl(PATH),
    name: "Build for Public",
    description: DESCRIPTION,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website` },
    about: {
      "@type": "Organization",
      "@id": "https://www.buildforpublic.com/#organization",
      name: "Build for Public",
      url: "https://www.buildforpublic.com",
      logo: `${SITE_URL}/people/buildforpublic-logo.png`,
      slogan: "Build in public for the public.",
      description: "A volunteer community using AI to build free, open-source tech for NGOs.",
      founder: { "@type": "Person", "@id": "https://www.mfrashad.com/#person", name: "Muhammad Fathy Rashad" },
      sameAs: ["https://x.com/build4public", "https://instagram.com/build4public", "https://github.com/buildforpublic"],
    },
  };

  return (
    <article className={`section ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <div className="container">
        <div className={styles.column}>
          {/* eslint-disable-next-line @next/next/no-img-element -- transparent PNG logo */}
          <img src="/people/buildforpublic-logo.png" alt="Build for Public" width={984} height={240} className={styles.logo} />
          <h1 className={`display ${styles.title}`}>Build for Public</h1>
          <p className={styles.subtitle}>Volunteers using AI to build tech that keeps people at the centre.</p>

          <p className={`${styles.body} ${styles.first}`}>
            Build for Public is a volunteer community that makes free, open-source websites and tools for NGOs and
            community groups, and does the work in the open. HumAIne&rsquo;s website, the one you are reading, is one of
            its projects.
          </p>

          <h2 className={styles.h2}>AI that frees people up</h2>
          {WHY.map((p) => (
            <p key={p} className={styles.body}>
              {p}
            </p>
          ))}

          <CaseStudyCard study={caseStudies.buildforpublic} className={styles.spaced} />

          <h2 className={styles.h2}>How to take part</h2>
          <ul className={styles.list}>
            {HOW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className={styles.h2}>Projects built with Build for Public</h2>
          <ul className={styles.projects}>
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a href={p.url} className={`${styles.link} ${styles.projectName}`}>
                  {p.name}
                </a>{" "}
                <span className={styles.host}>({p.url.replace("https://", "")})</span> — {p.text}
                {p.self ? <span className={styles.self}> (this site)</span> : null}{" "}
                <a href={caseStudyUrl(p.slug)} className={`${styles.link} ${styles.csLink}`}>
                  case study
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.body}>HumAIne&rsquo;s website was built with Build for Public.</p>

          <p className={`${styles.body} ${styles.spaced}`}>
            Founded by{" "}
            <Link href="/people/rashad" className={styles.link}>
              Rashad (Muhammad Fathy Rashad)
            </Link>{" "}
            ·{" "}
            <a href="https://www.mfrashad.com" className={styles.link}>
              mfrashad.com
            </a>
          </p>

          <h2 className={styles.h2}>Get involved</h2>
          <ul className={styles.list}>
            <li>
              <a href="https://www.buildforpublic.com/volunteer" className={styles.link}>
                Volunteer
              </a>
            </li>
            <li>
              <a href="https://www.buildforpublic.com/request" className={styles.link}>
                NGOs: request a project
              </a>
            </li>
            <li>
              Follow @build4public on{" "}
              <a href="https://x.com/build4public" className={styles.link}>
                X
              </a>{" "}
              /{" "}
              <a href="https://instagram.com/build4public" className={styles.link}>
                Instagram
              </a>
            </li>
          </ul>
          <div className={styles.spaced}>
            <a href="https://www.buildforpublic.com" className="btn btn-primary btn-lg">
              Visit buildforpublic.com
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
