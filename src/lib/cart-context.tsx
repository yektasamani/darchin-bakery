"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export interface CartLine {
  id: string;
  quantity: number;
}

const STORAGE_KEY = "darchin-cart";

let lines: CartLine[] = [];
let hydrated = false;
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // ignore unavailable storage
  }
}

function hydrate() {
  if (hydrated) return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) lines = JSON.parse(raw);
  } catch {
    // ignore malformed/unavailable storage
  }
}

function subscribe(callback: () => void) {
  hydrate();
  listeners.add(callback);

  function onStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY) return;
    try {
      lines = event.newValue ? JSON.parse(event.newValue) : [];
    } catch {
      lines = [];
    }
    notify();
  }
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  return lines;
}

function getServerSnapshot() {
  return lines;
}

function setLines(next: CartLine[]) {
  lines = next;
  persist();
  notify();
}

function addItem(id: string, quantity = 1) {
  const existing = lines.find((line) => line.id === id);
  if (existing) {
    setLines(
      lines.map((line) =>
        line.id === id ? { ...line, quantity: line.quantity + quantity } : line
      )
    );
  } else {
    setLines([...lines, { id, quantity }]);
  }
}

function removeItem(id: string) {
  setLines(lines.filter((line) => line.id !== id));
}

function setQuantity(id: string, quantity: number) {
  if (quantity <= 0) {
    removeItem(id);
    return;
  }
  setLines(lines.map((line) => (line.id === id ? { ...line, quantity } : line)));
}

function clear() {
  setLines([]);
}

interface CartContextValue {
  lines: CartLine[];
  addItem: typeof addItem;
  removeItem: typeof removeItem;
  setQuantity: typeof setQuantity;
  clear: typeof clear;
  totalCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const currentLines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const totalCount = currentLines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <CartContext.Provider
      value={{ lines: currentLines, addItem, removeItem, setQuantity, clear, totalCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
