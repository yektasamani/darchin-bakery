import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuGrid from "@/components/MenuGrid";
import styles from "./menu.module.css";

export const metadata: Metadata = {
  title: "Menu — Darchin Bakery",
  description:
    "Browse small-batch bakes made to order — cookies, pastries, and cakes.",
};

export default function MenuPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.hero}`}>
          <span className="eyebrow">The Menu</span>
          <h1>Small batch, made to order</h1>
          <p>
            Everything here is baked fresh after you order, so please allow a
            few days&apos; lead time. Cream-frosted items are best picked up
            fresh and aren&apos;t available for shipping.
          </p>
        </section>

        <section className={`container ${styles.gridSection}`}>
          <MenuGrid />
        </section>
      </main>
      <Footer />
    </>
  );
}
