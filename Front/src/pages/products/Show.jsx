import { useParams } from "react-router";
import LoadingComponent from "../../components/LoadingComponent";
import useModalStore from "../../store/modalStore";
import useProduct from "../../hooks/useProduct";

function SingleProduct() {
  const openModal = useModalStore((state) => state.openModal);
  const { slug } = useParams();
  const { data: product, isLoading, error } = useProduct(slug);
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
      {product && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <img className="rounded-2xl" src={product.primary_image} alt="" />
          </div>
          <div>
            <h1 className="text-3xl">{product.name}</h1>
            <hr className="my-3" />
            <p>{product.description}</p>
            <div className="flex mt-10 justify-between items-center">
              {product.is_sale ? (
                <>
                  <div>
                    <del className="text-gray-500">
                      {new Intl.NumberFormat().format(product.price)}
                    </del>
                    <p className="text-md font-bold text-gray-700">
                      {new Intl.NumberFormat().format(product.sale_price)}
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-md font-bold text-gray-700">
                  {new Intl.NumberFormat().format(product.price)}
                </p>
              )}
              <button
                onClick={() =>
                  openModal("edit", {
                    product,
                  })
                }
                className="bg-green-700 text-white px-4 py-2 items-center rounded-lg flex gap-2 justify-center"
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
