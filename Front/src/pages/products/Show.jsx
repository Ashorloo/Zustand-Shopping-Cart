import { useParams } from "react-router";
import { useContext, useEffect } from "react";
import ProductContext from "../../context/ProductContext";
import LoadingComponent from "../../components/LoadingComponent";
import useModalStore from "../../store/modalStore";

function SingleProduct() {
  const openModal = useModalStore((state) => state.openModal);
  const { state, getProduct } = useContext(ProductContext);
  const { productSlug } = useParams();
  useEffect(() => {
    (async () => {
      await getProduct(productSlug);
    })();
  }, []);
  // console.log(state.singleProduct.product?.data);

  return (
    <div className="container mx-auto mt-15 px-4 sm:px-6 lg:px-8" dir="rtl">
      {state.singleProduct.loading && (
        <div className="flex justify-center">
          <LoadingComponent />
        </div>
      )}
      {state.singleProduct.error && (
        <p className="text-center text-white bg-red-500 p-2">
          {state.singleProduct.error}
        </p>
      )}
      {state.singleProduct.product?.data && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <img
              className="rounded-2xl"
              src={state.singleProduct.product?.data.primary_image}
              alt=""
            />
          </div>
          <div>
            <h1 className="text-3xl">
              {state.singleProduct.product?.data.name}
            </h1>
            <hr className="my-3" />
            <p>{state.singleProduct.product?.data.description}</p>
            <div className="flex mt-10 justify-between items-center">
              {state.singleProduct.product?.data.is_sale ? (
                <>
                  <div>
                    <del className="text-gray-500">
                      {new Intl.NumberFormat().format(
                        state.singleProduct.product?.data.price,
                      )}
                    </del>
                    <p className="text-md font-bold text-gray-700">
                      {new Intl.NumberFormat().format(
                        state.singleProduct.product?.data.sale_price,
                      )}
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-md font-bold text-gray-700">
                  {new Intl.NumberFormat().format(
                    state.singleProduct.product?.data.price,
                  )}
                </p>
              )}
              <button
                onClick={() =>
                  openModal("edit", {
                    product: state.singleProduct.product?.data
                  })
                }
                className="bg-green-700 text-white px-4 py-2 items-center rounded-lg flex gap-2 justify-center items-center"
              >
                Add to cart
                <i className="bi bi-bag"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default SingleProduct;
