import './Header.css'
import { useLocation } from "react-router-dom";

import logo from "/assets/LOGO.svg"
import avatar from "/assets/Avatar.svg"

const TITLES = {
  "/Menu": "Menu",
  "/Cart": "Cart",
  "/Checkout": "Checkout",
  "/Orders": "Orders",
  "/OrderSucess": "/OrderSucess" 
};

function Header(){
    const {pathname} = useLocation()
    return(
        <>
            <header className="logoContainer">
                <div>
                    <img src={logo} alt="logo"/>
                    <p>{TITLES[pathname]}</p>
                </div>
                <img src={avatar} alt="logo"/>
            </header>
        </>
    )
}
export default Header