import { Component } from "react";
import Product from "./Product.jsx";

function Products() {
    const products = getProducts();
    const listProducts = products.map((product) => 
    <Product key={product.productName} data={product} />
  );
  return (
    <div>
        {listProducts}
    </div>
  );
}

export default Products;

const getProducts = () => {
    return [
        {
            imageUrl: "https://picsum.photos/200/300",
            productName: "Product 1",
            releasedDate: "2023-01-01",
            description: "This is the description for Product 1.",
            rating: 4,
            numOfReviews: 10
        },
        {
            imageUrl: "https://picsum.photos/200/300",
            productName: "Product 2",
            releasedDate: "2023-02-01",
            description: "This is the description for Product 2.",
            rating: 5,
            numOfReviews: 20    
        },
        {
            imageUrl: "https://picsum.photos/200/300",
            productName: "Product 3",
            releasedDate: "2023-03-01",
            description: "This is the description for Product 3.",
            rating: 3,
            numOfReviews: 5    
        }
    ]
};