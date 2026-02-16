import { useEffect } from "react";
import { fetchProducts } from "../apis/product";
import { fetchProductDetails } from "../apis/productDetails";
import { createOrder } from "../apis/orders";
import { countryList } from "../apis/country";
import { stateList } from "../apis/states";

const Api_test = () => {
  useEffect(() => {
    fetchProducts()
    .then(res => console.log("Products:", res))
    .catch(err => console.error(err));
    fetchProductDetails("skin-beauty-serum")
      .then(res => console.log("Product details:", res))
      .catch(err => console.error(err));
    createOrder({ productId: 1, quantity: 2 })
      .then(res => console.log("Order placed:", res))
      .catch(err => console.error(err));
    countryList()
      .then(res => console.log("Countries:", res))
      .catch(err => console.error(err));
    stateList("US")
      .then(res => console.log("States:", res))
      .catch(err => console.error(err));
  }, []);

  return <div>Testing  API <br />Check console for response</div>;
};

export default Api_test;