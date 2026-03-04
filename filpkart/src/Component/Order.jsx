import React, { useContext, useState } from "react";
import shofa from "../assets/Sliderimg/shofa.jpg";
import { SlLocationPin } from "react-icons/sl";
import { CiDeliveryTruck } from "react-icons/ci";
import { TbPaperBag } from "react-icons/tb";
import ExtraNavbar from "./ExtraNavbar";
import { Link, useParams } from "react-router-dom";
import { Context } from "./Component2.jsx/ContextApi";
import productsData from "./Productsfak";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/action";
// import { Link } from "react-router-dom";
function Order() {
  const [open, setOpen] = useState(false);
  let { id } = useParams();

  const context = useContext(Context);

  if (!context) {
    return <h1>Context not available</h1>;
  }

  const { products } = context;

  if (!products || products.length === 0) {
    return <h1>Loading...</h1>;
  }

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1>Product not found</h1>;
  }

  const dispatch = useDispatch();
  const handleCart = (item) => {
    dispatch(addToCart(item));
  };

  return (
    <>
      <ExtraNavbar />
      <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
        {/* Main Container */}
        <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Side - Image Section */}
          <div className="flex justify-center items-center">
            <div className="w-full h-[400px], bg-gray-50 rounded-lg flex items-center justify-center">
              <img
                // src="https://via.placeholder.com/300"
                src={product.images}
                alt="Product"
                className="h-full object-contain"
              />
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">
                Medium 30L Laptop Backpack
              </h1>

              <p className="text-gray-500 mt-2">
                Royal Blue & Grey | Casual College Bag
              </p>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-2xl font-bold text-green-600">
                  {product.price}
                </span>
                <span className="line-through text-gray-400">₹1,999</span>
                <span className="text-green-600 font-medium">88% off</span>
              </div>
            </div>
            <div className="w-110 mx-auto mt-3 mb-20 ml-2">
              {/* Buy Button */}
              <div
                onClick={() => setOpen(!open)}
                className="h-12  bg-blue-600 rounded-2xl flex items-center justify-center text-white cursor-pointer"
              >
                {open ? "Close" : "Buy Now"}
              </div>
              <div
                className={`bg-amber-50 shadow-2xl rounded-2xl mt-2 overflow-hidden transition-all duration-500 ${
                  open ? "h-50 p-4" : "h-0"
                }`}
              >
                <p className="text-gray-700">Product Details Here...</p>
              </div>
            </div>
            <div className="w-120 mx-auto mt-2 mr-9 font-bold text-2xl">
              Delivery details
            </div>
            <div className="w-120 h-12 mx-auto mt-2  mr-9 font-bold bg-blue-50 rounded-2xl flex text-center gap-2 ">
              <SlLocationPin className="text-center mt-2 ml-3" />
              <p className="flex items-center justify-center text-center mb-4">
                {" "}
                Location not set Select delivery location
              </p>
            </div>
            <div className="w-120 h-12 mx-auto mt-2 mr-9 font-bold bg-blue-50 rounded-2xl flex text-center gap-2 ">
              <CiDeliveryTruck className="text-center mt-2 ml-3" />
              <p className="flex items-center justify-center text-center mb-4">
                Delivery by 3 Mar,Tue
              </p>
              <br />
              <p>Order in 00h 00m 00se</p>
            </div>
            <div className="w-120 h-12 mx-auto mt-2  mr-9 font-bold bg-blue-50 rounded-2xl flex text-center gap-2 ">
              <TbPaperBag className="text-center mt-2 ml-3" />
              <p className="flex items-center justify-center text-center mb-4">
                {" "}
                Location not set Select delivery location
              </p>
            </div>
            {/* Buttons */}
            <div className="mt-8 flex gap-4">
              {/* to={`/AddToCart/${product.id}`} */}
              <Link to="/AddToCart" className="flex-1">
                <button
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-3 rounded-lg"
                  onClick={() => {
                    handleCart(product);
                  }}
                >
                  Add to Cart
                </button>
              </Link>
              <Link to={`/conformOrder/${product.id}`} className="flex-1">
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-lg">
                  Buy Now
                </button>
              </Link>
            </div>
          </div>
        </div>
        \
      </div>
    </>
  );
}

export default Order;
