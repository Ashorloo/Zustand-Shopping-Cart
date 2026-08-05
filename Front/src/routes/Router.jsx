import { Route, Routes } from "react-router";
import Home from "../pages/Home";
import Products from "../pages/products/Index";
import ProductShow from "../pages/products/Show";
import Cart from "../pages/Cart";
function Router() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/products/:slug" element={<ProductShow />} />

        <Route path="/cart" element={<Cart />} />
      </Routes>
      ;
    </>
  );
}
export default Router;
