import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaitlistForm from "@/components/WaitlistForm";
import BakeCard from "@/components/BakeCard";
import HowItWorksGrid from "@/components/HowItWorksGrid";
import { MENU_ITEMS } from "@/lib/menu";
import styles from "./page.module.css";

const FEATURED_BAKES = MENU_ITEMS.filter((item) => item.featured);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <span className="eyebrow">Small batch. Made to order.</span>
            <h1 className={styles.heroTitle}>Warm, thoughtful bakes made with love.</h1>
            <p className={styles.heroSubtitle}>
              Darchin means cinnamon — warmth, comfort, and home. I started baking
              for family and friends, and now I&apos;m creating small batches made
              just for you.
            </p>
            <div className={styles.heroActions}>
              <Link href="/menu" className="btn btn-primary">
                Browse Menu
              </Link>
              <Link href="/how-it-works" className="btn btn-secondary">
                How It Works
              </Link>
            </div>
          </div>
        </section>

        <section className={`container ${styles.section}`}>
          <div className={styles.sectionHeading}>
            <span className="eyebrow">Featured Bakes</span>
            <h2>A few of my favorites</h2>
          </div>

          <div className={styles.bakesGrid}>
            {FEATURED_BAKES.map((item) => (
              <BakeCard key={item.id} item={item} />
            ))}
          </div>

          <div className={styles.viewMenu}>
            <Link href="/menu" className="btn btn-secondary">
              See Full Menu
            </Link>
          </div>
        </section>

        <section className={`container ${styles.about}`}>
          <div className={styles.aboutPhoto}>
            <Image
              src="/images/about.jpg"
              alt="Darchin holding a freshly baked tart, decorated with cream and candied fruit"
              width={932}
              height={1600}
              sizes="(max-width: 760px) 100vw, 50vw"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className={styles.aboutBody}>
            <span className="eyebrow">Bakes with Meaning</span>
            <h2>Made by me, for people I love</h2>
            <p>
              Darchin means cinnamon in Persian — warmth, comfort, and home. I
              started baking for family and friends, and now I&apos;m creating
              small batches made just for you. Every order is made to order,
              in a real home kitchen, with the same care I&apos;d put into a
              batch for my own table.
            </p>
            <Link href="/about" className={styles.aboutLink}>
              Read our full story →
            </Link>
          </div>
        </section>

        <section id="how-it-works" className={styles.howSection}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <span className="eyebrow">How It Works</span>
              <h2>From my kitchen to yours</h2>
            </div>
            <HowItWorksGrid />
            <div className={styles.viewMenu}>
              <Link href="/how-it-works" className={styles.aboutLink}>
                Lead time, pickup & shipping details →
              </Link>
            </div>
          </div>
        </section>

        <section className={`container ${styles.waitlist}`}>
          <span className="eyebrow">Be the First to Know</span>
          <h2>Freshly baked, straight to your inbox</h2>
          <p className={styles.waitlistSubtitle}>
            Get notified when the full menu launches and when new seasonal
            bakes drop.
          </p>
          <WaitlistForm source="home" />
        </section>
      </main>
      <Footer />
    </>
  );
}
