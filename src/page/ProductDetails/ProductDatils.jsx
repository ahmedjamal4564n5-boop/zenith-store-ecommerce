import { useEffect, useReducer } from "react";
import { useParams } from "react-router";
import Footer from "../../componet/footer/Footer";
import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductFeatures from "./components/ProductFeatures";
import RelatedProducts from "./components/RelatedProducts";

const initialState = {
  product: null,
  relatedProducts: [],
  loading: true,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_PRODUCT":
      return {
        ...state,
        product: action.payload,
      };

    case "SET_RELATED":
      return {
        ...state,
        relatedProducts: action.payload,
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    default:
      return state;
  }
}

function ProductDatils() {
  const { id } = useParams();

  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const fetchProduct = async () => {
      dispatch({
        type: "SET_LOADING",
        payload: true,
      });

      try {
        const res = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        const product = await res.json();

        dispatch({
          type: "SET_PRODUCT",
          payload: product,
        });

        const relatedRes = await fetch(
          `https://dummyjson.com/products/category/${product.category}`
        );

        const related = await relatedRes.json();

        dispatch({
          type: "SET_RELATED",
          payload: related.products,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({
          type: "SET_LOADING",
          payload: false,
        });
      }
    };

    fetchProduct();
  }, [id]);

  if (state.loading)
    return ;

  return (
    <>
    

      <section className="bg-[#F6F8FC] py-14">

        <div className="mx-auto max-w-[1450px] px-4 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-12 items-start">

            <ProductGallery
              product={state.product}
            />

            <ProductInfo
              product={state.product}
            />

          </div>

          <ProductFeatures />

          <RelatedProducts
            title="You May Also Like"
            products={state.relatedProducts}
          />

        </div>

      </section>

      <Footer />
    </>
  );
}

export default ProductDatils;