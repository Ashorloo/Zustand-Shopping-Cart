import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "react-toastify";

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],

      addToCart: (product) => {
        const cart = get().cart;
        const exist = cart.find((item) => item.id === product.id);
        if (exist) {
          set({
            cart: cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
        } else {
          set({
            cart: [...cart, { ...product, quantity: 1 }],
          });
          toast.success("Product added to cart");
        }
      },
      increment: (product) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        }));
      },
      decrement: (product) => {
        // ================= The first way ===============
        // set((state) => ({
        //   cart: state.cart
        //     .map((item) =>
        //       item.id === product.id
        //         ? { ...item, quantity: item.quantity - 1 }
        //         : item,
        //     )
        //     .filter((item) => item.quantity > 0),
        // }));
        // ================= The second way ===============
        const cart = get().cart;
        const isExist = cart.find((item) => item.id === product.id);
        if (isExist && isExist.quantity > 1) {
          set({
            cart: cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            ),
          });
        } else {
          set({
            cart: cart.filter((item) => item.id !== product.id),
          });
          toast.error("Product removed");
        }
      },
      remove: (product)=> {
        set((state) => ({
          cart: state.cart.filter((item)=> item.id !== product.id)
        }))
        toast.error("Product removed")
      },
      clearCart: () => {
        set({
          cart: [],
        });
      },
    }),
    { name: "cart-storage" },
  ),
);

export default useCartStore;
