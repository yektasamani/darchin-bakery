import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact — Darchin Bakery",
  description: "Get in touch with Darchin Bakery by form, email, or Instagram.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.section}`}>
          <div className={styles.heading}>
            <span className="eyebrow">Contact</span>
            <h1>Say hello</h1>
            <p>
              Questions about an order, a custom cake, or anything else — send
              a note and I&apos;ll get back to you.
            </p>
          </div>

          <div className={styles.grid}>
            <ContactForm />

            <aside className={styles.aside}>
              <div className={styles.asideBlock}>
                <h2>Email</h2>
                <a href="mailto:hello@darchinbakery.com">hello@darchinbakery.com</a>
              </div>
              <div className={styles.asideBlock}>
                <h2>Instagram</h2>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  @darchinbakery
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
