import React, { useContext, useState } from "react";
import flight from "../assets/flight.png";
import lucaton from "../assets/lucation.png";
import f from "../assets/f.png";
import search from "../assets/search.png";
import { CiSearch } from "react-icons/ci";
import { MdOutlineAccountCircle } from "react-icons/md";
import { MdExpandLess } from "react-icons/md";
import { PiShoppingCart } from "react-icons/pi";
import ContextApi, { Context } from "./Component2.jsx/ContextApi";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItem = useSelector((state) => state.cart.cartItem);
  const [showAccount, setShowAccount] = useState(false);
  // const [searchTerm, setSearchTerm] = useState("");
  const [showMore, setShowMore] = useState(false);
  const { products, searchTerm, setSearchTerm } = useContext(Context);
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      <div className="flex ml-5 mt-4  ">
        <div className="bg-amber-300 w-38 h-10 text-center justify-center rounded-2xl flex ">
          {/* <h1>f</h1> */}
          <img src={f} alt="" className="w-5 h-6 mt-2 bg-none" />
          <h1 className="font-medium text-blue-600 italic text-0.2xl tex mt-2 ">
            Flipkart
          </h1>
        </div>
        <div className="bg-amber-100 w-38 h-10 flex text-center justify-center rounded-2xl ml-9 italic">
          <img src={flight} alt="" className="w-5 h-5 mt-2.5" />
          <h1 className="mt-2">Travel</h1>
        </div>
        <div className="flex ml-120">
          <img src={lucaton} alt="" className="w-6 h-7" />
          <h1 className="font-medium">
            Location not set{" "}
            <a href="" className="text-blue-600 ">
              Select delivery location{" "}
            </a>
          </h1>
          <div className="flex text-center">
            <h1 className="text-black font-bold ml-10  text-center justify-center">
              0
            </h1>
          </div>
        </div>
      </div>
      <div className="flex">
        <div className=" relative border-2 w-12/20 ml-9 mt-7 h-12 rounded-2xl border-blue-600 flex  align-center mb-5">
          <CiSearch className="w-10 mt-4 ml-14 font-bold text-2xl" />
          <input
            type="text"
            placeholder="Search for Products, Brand and More"
            // className=" font-serif ml-5 mt-2 border-none focus:outline-none"
            className="flex-1 ml-3 h-full outline-none bg-transparent"
            value={searchTerm || ""}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {searchTerm !== "" && (
          <div className="absolute top-14 left-0 w-80 ml-40 mt-25 bg-white shadow-2xl rounded-xl z-50 max-h-72 overflow-y-auto transition-all duration-300">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    navigate(`/order/${item.id}`);
                    setSearchTerm("");
                  }}
                  className="flex items-center gap-4 p-3 hover:bg-gray-100 cursor-pointer border-b transition-all duration-200"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 object-contain"
                  />

                  {/* Title + Price */}
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{item.title}</span>
                    <span className="text-green-600 font-semibold text-sm">
                      ₹{item.price}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-3 text-gray-500 text-sm">No product found</div>
            )}
          </div>
        )}
        <div
          className="relative flex mt-9 ml-4 cursor-pointer"
          onMouseEnter={() => setShowAccount(true)}
          onMouseLeave={() => setShowAccount(false)}
        >
          <MdOutlineAccountCircle className="w-12 text-2xl" />
          Account
          <MdExpandLess
            className={`w-12 text-2xl transition-transform duration-300 ${
              showAccount ? "rotate-180" : ""
            }`}
          />
          {showAccount && (
            <div className="absolute top-12 right-0 w-72 bg-white rounded-lg shadow-2xl border z-50">
              <div className="px-6 py-3 border-b font-semibold">
                Your Account
              </div>

              <ul className="text-sm">
                <li className="px-6 py-3 hover:bg-gray-100">My Profile</li>
                <li className="px-6 py-3 hover:bg-gray-100">Orders</li>
                <li className="px-6 py-3 hover:bg-gray-100">Coupons</li>
                <li className="px-6 py-3 hover:bg-gray-100">Supercoin</li>
                <li className="px-6 py-3 hover:bg-gray-100">
                  Flipkart Plus Zone
                </li>
                <li className="px-6 py-3 hover:bg-gray-100">
                  Saved Cards & Wallet
                </li>
                <li className="px-6 py-3 hover:bg-gray-100">Saved Addresses</li>
                <li className="px-6 py-3 hover:bg-gray-100">Wishlist</li>
                <li className="px-6 py-3 hover:bg-gray-100">Gift Cards</li>
              </ul>
            </div>
          )}
        </div>
        <div
          className="relative flex mt-9 ml-4 cursor-pointer"
          onMouseEnter={() => setShowMore(true)}
          onMouseLeave={() => setShowMore(false)}
        >
          More
          <MdExpandLess
            className={`w-12 text-2xl transition-transform duration-300 ${
              showMore ? "rotate-180" : ""
            }`}
          />
          {showMore && (
            <div className="absolute top-12 right-0 w-60 bg-white rounded-lg shadow-2xl border z-50">
              <ul className="text-sm">
                <li className="px-6 py-3 hover:bg-gray-100 border-b">
                  Become a Seller
                </li>
                <li className="px-6 py-3 hover:bg-gray-100 border-b">
                  Notification Settings
                </li>
                <li className="px-6 py-3 hover:bg-gray-100 border-b">
                  24x7 Customer Care
                </li>
                <li className="px-6 py-3 hover:bg-gray-100">
                  Advertise on Flipkart
                </li>
              </ul>
            </div>
          )}
        </div>
        <div className="flex mt-9 ml-4 hover:cursor-pointer gap-2">
          <PiShoppingCart className="w-12 text-2xl" />
          Cart{" "}
          <span className=" text-black font-medium">
            {cartItem?.length || 0}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
