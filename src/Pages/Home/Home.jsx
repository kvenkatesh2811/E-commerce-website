import "./Home.css";
import React, { useEffect, useState } from "react";
import Carousel from "../../Components/Carousel/Carousel";
import CategoryCard from "../../Components/CategoryCard";
import axios from "axios";
import ProductCard from "../../Components/ProductCard";
const Home = () => {
  const [storeProducts, setStoreProducts] = useState([]);
  useEffect(() => {
    async function getProducts() {
      //   let res = await axios.get("https://dummyjson.com/products");
      let res = await axios.get("https://dummyjson.com/products?limit=15");
      console.log(res);
      setStoreProducts(res.data.products);
    }
    getProducts();
  });
  return (
    <div>
      <Carousel />
      <div>
        <h1>Categories</h1>
        <div className="d-flex justify-content-start column-gap-3">
          <CategoryCard fileName={"food.png"} categoryName={"Food"}/>
          <CategoryCard fileName={"Clothes.png"} categoryName={"Clothes"}/>
          <CategoryCard fileName={"kitchen.png"} categoryName={"kitchen Appliance"}/>
          <CategoryCard fileName={"furniture.png"} categoryName={"Furniture"}/>
          
        </div>
      </div>
      <div>
        <h1>Products</h1>
        <div className="d-flex justify-content-start column-gap-3 row-gap-3 flex-wrap">
          {storeProducts &&
            storeProducts.length > 1 &&
            storeProducts.map((products) => {
              return <ProductCard product={products} />;
            })}
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  );
};

export default Home;
