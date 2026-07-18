import { useReducer } from "react";
import ProductContext from "./ProductContext";
import productReducer from "./productReducer";
import { fetchProducts, fetchProduct } from "../api/Product";

function ProductProvider({ children }) {
  const initialState = {
    products: [],
    fetch: { loading: false, error: null },
    singleProduct: { loading: false, error: null, product: null },
  };
  const [state, dispatch] = useReducer(productReducer, initialState);
  const getProducts = async () => {
    dispatch({ type: "fetch_start" });
    try {
      const data = await fetchProducts();

      dispatch({ type: "fetch_success", payload: data });
    } catch (error) {
      dispatch({ type: "fetch_error", payload: error.message });
    }
  };
  const getProduct = async (slug) => {
    dispatch({ type: "fetch_single_product_start" });
    try {
      const data = await fetchProduct(slug);

      dispatch({ type: "fetch_single_product_success", payload: data });
    } catch (error) {
      dispatch({ type: "fetch_single_product_error", payload: error.message });
    }
  };
  return (
    <>
      <ProductContext.Provider
        value={{ state, dispatch, getProducts, getProduct }}
      >
        {children}
      </ProductContext.Provider>
    </>
  );
}
export default ProductProvider;
