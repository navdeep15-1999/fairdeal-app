import { getProduct } from '@/data/products';
import type { CartLine } from '@/types';

import { createStore } from './createStore';

type CartState = { lines: CartLine[] };

export const cartStore = createStore<CartState>({ lines: [] });

export const useCartLines = () => cartStore.useStore((s) => s.lines);

export const useQty = (productId: string) =>
  cartStore.useStore((s) => s.lines.find((l) => l.productId === productId)?.qty ?? 0);

export const setQty = (productId: string, qty: number) =>
  cartStore.setState((s) => {
    const rest = s.lines.filter((l) => l.productId !== productId);
    if (qty <= 0) return { lines: rest };
    const exists = s.lines.some((l) => l.productId === productId);
    return {
      lines: exists
        ? s.lines.map((l) => (l.productId === productId ? { ...l, qty } : l))
        : [...s.lines, { productId, qty }],
    };
  });

/** Adds many lines at once (smart cart / resume cart / reorder). */
export const addLines = (lines: CartLine[]) =>
  cartStore.setState((s) => {
    const map = new Map(s.lines.map((l) => [l.productId, l.qty]));
    lines.forEach((l) => map.set(l.productId, (map.get(l.productId) ?? 0) + l.qty));
    return { lines: [...map].map(([productId, qty]) => ({ productId, qty })) };
  });

export const clearCart = () => cartStore.setState({ lines: [] });

export const summarize = (lines: CartLine[]) =>
  lines.reduce(
    (acc, l) => {
      const p = getProduct(l.productId);
      acc.count += l.qty;
      acc.total += p.price * l.qty;
      acc.mrp += p.mrp * l.qty;
      return acc;
    },
    { count: 0, total: 0, mrp: 0 },
  );
