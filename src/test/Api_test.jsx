import { useEffect, useState } from "react";
import { fetchProducts } from "../apis/product";
import { fetchProductDetails } from "../apis/productDetails";
import { createOrder } from "../apis/orders";
import { countryList } from "../apis/country";
import { stateList } from "../apis/states";

const Api_test = () => {
  useEffect(() => {
    fetchProducts({ page_size: 50 })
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

// const Api_test =() =>{
//   const [products,setProducts] = useState([]);

//   useEffect(() => {
//     fetchProducts()
//       .then(res=>{
//         setProducts(res.products)
//         console.log("products",res);
//       })
//   },[]);

//    return <div>
//      <div className="p-4">
//     <h2 className="text-2xl font-bold mb-4">Product List</h2>

//     {/* Show total count */}
//     <p>Total products: {products.length}</p>

//     {/* Show first product name */}
//     {products.length > 0 && (
//       <p>First product: {/* TODO: Add products[0].name here */}</p>
//     )}

//     {/* Bonus: Show all products as a list */}
//     <ul className="mt-4">
//       {products.map(product => (
//         <li key={product.slug} className="mb-2">
//             {product.name} - ${product.offer_price}
//          </li>
//       ))}
//     </ul>
//   </div>
//   </div>;
// }


export default Api_test;