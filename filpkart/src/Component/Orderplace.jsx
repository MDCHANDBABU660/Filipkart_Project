import React, { useContext, useState } from "react";
import c1 from "../assets/Demo/c1.jpg";
import ExtraNavbar from "./ExtraNavbar";
import Futter from "./Futter";
import { Context } from "./Component2.jsx/ContextApi";
import { useParams } from "react-router-dom";

function Orderplace() {
  const [selected, setSelected] = useState("card");
  const { id } = useParams();
  const context = useContext(Context);
  if (!context) {
    return <h1>Context not available</h1>;
  }
  const { products } = context;

  if (!products || products.length === 0) {
    return <h1>Looding... </h1>;
  }
  const product = products.find((item) => String(item.id) === String(id));
  console.log(product);

  if (!product) {
    return <h1>Product not found </h1>;
  }

  let discount = 0;
  if (product.price > 20) {
    discount = product.price * 10;
  } else if (product.price <= 10) {
    discount = product.price * 0.05;
  }
  let fprice = product.price - discount;
  return (
    <>
      <div className="min-h-screen bg-gray-100">
        {/* Top Navbar */}
        <div className="bg-blue-600 text-white px-8 py-3 text-xl font-bold">
          Flipkart
        </div>

        <div className="max-w-7xl mx-auto mt-6 bg-white shadow-md rounded-md p-6">
          {/* Heading */}
          <h2 className="text-lg font-semibold mb-6">Complete Payment</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left - Payment Methods */}
            <div className="border rounded-md">
              <div
                onClick={() => setSelected("card")}
                className={`p-4 border-b cursor-pointer ${
                  selected === "card" ? "bg-gray-100 font-semibold" : ""
                }`}
              >
                Credit / Debit / ATM Card
              </div>

              <div
                onClick={() => setSelected("cod")}
                className={`p-4 border-b cursor-pointer ${
                  selected === "cod" ? "bg-gray-100 font-semibold" : ""
                }`}
              >
                Cash on Delivery
              </div>

              <div className="p-4 border-b text-gray-400">
                UPI (Unavailable)
              </div>

              <div className="p-4 text-gray-400">EMI (Unavailable)</div>
            </div>

            {/* Center - Payment Form */}
            <div className="border rounded-md p-6">
              {selected === "card" && (
                <>
                  <label className="block text-sm mb-1">Card Number</label>
                  <input
                    type="text"
                    placeholder="XXXX XXXX XXXX XXXX"
                    className="w-full border rounded-md p-2 mb-4"
                  />

                  <div className="flex gap-4 mb-4">
                    <div className="w-1/2">
                      <label className="block text-sm mb-1">Valid Thru</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full border rounded-md p-2"
                      />
                    </div>

                    <div className="w-1/2">
                      <label className="block text-sm mb-1">CVV</label>
                      <input
                        type="password"
                        placeholder="CVV"
                        className="w-full border rounded-md p-2"
                      />
                    </div>
                  </div>

                  <button className="w-full bg-yellow-400 hover:bg-yellow-500 font-semibold py-3 rounded-md">
                    Pay ₹101
                  </button>
                </>
              )}

              {selected === "cod" && (
                <button className="w-full bg-yellow-400 hover:bg-yellow-500 font-semibold py-3 rounded-md">
                  Confirm Order (Cash on Delivery)
                </button>
              )}
            </div>

            {/* Right - Price Summary */}
            <div className="border rounded-md p-6 bg-gray-50">
              <div className="flex justify-between mb-3">
                <span>MRP</span>
                <span>₹{product.price}</span>
                {/* {product.price} */}
              </div>

              <div className="flex justify-between mb-3">
                <span>Fees</span>
                <span>₹7</span>
              </div>

              <div className="flex justify-between mb-3 text-green-600">
                <span>Discount</span>
                <span>-₹ 5/10</span>
                {/* {fprice} */}
              </div>

              <hr className="my-3" />

              <div className="flex justify-between font-bold text-lg">
                <span>Total Amount</span>
                <span>₹{fprice + 7}</span>
              </div>

              <div className="mt-4 bg-green-100 text-green-700 p-2 rounded-md text-sm">
                5% Cashback available
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Orderplace;
