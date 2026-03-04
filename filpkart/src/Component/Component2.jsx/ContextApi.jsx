import React, { createContext, useState } from "react";

export const Context = createContext();

function ContextApi({ children }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div>
      <Context.Provider
        value={{ products, setProducts, searchTerm, setSearchTerm }}
      >
        {children}
      </Context.Provider>
    </div>
  );
}

export default ContextApi;
