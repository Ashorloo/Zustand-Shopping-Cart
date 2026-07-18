const productReducer = (state, action) => {
  switch (action.type) {
    // ------------------- Fetch products -------------------------
    case "fetch_start":
      return { ...state, fetch: { loading: true, error: null } };
    case "fetch_success":
      // console.log("Payload", action.payload.data.products);
      return {
        ...state,
        products: action.payload.data.products,
        fetch: { loading: false, error: null },
      };
    case "fetch_error":
      return { ...state, fetch: { loading: false, error: action.payload } };
    // ------------------- Fetch single product -------------------------
    case "fetch_single_product_start":
      return { ...state, singleProduct: { loading: true, error: null } };
    case "fetch_single_product_success":
      // console.log("Payload", action.payload.data.products);
      return {
        ...state,
        singleProduct: { loading: false, error: null, product: action.payload, },
      };
    case "fetch_single_product_error":
      return {
        ...state,
        singleProduct: { loading: false, error: action.payload },
      };
    default:
      return state;
  }
};
export default productReducer;
