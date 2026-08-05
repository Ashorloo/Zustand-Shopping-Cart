import { Link } from "react-router";
import useCart from "../hooks/useCart";
import CartItem from "../components/CartItem";

function Cart() {
  const { cart, decrement, increment, clearCart, remove } = useCart();
  
  if (cart.length == 0) {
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
          {cart &&
            cart.map((item) => (
             <CartItem key={item.id} item={item} increment={increment} decrement={decrement} remove={remove} />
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
                <span>{cart.length}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>جمع کل</span>
                <span>
                  {cart.reduce((total, item) => {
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
