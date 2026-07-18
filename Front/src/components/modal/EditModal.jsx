import useCartStore from "../../store/cartStore";
import useModalStore from "../../store/modalStore";

function EditModal({ product }) {
  const openModal = useModalStore((state) => state.openModal);
  const cartItems = useCartStore((state) => state.cart);
  const decrement = useCartStore((state) => state.decrement);
  const increment = useCartStore((state) => state.increment);
  const addToCart = useCartStore((state) => state.addToCart);
  const cartItem = cartItems.find((item) => item.id === product.id);

  return (
    <>
      <h2 className="text-2xl text-green-700 font-bold text-center">
        {product.name}
      </h2>
      {cartItem ? (
        <p className="text-center">چندتا از این محصول میخوای؟</p>
      ) : (
        <p className="text-center text-red-700 mb-5">
          اول باید محصول رو به سبد خرید اضافه کنی
        </p>
      )}
      {cartItem ? (
        <>
          <div className="flex items-center gap-3 w-20 justify-center mx-auto mt-5">
            <button
              onClick={() => decrement(cartItem)}
              className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition text-sm"
            >
              -
            </button>
            <span className="text-gray-800 font-medium w-6 text-center text-sm">
              {cartItem.quantity}
            </span>
            <button
              onClick={() => increment(cartItem)}
              className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition text-sm"
            >
              +
            </button>
          </div>
        </>
      ) : (
        <div className="text-center">
          <button
            onClick={() => addToCart(product)}
            className="cursor-pointer rounded-md border border-indigo-600 px-3 py-1 text-sm font-medium text-indigo-600 hover:bg-indigo-600 hover:text-white focus:ring-3 focus:outline-hidden"
          >
            Add to Cart
          </button>
        </div>
      )}

      <hr className="my-4 border-gray-300" />
      <div className="text-center">
        <button
          onClick={() => openModal("confirm")}
          className="
        bg-green-700
        text-white
        rounded
        px-4
        py-2
        "
        >
          Confirm
        </button>
      </div>
    </>
  );
}

export default EditModal;
