import { createContext, useState } from "react";

const VibeProductContext = createContext();

const VibeProductProvider = ({ children }) => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Black Marker",
      qty: 10,
    },
    {
      id: 2,
      name: "Display Material",
      qty: 20,
    },
    {
      id: 3,
      name: "Flower Pots",
      qty: 5,
    },
  ]);

  const addProduct = (newProduct) => {
    setProducts((prevProducts) => [
      ...prevProducts,
      {
        id: Math.floor(Math.random() * 1000000),
        ...newProduct,
      },
    ]);
  };

  const deleteProduct = (productId) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== productId)
    );
  };

  const fetchAllProducts = () => products;

  return (
    <VibeProductContext.Provider
      value={{ products, setProducts, addProduct, deleteProduct, fetchAllProducts }}
    >
      {children}
    </VibeProductContext.Provider>
  );
};

export { VibeProductContext, VibeProductProvider };
