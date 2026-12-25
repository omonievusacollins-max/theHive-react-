import {useState} from "react"
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// import images and svgs
import logo from "/assets/LOGO.svg"
import avatar from "/assets/Avatar.svg"
import './Customer.css'

// Pages
import MenuPage from './Menu'
import CartPage from './Cart'
import CheckoutPage from './Checkout'
import OrderPage from './Order'
import OrderSucessPage from './OrderSucess'

// Components
import BottomNav from './Component/BottomNav'

// Context
import {CartProvider} from '../../Context/CartProvider'

const TITLES = {
  "/Menu": "Menu",
  "/Cart": "Cart",
  "/Checkout": "Checkout",
  "/Orders": "Orders",
  "/OrderSucess": "/OrderSucess" 
};

// Customer function
function Customer(){
    const {pathName} = useLocation()
  return(
    <CartProvider>
    <div className="body">
      <header className="logoContainer">
        <div>
          <img src={logo} alt="logo"/>
          <p>{TITLES[pathName]}</p>
        </div>
        <img src={avatar} alt="logo"/>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/Menu" replace />}/>
        <Route path="/Menu" element={<MenuPage/>}/>
        <Route path="/Cart" element={<CartPage/>}/>
        <Route path="/Checkout" element={<CheckoutPage/>}/>
        <Route path="/Order" element={<OrderPage/>}/>
        <Route path="/OrderSucess" element={<OrderSucessPage/>}/>
      </Routes>
        
      <BottomNav/>
    </div>
    </CartProvider>
  )
}
export default Customer;