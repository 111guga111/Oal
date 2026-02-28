import { Route, Routes } from "react-router"

import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Nav from "./components/Nav"
import Profile from "./pages/Profile"
import Cart from "./pages/Cart"
import Shop from "./pages/Shop"
import Admin from "./pages/Admin"
import UserProfile from "./pages/UserProfile"
import ChangeAddressForm from "./pages/ChangeAddress"
import OrderView from "./pages/OrderView"
import ProductView from "./pages/ProductView"
import CreateProductForm from "./pages/CreateProduct"
import Home from "./pages/Home"
import MyOrders from "./pages/myOrders"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop.jsx"
import VerifyEmail from "./pages/verifyEmail.jsx"
import ProductDetail from "./pages/ProductDetails.jsx"

function App() {

  return (
    <>
      <ScrollToTop />
      <Nav />
      
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/users/profile/:id" element={<UserProfile />} />
        <Route path="/orders/:id" element={<OrderView />} />
        <Route path="/products/:id" element={<ProductView />} />
        <Route path="/addressChange" element={<ChangeAddressForm />} />
        <Route path="/productCreate" element={<CreateProductForm />} />
        <Route path="/verifyEmail" element={<VerifyEmail />} />
        <Route path="/myOrders" element={<MyOrders />} />
        <Route path="/productDetails/:id" element={<ProductDetail />} />

      </Routes>

      <Footer />
    </>
  )
}

export default App
