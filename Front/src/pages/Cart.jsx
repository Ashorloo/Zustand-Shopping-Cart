import { Link } from "react-router";
import useCartStore from "../store/cartStore";

function Cart() {
  const cartItems = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const remove = useCartStore((state) => state.remove);
  if (cartItems.length == 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          سبد خرید شما خالی است
        </h2>
        <Link
          to="/products"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-medium transition duration-200 shadow-sm"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }
  return (
    <div className="container mx-auto px-4 py-8 min-h-screen" dir="rtl">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        سبد خرید
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="bg-gray-50 rounded-xl p-4 flex gap-4 items-center text-gray-500 text-sm font-medium border border-gray-200">
            <div className="w-20 text-center">تصویر</div>
            <div className="flex-[3] text-center">محصول</div>
            <div className="flex-1 text-center">قیمت</div>
            <div className="flex-1 text-center">جمع</div>
            <div className="w-20 text-center">تعداد</div>
            <div className="w-12"></div>
          </div>
          {cartItems &&
            cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center"
              >
                <img
                  src={item.primary_image}
                  alt={item.name}
                  className="w-30 object-cover rounded-lg bg-gray-50"
                />

                <div className="flex-3">
                  <h3 className="text-lg font-medium text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {item.description}
                  </p>
                </div>

                <div className="flex-1 text-center">
                  {item.is_sale ? (
                    <>
                      <del className="text-gray-500">{new Intl.NumberFormat().format(item.price)}</del>
                      <p>{new Intl.NumberFormat().format(item.sale_price)}</p>
                    </>
                  ) : (
                    <p>{item.price}</p>
                  )}
                </div>
                <div className="flex-1 text-center">
                  <p>{ item.is_sale ? (item.sale_price * item.quantity) : ((item.price * item.quantity))}</p>
                </div>

                <div className="flex items-center gap-3 w-20 justify-center">
                  <button
                    onClick={() => decrement(item)}
                    className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition text-sm"
                  >
                    -
                  </button>
                  <span className="text-gray-800 font-medium w-6 text-center text-sm">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increment(item)}
                    className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition text-sm"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => remove(item)}
                  className="text-red-500 hover:text-red-700 transition p-2 w-12 flex justify-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            ))}
          <button
            onClick={() => clearCart()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-medium transition duration-200 shadow-sm"
          >
            خالی کردن سبد خرید
          </button>
        </div>

        <div className="md:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              خلاصه سفارش
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>تعداد کالاها</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>جمع کل</span>
                <span>
                  {cartItems.reduce((total, item) => {
                    return total + item.price * item.quantity;
                  }, 0)}
                </span>
              </div>
              <hr className="border-gray-200" />
              <div className="flex justify-between text-gray-800 font-bold text-lg">
                <span>مبلغ قابل پرداخت</span>
                <span></span>
              </div>
            </div>

            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-medium transition duration-200 shadow-sm">
              تکمیل خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Cart;
