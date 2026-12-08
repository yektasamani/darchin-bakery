"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { MENU_ITEMS } from "@/lib/menu";
import styles from "./CartView.module.css";

export default function CartView() {
  const { lines, setQuantity, removeItem, totalCount } = useCart();

  const rows = lines
    .map((line) => {
      const item = MENU_ITEMS.find((i) => i.id === line.id);
      return item ? { item, quantity: line.quantity } : null;
    })
    .filter((row): row is { item: (typeof MENU_ITEMS)[number]; quantity: number } => row !== null);

  const subtotal = rows.reduce((sum, row) => sum + row.item.price * row.quantity, 0);

  if (rows.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Your cart is empty.</p>
        <Link href="/menu" className="btn btn-primary">
          Browse the Menu
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
        {rows.map(({ item, quantity }) => (
          <li key={item.id} className={styles.row}>
            <div
              className={`${styles.thumb} ${styles[`accent-${item.accent}`]}`}
              aria-hidden="true"
            />
            <div className={styles.info}>
              <h3>{item.name}</h3>
              <span className={styles.unitPrice}>{item.priceLabel}</span>
            </div>
            <div className={styles.stepper}>
              <button
                type="button"
                onClick={() => setQuantity(item.id, quantity - 1)}
                aria-label={`Decrease ${item.name} quantity`}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(item.id, quantity + 1)}
                aria-label={`Increase ${item.name} quantity`}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className={styles.remove}
              onClick={() => removeItem(item.id)}
              aria-label={`Remove ${item.name}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.summary}>
        <div className={styles.subtotalRow}>
          <span>
            Subtotal ({totalCount} item{totalCount === 1 ? "" : "s"})
          </span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <p className={styles.note}>
          Shipping or pickup and your final total are confirmed at checkout.
        </p>
        <Link href="/checkout" className="btn btn-primary">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
