import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import { MIN_LEAD_DAYS, SHIPPING_FLAT_RATE } from "@/lib/orders";
import styles from "./faq.module.css";

export const metadata: Metadata = {
  title: "FAQ — Darchin Bakery",
  description: "Lead time, allergens, payment, pickup, shipping, and cancellation questions answered.",
};

const FAQ_ITEMS = [
  {
    question: "How much lead time do you need?",
    answer: `Everything is baked fresh after you order, so please allow at least ${MIN_LEAD_DAYS} days. For something bigger, like a cake for a party, reaching out a week or more ahead gives me the most flexibility.`,
  },
  {
    question: "Do you list allergens?",
    answer: "Each menu item lists what it contains. My kitchen isn't nut-free, dairy-free, or gluten-free, so if you have a serious allergy, please reach out before ordering so we can talk it through.",
  },
  {
    question: "How do I pay?",
    answer: "Placing an order online submits a request, not a payment. Once I confirm availability, I'll send a Venmo or Zelle request for payment — online checkout is coming in a future update.",
  },
  {
    question: "Where and when is pickup?",
    answer: "Pickup is by appointment. After I confirm your order, I'll follow up with an exact address and a pickup window that works for both of us.",
  },
  {
    question: "Do you ship, and how much does it cost?",
    answer: `Ship-friendly items can be shipped for a flat $${SHIPPING_FLAT_RATE} per order. Cream-frosted items are best picked up fresh and aren't available for shipping. If you're not sure whether your area is covered, just ask.`,
  },
  {
    question: "What's your cancellation policy?",
    answer: "Since everything is made to order, I ask for at least 48 hours' notice to cancel or make changes. Reach out as soon as you know and I'll do my best to work with you.",
  },
];

export default function FaqPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.hero}`}>
          <span className="eyebrow">FAQ</span>
          <h1>Questions, answered</h1>
        </section>

        <section className={`container ${styles.body}`}>
          <FaqAccordion items={FAQ_ITEMS} />
        </section>
      </main>
      <Footer />
    </>
  );
}
