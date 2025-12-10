import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProductCreate from "./pages/ProductCreate";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artisan-signup" element={<ArtisanSignup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-product" element={<ProductCreate />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
