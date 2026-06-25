import "./App.css"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Home from "./Pages/Home"
import Cart from "./Pages/Cart/Cart"
import ProductDetails from './Pages/ProductDetails'
import Products from "./Pages/Products"

// USER PAGE COMPONENTS
import PrivateRoute from "./ContextAPI/PrivateRoute"
import Login from './Pages/User/Login'
import Register from "./Pages/User/Register"
import Profile from "./Pages/User/Profile"
import Orders from "./Pages/User/Orders"
import PlaceOrder from "./Pages/User/PlaceOrder"


function App() {
  return (
    <>
      <Toaster />
      <Router>
        <ScrollTop />
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route exact path='/cart' element={<Cart />} />
          <Route exact path='/product-details/:slug' element={<ProductDetails />} />
          <Route exact path='/products/:slug' element={<Products />} />

          {/*============== USER PAGE COMPONENTS ==============*/}
          <Route exact path='/login' element={<Login />} />
          <Route exact path='/register' element={<Register />} />
          <Route exact path="/user" element={<PrivateRoute />}>
            <Route exact path='profile' element={<Profile />} />
            <Route exact path='orders' element={<Orders />} />
            <Route exact path='place-order' element={<PlaceOrder />} />
          </Route>

        </Routes>
      </Router>
    </>
  )
}

export default App

// ScrollToTop.js
const ScrollTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};