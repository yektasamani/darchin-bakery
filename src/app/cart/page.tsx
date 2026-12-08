import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartView from "@/components/CartView";
import styles from "./cart.module.css";

export const metadata: Metadata = {
  title: "Cart — Darchin Bakery",
  description: "Review your order before checkout.",
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.section}`}>
          <div className={styles.heading}>
            <span className="eyebrow">Your Cart</span>
            <h1>Cart</h1>
          </div>
          <CartView />
        </section>
      </main>
      <Footer />
    </>
  );
}
