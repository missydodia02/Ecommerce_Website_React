import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <h2 className="text-center mt-10 text-xl">Loading...</h2>;
  }

  return (
    <div className="product-card">
      {/* <Link to="/" className="text-blue-600 underline mb-4 inline-block">
        ← Back 
      </Link> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Image */}
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-64 h-64 object-contain"
          />
        </div>

        {/* Right: Details */}
        <div>
          <h2 className="text-2xl font-semibold mb-2">{product.title}</h2>
          <p className="text-gray-600 mb-4">{product.category}</p>
          <p className="text-lg font-medium mb-4 text-green-600">
            ₹ {product.price}
          </p>
          <p className="text-gray-600 mb-4">Rating: ⭐{product.rating.rate}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>

          {/* <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700">
            Add to Cart 🛒
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
