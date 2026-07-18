import { useContext, useEffect } from "react";
import ProductContext from "../../context/ProductContext";
import ProductCard from "../../components/ProductCard";
import LoadingComponent from "../../components/LoadingComponent";

function Products() {
  const { state, getProducts } = useContext(ProductContext);
  useEffect(() => {
    (async () => {
      await getProducts();
    })()
  }, []);

  return (
    <div className="container mx-auto mt-15 px-4 sm:px-6 lg:px-8" dir="rtl">
      {state.fetch.loading && <div className="flex justify-center"><LoadingComponent /></div>}
      {state.fetch.error && <p className="text-center text-white bg-red-500 p-2">{state.fetch.error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        <ProductCard products={state.products} />
      </div>
    </div>
  );
}
export default Products;
