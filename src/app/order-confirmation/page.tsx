import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./confirmation.module.css";

export const metadata: Metadata = {
  title: "Order Received — Darchin Bakery",
  description: "Thanks for your order request.",
};

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;

  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.section}`}>
          <span className="eyebrow">Order Received</span>
          <h1>Thank you!</h1>
          <p className={styles.body}>
            I&apos;ll confirm your order and send payment details within 24 hours.
            If anything needs to change in the meantime, just reply to the
            confirmation email or reach out on Instagram.
          </p>
          {id && <p className={styles.orderId}>Order reference: {id.slice(0, 8)}</p>}
          <Link href="/menu" className="btn btn-primary">
            Back to the Menu
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
