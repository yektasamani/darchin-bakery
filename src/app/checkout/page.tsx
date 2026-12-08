import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/CheckoutForm";
import styles from "./checkout.module.css";

export const metadata: Metadata = {
  title: "Checkout — Darchin Bakery",
  description: "Choose pickup or shipping, pick a date, and submit your order request.",
};

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.section}`}>
          <div className={styles.heading}>
            <span className="eyebrow">Checkout</span>
            <h1>Almost there</h1>
          </div>
          <CheckoutForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
