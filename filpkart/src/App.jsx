import { useState } from "react";
import "./App.css";
import Main from "./Component/Main";
import HeroSlider from "./Component/HeroSlider";
import Productsfak from "./Component/Productsfak";
import Order from "./Component/Order";
import ExtraNavbar from "./Component/ExtraNavbar";
import { Route, Routes } from "react-router-dom";
import ContextApi from "./Component/Component2.jsx/ContextApi";
import Futter from "./Component/Futter";
import Demo from "./Component/Demo";
import ConformOrder from "./Component/ConformOrder";
import ViewCart from "./Component/Orderplace";
import Orderplace from "./Component/Orderplace";
import AddToCart from "./Component/AddToCart";
import Add from "./Component/Add";
function App() {
  return (
    <>
      <ContextApi>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/Order/:id" element={<Order />} />
          <Route path="/conformOrder/:id" element={<ConformOrder />} />
          <Route path="/viweCart/:id" element={<ViewCart />} />
          <Route path="/Orderpalce/:id" element={<Orderplace />} />
          <Route path="/AddToCart" element={<Add />} />
        </Routes>
      </ContextApi>
      {/* <AddToCart /> */}
      {/* <Add /> */}
      {/* <ConformOrder /> */}
      {/* <ViewCart /> */}
      {/* <Futter /> */}
      {/* <Demo /> */}
      {/* <Main /> */}
      {/* <HeroSlider /> */}
      {/* <Productsfak /> */}
      {/* <Order /> */}
      {/* <ExtraNavbar /> */}
    </>
  );
}

export default App;
