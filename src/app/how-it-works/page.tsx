import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HowItWorksGrid from "@/components/HowItWorksGrid";
import { MIN_LEAD_DAYS, SHIPPING_FLAT_RATE } from "@/lib/orders";
import styles from "./how-it-works.module.css";

export const metadata: Metadata = {
  title: "How It Works — Darchin Bakery",
  description: "Lead time, pickup, and shipping details for ordering from Darchin Bakery.",
};

const DETAILS = [
  {
    title: "Lead Time",
    body: `Everything is baked fresh after you order, so please allow at least ${MIN_LEAD_DAYS} days' lead time. Ordering for something further out (a party, a holiday) — the earlier you reach out, the better.`,
  },
  {
    title: "Pickup",
    body: "Pickup is by appointment. Once I confirm your order, I'll follow up with an exact address and a pickup window that works for both of us.",
  },
  {
    title: "Shipping",
    body: `Ship-friendly items (cookies, baklava, and the Persian Love Cake) can be shipped for a flat $${SHIPPING_FLAT_RATE} per order. Cream-frosted items are best picked up fresh and aren't available for shipping.`,
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.hero}`}>
          <span className="eyebrow">How It Works</span>
          <h1>From my kitchen to yours</h1>
        </section>

        <section className={`container ${styles.gridSection}`}>
          <HowItWorksGrid />
        </section>

        <section className={styles.detailSection}>
          <div className={`container ${styles.detailGrid}`}>
            {DETAILS.map((detail) => (
              <div key={detail.title} className={styles.detailCard}>
                <h2>{detail.title}</h2>
                <p>{detail.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`container ${styles.cta}`}>
          <Link href="/menu" className="btn btn-primary">
            Browse the Menu
          </Link>
          <Link href="/faq" className="btn btn-secondary">
            More Questions? See the FAQ
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
