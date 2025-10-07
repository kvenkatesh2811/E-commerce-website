import "./Product.css";
import React, { useEffect, useState } from "react";
import ProductCarousel from "../../Components/ProductCarousel/ProductCarousel";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import CartPage from "../CartPage/Cart";
const Product = () => {
  const [products, setProducts] = useState({});
  const { id } = useParams();
  console.log("ID : ", id);
  useEffect(() => {
    async function productDetails() {
      if (id) {
        let product = await axios.get("https://dummyjson.com/products/" + id);
        console.log("Product Data: ", product.data);
        setProducts(product.data);
      }
    }
    productDetails();
  }, []);
  return (
    <>
      <div className="productPage d-flex">
        <div className="productImagesDiv halfDiv d-flex justify-content-center align-items-center">
          <ProductCarousel images={products.images} />
        </div>
        <div className="productInfoDiv halfDiv d-flex align-items-start">
          <div className="d-flex flex-column row-gap-3 p-4">
            <h1>{products.title}</h1>
            <h3>Price:${products.price}</h3>
            <h5>{products.category}</h5>
            <p>{products.description}</p>
            <button className="btn btn-primary btn-lg w-25" onClick={()=>{
              <Link path="/cartPage" element={<CartPage/>}/>
            }}>Add to cart</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
