import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About — Darchin Bakery",
  description:
    "Darchin means cinnamon in Persian — warmth, comfort, and home. The story behind the bakery.",
};

const VALUES = [
  {
    title: "Small batch",
    description: "Every order is baked in a real home kitchen, a few at a time — never mass-produced.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12c1.5-6 6-8 8-8s6.5 2 8 8" />
        <path d="M3 12h18l-1.2 3.5H4.2L3 12Z" />
      </svg>
    ),
  },
  {
    title: "Made to order",
    description: "Nothing sits waiting on a shelf. Your order is baked fresh once you request it.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    title: "Made with love",
    description: "Recipes passed down and reworked with care — the kind of baking I'd do for my own family.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 20s-7-4.4-9.5-8.7C.9 8 2 5 5 4.4c2-.4 3.7.6 4.6 2C10.5 5 12.2 4 14.2 4.4c3 .6 4.1 3.6 2.5 6.9C14.2 15.6 12 20 12 20Z" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.hero}`}>
          <span className="eyebrow">Bakes with Meaning</span>
          <h1>Made by me, for people I love</h1>
        </section>

        <section className={`container ${styles.story}`}>
          <div className={styles.storyPhoto}>
            <Image
              src="/images/about.jpg"
              alt="Darchin holding a freshly baked tart, decorated with cream and candied fruit"
              width={932}
              height={1600}
              sizes="(max-width: 760px) 100vw, 40vw"
              style={{ width: "100%", height: "auto" }}
              priority
            />
          </div>
          <div className={styles.storyBody}>
            <p>
              Darchin means cinnamon in Persian — warmth, comfort, and home. It&apos;s
              the smell that fills a kitchen when something has been baking for
              hours, and it&apos;s the feeling I wanted this little bakery to carry.
            </p>
            <p>
              I started baking for family and friends long before this was a
              website — birthdays, holidays, the kind of gatherings where
              someone always asks for the recipe. Baklava layered the way my
              grandmother taught me. Rosewater and cardamom, because that&apos;s
              what home tastes like to me.
            </p>
            <p>
              Now I&apos;m opening that same kitchen up to a few more people.
              Everything is still made by hand, in small batches, to order —
              nothing mass-produced, nothing sitting around waiting. When you
              order from Darchin, you&apos;re getting the same care I&apos;d put into
              a batch for my own table.
            </p>
            <Link href="/menu" className="btn btn-primary">
              Browse the Menu
            </Link>
          </div>
        </section>

        <section className={styles.valuesSection}>
          <div className="container">
            <div className={styles.valuesGrid}>
              {VALUES.map((value) => (
                <div key={value.title} className={styles.valueCard}>
                  <div className={styles.valueIcon}>{value.icon}</div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
