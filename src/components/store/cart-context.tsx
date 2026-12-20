import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { getProduct, type Product } from "@/data/products";
import { calculateCartCount, calculateCartTotal } from "@/lib/cart";

export type CartItem = {
  productId: string;
  size: string;
  quantity: number;
};

export type DetailedCartItem = CartItem & { product: Product };

type CartContextValue = {
  items: DetailedCartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeItem: (productId: string, size: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = "jp-imports-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      if (value) {
        const parsed = JSON.parse(value) as CartItem[];
        if (Array.isArray(parsed)) {
          setStoredItems(
            parsed.filter(
              (item) =>
                getProduct(item.productId) &&
                typeof item.size === "string" &&
                Number.isFinite(item.quantity) &&
                item.quantity > 0,
            ),
          );
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedItems));
  }, [loaded, storedItems]);

  const items = useMemo(
    () =>
      storedItems.flatMap((item) => {
        const product = getProduct(item.productId);
        return product ? [{ ...item, product }] : [];
      }),
    [storedItems],
  );

  const addItem = (productId: string, size: string) => {
    setStoredItems((current) => {
      const existing = current.find((item) => item.productId === productId && item.size === size);
      if (existing) {
        return current.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { productId, size, quantity: 1 }];
    });
    setIsOpen(true);
    toast.success("Produto adicionado ao carrinho");
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      setStoredItems((current) =>
        current.filter((item) => !(item.productId === productId && item.size === size)),
      );
      return;
    }
    setStoredItems((current) =>
      current.map((item) =>
        item.productId === productId && item.size === size ? { ...item, quantity } : item,
      ),
    );
  };

  const removeItem = (productId: string, size: string) => {
    setStoredItems((current) =>
      current.filter((item) => !(item.productId === productId && item.size === size)),
    );
  };

  const value: CartContextValue = {
    items,
    count: calculateCartCount(items),
    total: calculateCartTotal(items),
    isOpen,
    setIsOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart: () => setStoredItems([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro de CartProvider");
  return context;
}
