import { useEffect, useMemo, useState } from "react";
import DealsCountdown from "./componet/DealsCountdown";
import DealsProducts from "./componet/DealsProducts";


function TodaysDeals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  const flashDeals = useMemo(() => {
    return [...products]
      .sort(
        (a, b) =>
          b.discountPercentage - a.discountPercentage
      )
      .slice(0, 20);
  }, [products]);

  

  return (
    <>

      <DealsCountdown />

      <DealsProducts
        products={flashDeals}
        loading={loading}
      />


    

    
    </>
  );
}

export default TodaysDeals;