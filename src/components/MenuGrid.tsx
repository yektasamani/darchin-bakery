"use client";

import { useState } from "react";
import { MENU_ITEMS, CATEGORIES } from "@/lib/menu";
import BakeCard from "@/components/BakeCard";
import styles from "./MenuGrid.module.css";

export default function MenuGrid() {
  const [category, setCategory] = useState<string>("all");

  const items = MENU_ITEMS.filter(
    (item) => item.active && (category === "all" || item.category === category)
  );

  return (
    <div>
      <div className={styles.filters}>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`${styles.filterBtn} ${category === c.id ? styles.filterActive : ""}`}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {items.map((item) => (
          <BakeCard key={item.id} item={item} showAllergens />
        ))}
      </div>

      {items.length === 0 && (
        <p className={styles.empty}>No items in this category yet.</p>
      )}
    </div>
  );
}
