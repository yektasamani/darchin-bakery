"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { MENU_ITEMS } from "@/lib/menu";
import { SHIPPING_FLAT_RATE, MIN_LEAD_DAYS, type Fulfillment } from "@/lib/orders";
import styles from "./CheckoutForm.module.css";

function minDateString() {
  const d = new Date();
  d.setDate(d.getDate() + MIN_LEAD_DAYS);
  return d.toISOString().slice(0, 10);
}

export default function CheckoutForm() {
  const router = useRouter();
  const { lines, clear } = useCart();
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [requestedDate, setRequestedDate] = useState(minDateString());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      lines
        .map((line) => {
          const item = MENU_ITEMS.find((i) => i.id === line.id);
          return item ? { item, quantity: line.quantity } : null;
        })
        .filter(
          (row): row is { item: (typeof MENU_ITEMS)[number]; quantity: number } =>
            row !== null
        ),
    [lines]
  );

  const pickupOnlyItems = rows.filter((row) => !row.item.shipsWell);
  const blockedByShipping = fulfillment === "ship" && pickupOnlyItems.length > 0;

  const subtotal = rows.reduce((sum, row) => sum + row.item.price * row.quantity, 0);
  const shippingFee = fulfillment === "ship" ? SHIPPING_FLAT_RATE : 0;
  const total = subtotal + shippingFee;

  if (rows.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Your cart is empty — add something from the menu first.</p>
        <Link href="/menu" className="btn btn-primary">
          Browse the Menu
        </Link>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (blockedByShipping) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: rows.map((row) => ({
            menuItemId: row.item.id,
            quantity: row.quantity,
          })),
          fulfillment,
          requestedDate,
          contact: { name, email, phone: phone || undefined },
          shippingAddress:
            fulfillment === "ship"
              ? {
                  line1: addressLine1,
                  line2: addressLine2 || undefined,
                  city,
                  state,
                  zip,
                }
              : undefined,
          notes: notes || undefined,
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      clear();
      router.push(`/order-confirmation?id=${encodeURIComponent(data.id)}`);
    } catch {
      setError(
        "Something went wrong sending your order — please try again, or reach out directly."
      );
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.grid}>
        <section className={styles.column}>
          <h2 className={styles.sectionTitle}>Fulfillment</h2>
          <div className={styles.toggle}>
            <button
              type="button"
              className={`${styles.toggleBtn} ${fulfillment === "pickup" ? styles.toggleActive : ""}`}
              onClick={() => setFulfillment("pickup")}
            >
              Pickup
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${fulfillment === "ship" ? styles.toggleActive : ""}`}
              onClick={() => setFulfillment("ship")}
            >
              Ship
            </button>
          </div>

          {blockedByShipping && (
            <p className={styles.warning}>
              {pickupOnlyItems.map((r) => r.item.name).join(", ")}{" "}
              {pickupOnlyItems.length === 1 ? "is" : "are"} best picked up fresh and
              can&apos;t be shipped. Switch to pickup or remove{" "}
              {pickupOnlyItems.length === 1 ? "it" : "them"} from your cart to continue.
            </p>
          )}

          <label className={styles.field}>
            <span>Requested date</span>
            <input
              type="date"
              required
              min={minDateString()}
              value={requestedDate}
              onChange={(e) => setRequestedDate(e.target.value)}
            />
          </label>

          <h2 className={styles.sectionTitle}>Contact</h2>
          <label className={styles.field}>
            <span>Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>Phone (optional)</span>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>

          {fulfillment === "ship" && (
            <>
              <h2 className={styles.sectionTitle}>Shipping Address</h2>
              <label className={styles.field}>
                <span>Address</span>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                />
              </label>
              <label className={styles.field}>
                <span>Apt / suite (optional)</span>
                <input
                  type="text"
                  value={addressLine2}
                  onChange={(e) => setAddressLine2(e.target.value)}
                />
              </label>
              <div className={styles.row3}>
                <label className={styles.field}>
                  <span>City</span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </label>
                <label className={styles.field}>
                  <span>State</span>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  />
                </label>
                <label className={styles.field}>
                  <span>ZIP</span>
                  <input
                    type="text"
                    required
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                  />
                </label>
              </div>
            </>
          )}

          <label className={styles.field}>
            <span>Order notes (optional)</span>
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
        </section>

        <aside className={styles.summary}>
          <h2 className={styles.sectionTitle}>Order Summary</h2>
          <ul className={styles.summaryList}>
            {rows.map((row) => (
              <li key={row.item.id}>
                <span>
                  {row.quantity}× {row.item.name}
                </span>
                <span>${(row.item.price * row.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          {fulfillment === "ship" && (
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>${shippingFee.toFixed(2)}</span>
            </div>
          )}
          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <p className={styles.disclaimer}>
            This isn&apos;t a payment — I&apos;ll confirm your order and send payment
            details within 24 hours.
          </p>
          {error && <p className={styles.error}>{error}</p>}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting || blockedByShipping}
          >
            {submitting ? "Sending..." : "Submit Order Request"}
          </button>
        </aside>
      </div>
    </form>
  );
}
