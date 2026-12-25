import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BRAND_CONFIG } from "@/data/brand";
import { getProductById } from "@/data/products";
import type { CartItem } from "@/types/store";

const STORAGE_KEY = "inspired27-cart-v1";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalIdr: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
  freeShippingProgress: number;
  isOpen: boolean;
  addItem: (productId: string, colorwayId: string, size: string, qty?: number) => void;
  removeItem: (productId: string, colorwayId: string, size: string) => void;
  updateQuantity: (productId: string, colorwayId: string, size: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function isValidCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate["productId"] === "string" &&
    typeof candidate["colorwayId"] === "string" &&
    typeof candidate["size"] === "string" &&
    typeof candidate["quantity"] === "number" &&
    Number.isFinite(candidate["quantity"]) &&
    candidate["quantity"] > 0
  );
}

function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem).filter((item) => Boolean(getProductById(item.productId)));
  } catch {
    return [];
  }
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    setItems(loadCartFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (productId: string, colorwayId: string, size: string, qty = 1) => {
      const safeQty = Math.max(1, Math.floor(qty));
      setItems((prev) => {
        const index = prev.findIndex(
          (item) =>
            item.productId === productId &&
            item.colorwayId === colorwayId &&
            item.size === size,
        );
        if (index >= 0) {
          return prev.map((item, i) =>
            i === index ? { ...item, quantity: item.quantity + safeQty } : item,
          );
        }
        return [...prev, { productId, colorwayId, size, quantity: safeQty }];
      });
    },
    [],
  );

  const removeItem = useCallback((productId: string, colorwayId: string, size: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.colorwayId === colorwayId &&
            item.size === size
          ),
      ),
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, colorwayId: string, size: string, qty: number) => {
      const nextQty = Math.floor(qty);
      setItems((prev) => {
        if (nextQty <= 0) {
          return prev.filter(
            (item) =>
              !(
                item.productId === productId &&
                item.colorwayId === colorwayId &&
                item.size === size
              ),
          );
        }
        return prev.map((item) =>
          item.productId === productId &&
          item.colorwayId === colorwayId &&
          item.size === size
            ? { ...item, quantity: nextQty }
            : item,
        );
      });
    },
    [],
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotalIdr = useMemo(
    () =>
      items.reduce((sum, item) => {
        const product = getProductById(item.productId);
        return sum + (product ? product.priceIdr * item.quantity : 0);
      }, 0),
    [items],
  );

  const freeShippingThreshold = BRAND_CONFIG.freeShippingThresholdIdr;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotalIdr);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotalIdr / freeShippingThreshold) * 100),
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotalIdr,
      freeShippingThreshold,
      remainingForFreeShipping,
      freeShippingProgress,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
    }),
    [
      items,
      itemCount,
      subtotalIdr,
      freeShippingThreshold,
      remainingForFreeShipping,
      freeShippingProgress,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
