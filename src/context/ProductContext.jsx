import { createContext, useState } from "react";

// Create the context

const ProductContext = createContext();

// create a provider: is a super component
const ProductProvider = ({children}) => {

    const [products, setProducts] = useState([
            {
                id: 1,
                name: "Black Marker",
                qty: 10
            },
            {
                id: 1,
                name: "Display Material",
                qty: 20  
            },
            {
                id: 3,
                name: "Flower Pots",
                qty: 5
            }
        ]);

        // a function that accepts a new product and inserts into the product array
        // create a function that accepts a product id and deletes the product

    return (
        <ProductContext.Provider value={ {products, setProducts} }>
            {children}
        </ProductContext.Provider>
    );
}

export {ProductContext, ProductProvider}