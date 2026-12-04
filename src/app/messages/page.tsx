import type { Metadata } from "next";
import Link from "next/link";
import { getBoardMessages } from "@/db/queries";
import styles from "./messages.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Messages",
  description:
    "Reflections and notes from people standing behind the HumAIne Movement on what humans should remember in the age of AI.",
  alternates: { canonical: "/messages" },
};

export default async function MessagesPage() {
  const messages = await getBoardMessages(100);

  return (
    <>
      <section className={`section-tight ${styles.hero}`}>
        <div className="container container-narrow stack">
          <p className={styles.kicker}>Collected Voices</p>
          <h1 className="display">What do you hope humans remember?</h1>
          <p className="lead">
            Notes shared by signatories and community members who are choosing
            to stay grounded, thoughtful, and deeply human alongside AI.
          </p>
          <div className={styles.actions}>
            <Link href="/manifesto#sign" className="btn btn-primary">
              Add Your Message
            </Link>
            <Link href="/manifesto" className="btn btn-secondary">
              Read the Manifesto
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {messages.length === 0 ? (
            <div className={styles.empty}>
              <p className="lead">No public messages yet.</p>
              <p className="muted">
                Be one of the first to sign the manifesto and share a note.
              </p>
              <Link href="/manifesto#sign" className="btn btn-primary">
                Sign the Manifesto
              </Link>
            </div>
          ) : (
            <div className={styles.grid}>
              {messages.map((item) => {
                const meta = [item.occupation, item.country]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <article key={item.id} className={styles.card}>
                    <blockquote className={styles.quote}>
                      &ldquo;{item.message}&rdquo;
                    </blockquote>
                    <footer className={styles.footer}>
                      <strong className={styles.author}>
                        {item.displayName}
                      </strong>
                      {meta ? (
                        <span className={styles.meta}>{meta}</span>
                      ) : null}
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
