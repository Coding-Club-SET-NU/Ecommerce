import React from 'react'
import { useEffect,useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductDetails } from '../apis/productDetails';

// To display detailed information about a single product. This page will also have the option to add the item to the cart and buy it.

const Product = () => {
  const { slug } = useParams()

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    const loadProductsDetails = async () =>{
      try{
        setLoading(true);
        const response = await fetchProductDetails(slug);
        console.log("Product response:", response); // ADD THIS
        setProduct(response|| null);
        setError(null);
      } catch (err) {
        setError('Failed to load product details. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadProductsDetails();

  },[slug])

  if(loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
          <p className="mt-4 text-gray-600">Loading product details...</p>
      </div>
    );
  }

  if(error) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <div className="text-center">
          <p className="text-xl text-red-600">{error}</p>
        </div>
      </div>
    );
  }

    if(!product) return null

  return (
    <div className="max-w-4xl mx-auto p-8 flex gap-8">

    {/* Left: Image */}
    <div className="w-1/2">
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-96 object-contain rounded-lg"
      />
    </div>

    {/* Right: Details */}
    <div className="w-1/2 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-gray-600">{product.description}</p>

      {/* Price */}
      <div className="flex gap-4 items-center">
        <p className="text-2xl font-bold text-green-600">
          ₹{product.offer_price}
        </p>
        <p className="line-through text-gray-400">
          ₹{product.mrp}
        </p>
      </div>

      <p>In Stock: {product.available_quantity}</p>

      <button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add to Cart
      </button>


    </div>

  </div>

  )
}

export default Product;