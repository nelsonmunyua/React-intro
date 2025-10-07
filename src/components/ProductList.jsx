import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products }) {
  return (
    <div className="product-list">
      {/*
        The `.map()` function is used to iterate over the `products` array.
        For each `product` object in the array, it creates a `<ProductCard />` component.
        The `key` prop is essential for React to track elements in a list efficiently.
      */}
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
export default ProductList;
