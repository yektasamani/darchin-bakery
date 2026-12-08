"use client";

import { useCart } from "@/lib/cart-context";
import type { MenuItem } from "@/lib/menu";
import styles from "./BakeCard.module.css";

export default function BakeCard({
  item,
  showAllergens = false,
}: {
  item: MenuItem;
  showAllergens?: boolean;
}) {
  const { lines, addItem, setQuantity } = useCart();
  const line = lines.find((l) => l.id === item.id);

  return (
    <article className={styles.card}>
      <div className={`${styles.photo} ${styles[`accent-${item.accent}`]}`} aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M4 12c1.5-6 6-8 8-8s6.5 2 8 8" />
          <path d="M3 12h18l-1.2 3.5H4.2L3 12Z" />
          <path d="M6 15.5 5 20h14l-1-4.5" />
        </svg>
      </div>
      <div className={styles.body}>
        <div className={styles.headRow}>
          <h3>{item.name}</h3>
          <span className={styles.price}>{item.priceLabel}</span>
        </div>
        <p className={styles.description}>{item.description}</p>
        {showAllergens && item.allergens.length > 0 && (
          <p className={styles.allergens}>Contains: {item.allergens.join(", ")}</p>
        )}
        {!item.shipsWell && (
          <span className={styles.shipNote}>
            Best picked up fresh — not available for shipping
          </span>
        )}
        {line ? (
          <div className={styles.stepper}>
            <button
              type="button"
              onClick={() => setQuantity(item.id, line.quantity - 1)}
              aria-label={`Decrease ${item.name} quantity`}
            >
              −
            </button>
            <span>{line.quantity} in cart</span>
            <button
              type="button"
              onClick={() => setQuantity(item.id, line.quantity + 1)}
              aria-label={`Increase ${item.name} quantity`}
            >
              +
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => addItem(item.id)}>
            Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
