import { toast } from "react-toastify";
import useCartStore from "../store/cartStore";
import { useCallback } from "react";

const useCart = () => {
  const cart = useCartStore((state) => state.cart);
  const setCart = useCartStore((state) => state.setCart);
  const getCart = () => useCartStore.getState().cart;
  
  const addToCart = useCallback(
    (product) => {
      const currentCart = getCart();
      const exist = currentCart.find((item) => item.id === product.id);
      if (exist) {
        setCart(
          currentCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        );
      } else {
        setCart([
          ...currentCart,
          {
            ...product,
            quantity: 1,
          },
        ]);

        toast.success("Product added");
      }
    },
    [setCart],
  );
  const increment = useCallback(
    (product) => {
      const currentCart = getCart();
      setCart(
        currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    },
    [setCart],
  );
  const decrement = useCallback(
    (product) => {
      const currentCart = getCart();
      const isExist = currentCart.find((item) => item.id === product.id);
      if (isExist && isExist.quantity > 1) {
        setCart(
          currentCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          ),
        );
      } else {
        setCart(currentCart.filter((item) => item.id !== product.id));
        toast.error("Product removed");
      }
    },
    [setCart],
  );
  const remove = useCallback(
    (product) => {
      const currentCart = getCart();
      setCart(currentCart.filter((item) => item.id !== product.id));
      toast.error("Product removed");
    },
    [setCart],
  );
  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);
  return {
    cart,
    addToCart,
    increment,
    decrement,
    remove,
    clearCart,
  };
};

export default useCart;
