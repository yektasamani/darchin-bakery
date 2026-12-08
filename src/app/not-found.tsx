import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className={`container ${styles.section}`}>
          <span className="eyebrow">Page Not Found</span>
          <h1>This one didn&apos;t make it out of the oven</h1>
          <p>
            The page you&apos;re looking for doesn&apos;t exist — but the menu
            definitely does.
          </p>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
