import React, { useState } from "react";
import ExtraNavbar from "./ExtraNavbar";
import Futter from "./Futter";
import cl from "../assets/Demo/c1.jpg";

function AddToCart() {
  const [light, setLight] = useState("filipkart");
  return (
    <>
      <div className="fixed top-0 left-0 w-full bg-white z-50 shadow-md">
        <ExtraNavbar className="fixed" />
      </div>
      <div className="bg-gray-100 mt-18 min-h-screen">
        <div className="flex flex-row p-10 gap-6 bg-gray-100 mt-18">
          <dir className="w-200  min-h-20  p-2 flex flex-col gap-5">
            <div className="w-full h-20 bg-white  shadow-sm border border-gray-200 flex justify-around items-center">
              <div>
                <h1
                  onClick={() => setLight("filipkart")}
                  className={`cursor-pointer text-lg font-semibold ${
                    light === "filipkart" ? "text-blue-600" : "text-black"
                  }`}
                >
                  Filipkart{" "}
                </h1>
              </div>
              <div
                onClick={() => setLight("grocery")}
                className={`cursor-pointer text-lg font-semibold ${
                  light === "grocery" ? "text-blue-600" : "text-black"
                }`}
              >
                Grocery
              </div>
            </div>
            <div className="w-full min-h-10 bg-white  shadow-sm border border-gray-200  flex gap-4 justify-between">
              <div className="flex flex-col gap-4 ml-2">
                <span>Deliver to:</span>
                <span>MD CHAND BABU</span>
                <span>Paroo Bazat tola Paroo Muzaffarpur 843112</span>
                <span>7903836412</span>
              </div>
              <div className="flex items-start mr-7 flex-row mt-2">
                <button className=" border-2, text-blue-400 drop-shadow-white-00 hover:scale-105 border-[1px],">
                  change
                </button>
              </div>
            </div>
            <div className="w-full min-h-50 bg-white  shadow-sm border border-gray-200 mb-3 gap-2 ">
              <h1 className="text-green-600 mt-2 mb-2 ml-2">Hote Deal</h1>
              <div className="flex  gap-1">
                <div>
                  <img src={cl} alt="" className="w-20 object-cover ml-2" />
                  <button
                    className="ml-2 shadow-blue-50 border-[1px], mt-1 w-18
             "
                  >
                    Qty: 1{" "}
                  </button>
                </div>
                <div></div>
                <div className="flex flex-col ml-1">
                  <span>
                    STICKERAURA 60.96 cm ALLAH MOHAMMAD islamik Wall sticker for
                    home...
                  </span>
                  <span className="text-2xl font-bold text-green-600">296</span>
                  <span className="line-through text-gray-400">₹1,999</span>
                  <span className="text-green-600 font-medium">88% off</span>
                </div>
              </div>

              <div className="flex  gap-1">
                <div>
                  <img src={cl} alt="" className="w-20 object-cover ml-2" />
                  <button
                    className="ml-2 shadow-blue-50 border-[1px], mt-1 w-18
             "
                  >
                    Qty: 1{" "}
                  </button>
                </div>
                <div></div>
                <div className="flex flex-col ml-1">
                  <span>
                    STICKERAURA 60.96 cm ALLAH MOHAMMAD islamik Wall sticker for
                    home...
                  </span>
                  <span className="text-2xl font-bold text-green-600">296</span>
                  <span className="line-through text-gray-400">₹1,999</span>
                  <span className="text-green-600 font-medium">88% off</span>
                </div>
              </div>
              <div className="flex  gap-1">
                <div>
                  <img src={cl} alt="" className="w-20 object-cover ml-2" />
                  <button
                    className="ml-2 shadow-blue-50 border-[1px], mt-1 w-18
             "
                  >
                    Qty: 1{" "}
                  </button>
                </div>
                <div></div>
                <div className="flex flex-col ml-1">
                  <span>
                    STICKERAURA 60.96 cm ALLAH MOHAMMAD islamik Wall sticker for
                    home...
                  </span>
                  <span className="text-2xl font-bold text-green-600">296</span>
                  <span className="line-through text-gray-400">₹1,999</span>
                  <span className="text-green-600 font-medium">88% off</span>
                </div>
              </div>
            </div>
          </dir>
          <div className="w-120  h-70 bg-white  shadow-sm border border-gray-200  p-4 ">
            <div className="w-100   flex flex-row justify-between p-3 gap-5">
              <div className="flex flex-col gap-5">
                <span>MRP</span>
                <span>Fees</span>
                <span>Discounts</span>
                <span>Total Amount</span>
              </div>
              <div className="flex flex-col gap-4">
                <span>500</span>
                <span>7</span>
                <samp>478</samp>
                <span>128</span>
              </div>
            </div>
            <div className="h-3 rounded-2xl flex justify-center items-center bg-amber-100 p-6 w-full mb-5">
              <span>you Will 499 save on this Order</span>
            </div>
          </div>
        </div>
        {/* <div className="fixed left-0 w-175 mt-2  bg-white shadow-md border-t p-4 ml-12 flex justify-between items-center">
          <div>
            <span className="text-gray-500">Total</span>
            <h2 className="text-xl font-bold">₹</h2>
          </div>

          <button className="bg-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500">
            Place Order
          </button>
        </div>
        <div className="max-w-7xl mx-auto flex flex-row px-28 items-center gap-2 ">
          <span>Policies:</span>
          <a href="">Return Policy </a>
          <a href="">|</a>
          <span>Terms of Use </span>
          <a>|</a>
          <span>Security</span>
          <a>|</a>
          <span>Privacy</span>
        </div> */}
        {/* <div className="bg-gray-100 min-h-screen"> */}
        {/* Main Content */}
        <div className="max-w-3xl ml-15 ">
          {/* Cart Content Here */}

          {/* Sticky Order Bar */}
          <div className="sticky bottom-20 bg-white shadow-lg border-t p-4 mb-24  flex justify-between items-center z-40">
            <div>
              <span className="text-gray-500 text-sm">Total</span>
              <h2 className="text-xl font-bold">₹128</h2>
            </div>

            <button className="bg-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition">
              Place Order
            </button>
          </div>

          {/* Policies */}
          <div className="text-sm text-gray-600 text-center py-4">
            Policies:
            <span className="mx-2">Return Policy</span> |
            <span className="mx-2">Terms of Use</span> |
            <span className="mx-2">Security</span> |
            <span className="mx-2">Privacy</span>
          </div>
          {/* </div> */}
        </div>
      </div>
    </>
  );
}

export default AddToCart;
