import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ProductInCart = {
  id: string;
  title: string;
  price: number;
  image: string;
  amount: number;
  inStock?: number;
};

export type State = {
  products: ProductInCart[];
  allQuantity: number;
  total: number;
};

export type Actions = {
  addToCart: (newProduct: ProductInCart) => void;
  removeFromCart: (id: string) => void;
  updateCartAmount: (id: string, quantity: number) => void;
  calculateTotals: () => void;
  clearCart: () => void;
};

export const useProductStore = create<State & Actions>()(
  persist(
    (set) => ({
      products: [],
      allQuantity: 0,
      total: 0,
      addToCart: (newProduct) => {
        set((state) => {
          // Guard: don't add if out of stock
          if (newProduct.inStock !== undefined && newProduct.inStock <= 0) {
            return state;
          }
          const cartItem = state.products.find(
            (item) => item.id === newProduct.id
          );
          if (!cartItem) {
            return { products: [...state.products, newProduct] };
          } else {
            const updated = state.products.map((product) => {
              if (product.id === cartItem.id) {
                // Cap at inStock if known
                const newAmount = product.amount + newProduct.amount;
                const capped =
                  newProduct.inStock !== undefined
                    ? Math.min(newAmount, newProduct.inStock)
                    : newAmount;
                return { ...product, amount: capped };
              }
              return product;
            });
            return { products: updated };
          }
        });
      },
      clearCart: () => {
        set(() => ({
          products: [],
          allQuantity: 0,
          total: 0,
        }));
      },
      removeFromCart: (id) => {
        set((state) => ({
          products: state.products.filter(
            (product: ProductInCart) => product.id !== id
          ),
        }));
      },

      calculateTotals: () => {
        set((state) => {
          let amount = 0;
          let total = 0;
          state.products.forEach((item) => {
            amount += item.amount;
            total += item.amount * item.price;
          });

          return {
            products: state.products,
            allQuantity: amount,
            total: total,
          };
        });
      },
      updateCartAmount: (id, amount) => {
        set((state) => {
          const updated = state.products.map((product) => {
            if (product.id === id) {
              // Cap at inStock if known
              const capped =
                product.inStock !== undefined
                  ? Math.min(amount, product.inStock)
                  : amount;
              return { ...product, amount: capped };
            }
            return product;
          });
          return { products: updated };
        });
      },
    }),
    {
      name: "products-storage",
      storage: createJSONStorage(() => localStorage), // Changed from sessionStorage to persist across tabs
    }
  )
);
