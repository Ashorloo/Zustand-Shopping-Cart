import ProductCard from "../../components/ProductCard";
import LoadingComponent from "../../components/LoadingComponent";
import useProducts from "../../hooks/useProducts";
import useCart from "../../hooks/useCart";

function Products() {
  const { addToCart } = useCart();

  const { data: products = [], isLoading, error } = useProducts();
  if (isLoading) {
    return (
      <div className="container mx-auto mt-15 px-4 sm:px-6 lg:px-8" dir="rtl">
        <div className="flex justify-center">
          <LoadingComponent />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto mt-15 px-4 sm:px-6 lg:px-8" dir="rtl">
        <p className="bg-red-500 p-2 text-center text-white">{error.message}</p>
      </div>
    );
  }
  return (
    <div className="container mx-auto mt-15 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}
export default Products;
