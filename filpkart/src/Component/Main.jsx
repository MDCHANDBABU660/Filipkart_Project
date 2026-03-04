import React from "react";
import Navbar from "./Navbar";
import Products from "./Products.";
import HeroSlider from "./HeroSlider";
import Futter from "./Futter";
import Demo from "./Demo";

function Main() {
  return (
    <div>
      <div className="fixed top-0 left-0 w-full bg-white z-50 shadow-md">
        <Navbar />
      </div>
      <div className="mt-25 ">
        <HeroSlider />
      </div>
      <div className="mt-20">
        <Products />
      </div>
      <div className=" ">
        <Futter className="" />
      </div>
    </div>
  );
}

export default Main;
