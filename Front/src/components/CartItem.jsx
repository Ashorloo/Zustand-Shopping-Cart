import { memo } from "react";

function CartItem({item, increment, decrement, remove}) {
    
  return (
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
        <h3 className="text-lg font-medium text-gray-800">{item.name}</h3>
        <p className="text-gray-500 text-sm mt-1">{item.description}</p>
      </div>

      <div className="flex-1 text-center">
        {item.is_sale ? (
          <>
            <del className="text-gray-500">
              {new Intl.NumberFormat().format(item.price)}
            </del>
            <p>{new Intl.NumberFormat().format(item.sale_price)}</p>
          </>
        ) : (
          <p>{item.price}</p>
        )}
      </div>
      <div className="flex-1 text-center">
        <p>
          {item.is_sale
            ? item.sale_price * item.quantity
            : item.price * item.quantity}
        </p>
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
  );
}
export default memo(CartItem);