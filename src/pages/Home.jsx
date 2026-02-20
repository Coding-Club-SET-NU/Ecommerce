import { useEffect,useState } from 'react';
import { fetchProducts } from '../apis/product';
import { Link } from 'react-router-dom';



const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    const loadProducts = async () =>{
      try{
        setLoading(true);
        const response = await fetchProducts({ page: currentPage, page_size: 10 });
        setProducts(response.products || []);
        setTotalProducts(response.total_products_count);
        setError(null);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [currentPage]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
          <p className="mt-4 text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <div className="text-center">
          <p className="text-xl text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  const totalPages = Math.ceil(totalProducts / 10);


  return (
    <>

      <div className="grid grid-cols-5 gap-6 p-8 ">
        {products.map(product => (
          <Link to={`/product/${product.slug}`} key={product.slug}>
            <div  className="border rounded-lg p-4 flex flex-col h-full">
              <img src={product.image_url} alt={product.name} className=" w-full h-48 object-contain rounded-md mb-3"/>
              <p>{product.name}</p>
              <div className="flex gap-4 items-center">
                <p className="text-2xl font-bold text-green-600">
                  ₹{product.offer_price}
                </p>
                <p className="line-through text-gray-400">
                  ₹{product.mrp}
                </p>
              </div>
              {/* <p>Available Quantity :{product.available_quantity}</p> */}

              <div className='mt-auto'>
                <button className="items-end w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                  Add to Cart
                </button>
              </div>
            </div>
          </Link>
        ))}

        </div>
      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={currentPage === page
              ? 'bg-blue-500 text-white px-4 py-2 rounded'
              : 'bg-gray-200 px-4 py-2 rounded'
            }
          >
            {page}
          </button>
        ))}
      </div>

    </>
  )
}

export default Home
