import { useState } from "react";
import "./App.css";
import Header, { logoText } from "./components/Header";
import ProductList from "./components/ProductList";

// Dummy data for our products
const productsData = [
  {
    id: 1,
    name: "T-shirt",
    description: "Comfortable cotton t-shirt.",
    price: 25,
    image: "https://u-mercari-images.mercdn.net/photos/m42564813775_1.jpg",
  },
  {
    id: 2,
    name: "Evisu Jeans",
    description: "Stylish denim jeans.",
    price: 50,
    image:
      "https://image-cdn.hypb.st/https%3A%2F%2Fhypebeast.com%2Fimage%2F2022%2F01%2Fevisu-2000s-baggy-denim-1.jpg?q=75&w=800&cbr=1&fit=max",
  },
  {
    id: 3,
    name: "Brick By Brick",
    description: "Classic white sneakers.",
    price: 75,
    image:
      "https://static.nike.com/a/images/w_1280,c_limit,q_auto,f_auto/0cf74b1a-a077-451e-a560-948514a96419/air-jordan-4-nigel-brick-by-brick-hf4340-800-release-date.jpg",
  },
];

function App() {
  return (
    <div>
      {/** Render the Header component. */}
      <Header />
      <main>
        <h2>Featured Products</h2>
        {/* Render the ProductList component and pass the products data as a prop */}
        <ProductList products={productsData} />
      </main>
    </div>
  );
}

export default App;
