import styles from "./HowItWorksGrid.module.css";

const STEPS = [
  {
    step: "1",
    title: "Choose",
    description: "Browse the menu and add your favorites to the cart.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 12h18l-1.5 8h-15L3 12Z" />
        <path d="M4 12c0-3 3.5-8 8-8s8 5 8 8" />
      </svg>
    ),
  },
  {
    step: "2",
    title: "Pick a Date",
    description: "Choose pickup or shipping and a date that works for you.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 3v3M17 3v3M4 9h16" />
        <rect x="4" y="5" width="16" height="16" rx="2" />
      </svg>
    ),
  },
  {
    step: "3",
    title: "Freshly Baked",
    description: "Your order is made fresh, in small batches, just for you.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 21v-6a6 6 0 0 1 12 0v6" />
        <path d="M4 21h16" />
      </svg>
    ),
  },
  {
    step: "4",
    title: "Pick Up & Enjoy",
    description: "Grab your order — or wait for it to arrive at your door.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 8h12l-1 12H7L6 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
    ),
  },
];

export default function HowItWorksGrid() {
  return (
    <div className={styles.grid}>
      {STEPS.map((item) => (
        <div key={item.step} className={styles.step}>
          <div className={styles.icon}>{item.icon}</div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
