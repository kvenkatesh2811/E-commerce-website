import "./App.css";
import StoreNavbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import Product from "./Pages/Product/Product";
import { Routes,Route } from "react-router-dom";
import CartPage from "./Pages/CartPage/Cart";
function App() {
  return (
    <div style={{overflow:"hidden"}}>
    <StoreNavbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Product/:id" element={<Product/>}/>
      <Route path="/MyCart" element={<CartPage/>}/>
    </Routes>
    {/* <Product/> */}
      {/* <Home /> */}
    </div>
  );
}

export default App;
