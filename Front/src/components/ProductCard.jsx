import { Link } from "react-router";
import useCartStore from "../store/cartStore";
function ProductCard({ products }) {
  const addToCart = useCartStore((state) => state.addToCart);
  return (
    <>
      {products &&
        products.map((product) => (
          <div
            key={product.id}
            className="border-2 border-gray-200 rounded-2xl overflow-hidden p-3"
          >
            <Link to={`/products/${product.slug}`}>
              <img
                src={product.images[1].image}
                alt=""
                className="aspect-square w-full rounded-lg object-cover"
              />
            </Link>
            <div className="mt-3">
              <h3 className="font-bold text-gray-900 group-hover:underline group-hover:underline-offset-4">
                <Link to={`/products/${product.slug}`}>{product.name}</Link>
              </h3>
              <p className="mt-3">{product.description}</p>

              <div className="flex justify-between items-center mt-5">
                <button
                  onClick={() => addToCart(product)}
                  className="cursor-pointer rounded-md border border-indigo-600 px-3 py-1 text-sm font-medium text-indigo-600 hover:bg-indigo-600 hover:text-white focus:ring-3 focus:outline-hidden"
                >
                  Add to Cart
                </button>
                {product.is_sale ? (
                  <>
                    <del className="text-gray-500">
                      {new Intl.NumberFormat().format(product.price)}
                    </del>
                    <p className="text-md font-bold text-gray-700">
                      {new Intl.NumberFormat().format(product.sale_price)}
                    </p>
                  </>
                ) : (
                  <p className="text-md font-bold text-gray-700">
                    {new Intl.NumberFormat().format(product.price)}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
    </>
  );
}
export default ProductCard;
