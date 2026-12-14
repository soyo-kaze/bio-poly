"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { products, type ProductVariant } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";

export type QuoteUnit = "kg" | "packs";

export interface QuoteCartItem {
  lineId: string;
  productId: string;
  skuCode: string;
  productName: string;
  size: string;
  loadLabel: string;
  micron: string;
  customPrint: boolean;
  quantity: number;
  unit: QuoteUnit;
}

export interface AddQuoteItemInput {
  productId: string;
  size?: string;
  customPrint?: boolean;
  quantity?: number;
  unit?: QuoteUnit;
  openOnAdd?: boolean;
}

interface StoredQuoteCartV1 {
  version: 1;
  items: QuoteCartItem[];
}

interface QuoteCartActionsValue {
  addItem: (input: AddQuoteItemInput) => void;
  updateQuantity: (lineId: string, quantity: number, unit?: QuoteUnit) => void;
  updateVariant: (lineId: string, size: string) => void;
  toggleCustomPrint: (lineId: string, customPrint?: boolean) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

interface QuoteCartContextValue extends QuoteCartActionsValue {
  items: QuoteCartItem[];
  itemCount: number;
  isOpen: boolean;
  isHydrated: boolean;
}

const QuoteCartContext = createContext<QuoteCartContextValue | null>(null);
const QuoteCartActionsContext = createContext<QuoteCartActionsValue | null>(null);

const productById = new Map(products.map((product) => [product.id, product]));
const EMPTY_ITEMS: QuoteCartItem[] = [];
const storeListeners = new Set<() => void>();

let cachedRawStorage: string | null | undefined;
let cachedParsedItems: QuoteCartItem[] = EMPTY_ITEMS;

function createLineId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `line_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function sanitizeQuantity(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.min(100000, Math.round(value)));
}

function parseStoredCart(raw: string | null): QuoteCartItem[] {
  if (!raw) return EMPTY_ITEMS;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredQuoteCartV1>;
    if (parsed?.version !== 1 || !Array.isArray(parsed.items)) {
      return EMPTY_ITEMS;
    }

    const validItems: QuoteCartItem[] = [];
    for (const candidate of parsed.items) {
      if (!candidate || typeof candidate !== "object") continue;
      const product =
        typeof candidate.productId === "string"
          ? productById.get(candidate.productId)
          : undefined;
      if (!product) continue;

      const variant: ProductVariant =
        product.variants.find((v) => v.size === candidate.size) ??
        product.variants[0];
      if (!variant) continue;

      validItems.push({
        lineId:
          typeof candidate.lineId === "string" && candidate.lineId.length > 0
            ? candidate.lineId
            : createLineId(),
        productId: product.id,
        skuCode: product.skuCode,
        productName: product.name,
        size: variant.size,
        loadLabel: variant.loadLabel,
        micron: variant.micron,
        customPrint: Boolean(candidate.customPrint && product.customPrintable),
        quantity: sanitizeQuantity(Number(candidate.quantity ?? product.moqKg)),
        unit: candidate.unit === "packs" ? "packs" : "kg",
      });
    }
    return validItems.length > 0 ? validItems : EMPTY_ITEMS;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getCartSnapshot(): QuoteCartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(siteConfig.quoteCartStorageKey);
    if (raw === cachedRawStorage) {
      return cachedParsedItems;
    }
    cachedRawStorage = raw;
    cachedParsedItems = parseStoredCart(raw);
    return cachedParsedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerCartSnapshot(): QuoteCartItem[] {
  return EMPTY_ITEMS;
}

function subscribeToCartStore(callback: () => void): () => void {
  storeListeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === siteConfig.quoteCartStorageKey) {
      cachedRawStorage = undefined;
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    storeListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function writeCartItems(updater: (prev: QuoteCartItem[]) => QuoteCartItem[]): void {
  const prev = getCartSnapshot();
  const next = updater(prev);
  const serialized = JSON.stringify({
    version: 1,
    items: next,
  } satisfies StoredQuoteCartV1);

  cachedRawStorage = serialized;
  cachedParsedItems = next.length > 0 ? next : EMPTY_ITEMS;

  try {
    window.localStorage.setItem(siteConfig.quoteCartStorageKey, serialized);
  } catch {
    // Keep in-memory snapshot updated even when storage is restricted.
  }

  for (const listener of storeListeners) {
    listener();
  }
}

const subscribeHydration = () => () => {};
const getClientHydrated = () => true;
const getServerHydrated = () => false;

export function QuoteCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const items = useSyncExternalStore(
    subscribeToCartStore,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    getClientHydrated,
    getServerHydrated
  );
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((input: AddQuoteItemInput) => {
    const product = productById.get(input.productId);
    if (!product) return;

    const variant =
      product.variants.find((v) => v.size === input.size) ?? product.variants[0];
    if (!variant) return;

    const allowCustomPrint = Boolean(input.customPrint && product.customPrintable);
    const unit: QuoteUnit = input.unit === "packs" ? "packs" : "kg";
    const defaultQty =
      allowCustomPrint && product.customPrintMoqKg
        ? product.customPrintMoqKg
        : product.moqKg;
    const incomingQty = sanitizeQuantity(input.quantity ?? defaultQty);

    writeCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.size === variant.size &&
          item.customPrint === allowCustomPrint &&
          item.unit === unit
      );

      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: sanitizeQuantity(item.quantity + incomingQty) }
            : item
        );
      }

      return [
        ...prev,
        {
          lineId: createLineId(),
          productId: product.id,
          skuCode: product.skuCode,
          productName: product.name,
          size: variant.size,
          loadLabel: variant.loadLabel,
          micron: variant.micron,
          customPrint: allowCustomPrint,
          quantity: incomingQty,
          unit,
        },
      ];
    });

    if (input.openOnAdd) {
      setIsOpen(true);
    }
  }, []);

  const updateQuantity = useCallback(
    (lineId: string, quantity: number, unit?: QuoteUnit) => {
      const nextQty = sanitizeQuantity(quantity);
      writeCartItems((prev) =>
        prev.map((item) =>
          item.lineId === lineId
            ? {
                ...item,
                quantity: nextQty,
                unit: unit ?? item.unit,
              }
            : item
        )
      );
    },
    []
  );

  const updateVariant = useCallback((lineId: string, size: string) => {
    writeCartItems((prev) =>
      prev.map((item) => {
        if (item.lineId !== lineId) return item;
        const product = productById.get(item.productId);
        const variant = product?.variants.find((v) => v.size === size);
        if (!variant) return item;
        return {
          ...item,
          size: variant.size,
          loadLabel: variant.loadLabel,
          micron: variant.micron,
        };
      })
    );
  }, []);

  const toggleCustomPrint = useCallback(
    (lineId: string, customPrint?: boolean) => {
      writeCartItems((prev) =>
        prev.map((item) => {
          if (item.lineId !== lineId) return item;
          const product = productById.get(item.productId);
          if (!product || !product.customPrintable) return item;
          const nextCustomPrint =
            typeof customPrint === "boolean" ? customPrint : !item.customPrint;
          return {
            ...item,
            customPrint: nextCustomPrint,
          };
        })
      );
    },
    []
  );

  const removeItem = useCallback((lineId: string) => {
    writeCartItems((prev) => prev.filter((item) => item.lineId !== lineId));
  }, []);

  const clearCart = useCallback(() => {
    writeCartItems(() => EMPTY_ITEMS);
  }, []);

  const openDrawer = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  const actions = useMemo<QuoteCartActionsValue>(
    () => ({
      addItem,
      updateQuantity,
      updateVariant,
      toggleCustomPrint,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
    }),
    [
      addItem,
      updateQuantity,
      updateVariant,
      toggleCustomPrint,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
    ]
  );

  const value = useMemo<QuoteCartContextValue>(
    () => ({
      items,
      itemCount: items.length,
      isOpen,
      isHydrated,
      ...actions,
    }),
    [items, isOpen, isHydrated, actions]
  );

  return (
    <QuoteCartActionsContext.Provider value={actions}>
      <QuoteCartContext.Provider value={value}>
        {children}
      </QuoteCartContext.Provider>
    </QuoteCartActionsContext.Provider>
  );
}

export function useQuoteCart(): QuoteCartContextValue {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) {
    throw new Error("useQuoteCart must be used inside QuoteCartProvider.");
  }
  return ctx;
}

export function useQuoteCartActions(): QuoteCartActionsValue {
  const ctx = useContext(QuoteCartActionsContext);
  if (!ctx) {
    throw new Error(
      "useQuoteCartActions must be used inside QuoteCartProvider."
    );
  }
  return ctx;
}
