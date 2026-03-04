import React, { useState } from "react";
import ExtraNavbar from "./ExtraNavbar";
import c1 from "../assets/Demo/c1.jpg";
import { useDispatch, useSelector } from "react-redux";
import { REMOVE_TO_CART, removeFromCart } from "../Redux/action";

function Add() {
  const dispatch = useDispatch();
  const cartItem = useSelector((state) => state.cart.cartItem);
  // const dispetch = useDispatch();
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };
  const totalPrice = cartItem.reduce(
    (acc, item) => acc + Number(item.price),
    0,
  );
  let discount = 0;
  if (totalPrice > 20) {
    discount = totalPrice * 0.1;
  } else if (totalPrice <= 10 && totalPrice > 0) {
    discount = totalPrice * 0.05;
  }
  let finaldiscount = totalPrice - discount;
  const [light, setLight] = useState("filipkart");

  return (
    <>
      {/* Top Navbar */}
      <div className="fixed top-0 left-0 w-full bg-white z-50 shadow-md">
        <ExtraNavbar />
      </div>

      <div className="bg-gray-100 pt-24 min-h-screen">
        <div className="max-w-7xl  flex gap-6 p-6">
          {/* LEFT SIDE */}
          <div className="flex-1 space-y-6">
            {/* Toggle */}
            <div className="bg-white p-4 shadow border flex justify-around">
              <h1
                onClick={() => setLight("filipkart")}
                className={`cursor-pointer font-semibold ${
                  light === "filipkart" ? "text-blue-600" : ""
                }`}
              >
                Filipkart
              </h1>

              <h1
                onClick={() => setLight("grocery")}
                className={`cursor-pointer font-semibold ${
                  light === "grocery" ? "text-blue-600" : ""
                }`}
              >
                Grocery
              </h1>
            </div>

            {/* Cart Section */}
            <div className="relative bg-white shadow border p-4 space-y-6">
              {/* Item */}
              {/* [1, 2, 3, 4, 5] */}
              {cartItem.map((item) => (
                <div key={item} className="flex gap-4 border-b pb-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-24 h-24 object-cover"
                  />

                  <div className="flex flex-col   ">
                    <span className="font-medium">
                      {/* STICKERAURA Islamic Wall Sticker */}
                      {item.title}
                    </span>
                    <span className="text-xl font-bold text-green-600">
                      {item.price}
                    </span>
                    <span className="line-through text-gray-400">₹1,999</span>
                    <span className="text-green-600 text-sm">
                      ⭐⭐⭐ {item.rating}
                    </span>
                    <h1
                      className=" font-medium mt-2 hover:cursor-pointer hover:text-amber-800"
                      onClick={() => {
                        handleRemove(item.id);
                      }}
                    >
                      REMOVE
                    </h1>
                  </div>
                  {/* <div className="w-15 h-6 flex justify-around items-center  bg-gray-200 ml-110 hover:cursor-pointer hover:bg-amber-300 shadow border ">
                    <span className="text-2xl font-bold hover:font-extrabold hover:text-blue-500">
                      +
                    </span>
                    <span className="text-2xl font-bold hover:font-extrabold hover:text-blue-500">
                      -
                    </span>
        
                  </div> */}
                </div>
              ))}

              {/* 🔥 Sticky Order Bar (Important) */}
              <div className="sticky bottom-0 bg-white border-t shadow-lg p-4 flex justify-between items-center">
                <div>
                  <span className="text-gray-500 text-sm">Total</span>
                  <h2 className="text-xl font-bold">₹{finaldiscount}</h2>
                </div>

                <button className="bg-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition">
                  Place Order
                </button>
              </div>
            </div>

            {/* Policies (Cart ke baad dikhega) */}
            <div className="text-center text-sm text-gray-600 py-6">
              Policies:
              <span className="mx-2">Return Policy</span> |
              <span className="mx-2">Terms of Use</span> |
              <span className="mx-2">Security</span> |
              <span className="mx-2">Privacy</span>
            </div>
          </div>

          {/* RIGHT SIDE SUMMARY */}
          <div className="w-80 bg-white shadow border p-6 h-fit">
            <h2 className="font-semibold mb-4">Price Details</h2>

            <div className="flex justify-between mb-2">
              <span>MRP</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between mb-2">
              <span>Discount</span>
              <span className="text-green-600">-₹5/10</span>
            </div>

            <div className="flex justify-between font-bold border-t pt-3 mt-3">
              <span>Total</span>
              <span>₹{finaldiscount}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Add;
