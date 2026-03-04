import React, { useContext, useEffect, useState } from "react";
import productsData from "./Productsfak";
import { Link } from "react-router-dom";
import { Context } from "./Component2.jsx/ContextApi";

function Products() {
  // const [products, setProducts] = useState([]);

  const { products, setProducts } = useContext(Context);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
    setProducts(productsData);
  }, []);
  console.log(products);

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="grid grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            {/* Product Image */}
            <Link to={`/Order/${item.id}`}>
              <div className="h-40 flex items-center justify-center">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full object-contain"
                />
              </div>
            </Link>
            {/* Product Title */}
            <h2 className="mt-3 font-medium text-sm text-gray-800 line-clamp-2">
              {item.title}
            </h2>

            {/* Price Section */}
            <div className="mt-2">
              <span className="text-lg font-bold text-green-600">
                ₹ {item.price}
              </span>
              <span className="text-sm text-gray-500 ml-2 line-through">
                ₹ {Math.round(item.price + item.price * 0.2)}
              </span>
              <span className="text-sm text-green-500 ml-2">
                {item.discountPercentage}% off
              </span>
            </div>

            {/* Rating */}
            <div className="mt-2 text-yellow-500 text-sm">⭐ {item.rating}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
