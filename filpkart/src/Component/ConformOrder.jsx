import React, { useContext } from "react";
import c1 from "../assets/Demo/c1.jpg";
import ExtraNavbar from "./ExtraNavbar";
import Futter from "./Futter";
import { useParams } from "react-router-dom";
import { Context } from "./Component2.jsx/ContextApi";
import { Link } from "react-router-dom";

function ConformOrder() {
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
    discount = product.price * 0.1;
  } else if (product.price <= 10) {
    discount = product.price * 0.05;
  }
  let fprice = product.price - discount;
  // let finalRate = product.reduce((acc, item) => acc + Number(product.price));
  return (
    <>
      <div className="fixed top-0 left-0 w-full bg-white z-50 shadow-md">
        <ExtraNavbar className="fixed" />
      </div>
      <div className="flex flex-row p-10 gap-6 bg-gray-100 mt-18">
        <dir className="w-200  min-h-20  p-2 flex flex-col gap-5">
          <div className="w-full h-20 bg-white  shadow-sm border border-gray-200 ">
            f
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
          <div className="w-full min-h-50 bg-white  shadow-sm border border-gray-200  gap-2 ">
            <h1 className="text-green-600 mt-2 mb-2 ml-2">Hote Deal</h1>
            <div className="flex  gap-1">
              <div>
                <img
                  src={product.thumbnail}
                  alt=""
                  className="w-20 object-cover ml-2"
                />
                <button
                  className="ml-2 shadow-blue-50 border-[1px], mt-1 w-18 
             "
                >
                  Qty: 1{" "}
                </button>
              </div>
              <div></div>
              <div className="flex flex-col ml-1">
                <span>{product.title}.</span>
                <span className="text-2xl font-bold text-green-600">
                  {product.price}
                </span>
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
              <span>{product.price}</span>
              <span>7</span>
              <samp>- 5/10</samp>
              <span>{fprice + 7}</span>
            </div>
          </div>
          <div className="h-3 rounded-2xl flex justify-center items-center bg-amber-100 p-6 w-full mb-5">
            <span>you Will 499 save on this Order</span>
          </div>
          <div className="bg-white  shadow-sm border border-gray-200 mt-10 w-120 h-10  flex items-center  justify-between p-6">
            <div className="flex flex-col">
              {" "}
              <span className="line-through text-gray-400">
                ₹{product.price}
              </span>
              <span>{fprice + 7}</span>
            </div>
            <Link to={`/Orderpalce/${product.id}`}>
              <button className="bg-gray-500, shadow-sm border bg-yellow-300 w-25 p-1">
                Coninue
              </button>
            </Link>
          </div>
        </div>
      </div>
      <div className="flex bottom-0">
        {" "}
        <Futter className="fixed top-0 left-0 w-full bg-white z-50 shadow-md" />
      </div>
    </>
  );
}

export default ConformOrder;
