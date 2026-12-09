"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Icon from "@/components/Icon";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  variant: string;
  image: string;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  /** False until the cart has been read from localStorage. */
  ready: boolean;
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, "qty">, toastMessage?: string) => void;
  updateQty: (id: string, variant: string, delta: number) => void;
  remove: (id: string, variant: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "watch_store_cart";
const CartContext = createContext<CartContextValue | null>(null);

function readStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setItems(readStorage());
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setItems(readStorage());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const add = useCallback<CartContextValue["add"]>(
    (item, toastMessage) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === item.id && i.variant === item.variant);
        if (existing) {
          return prev.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { ...item, qty: 1 }];
      });
      showToast(toastMessage ?? `${item.name} added to bag`);
    },
    [showToast],
  );

  const updateQty = useCallback((id: string, variant: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id && i.variant === variant ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const remove = useCallback((id: string, variant: string) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      ready,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + i.price * i.qty, 0),
      add,
      updateQty,
      remove,
      clear,
    }),
    [items, ready, add, updateQty, remove, clear],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-sm border border-light-outline-variant flex items-center gap-gutter-sm"
        >
          <Icon name="check_circle" className="text-[18px]" />
          <span className="font-body text-label-lg">{toast}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
