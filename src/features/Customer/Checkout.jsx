//css
import './Checkout.css'
//hooks
import {useState} from 'react'
import {NavLink} from 'react-router-dom';
import usePersistenceState from '../../hooks/usePersistenceState'

// components
import Button from './Component/Button'

// Context
import {useCart} from '../../Context/CartProvider'

// Icons
const icons = {
  delivery: {
    white: '/assets/DeliveryScooter.svg',
    brown: '/assets/DeliveryScooterBrown.svg'
  },
  pickup:{
    white: 'assets/PickupCartWhite.svg',
    brown: 'assets/PickupCart.svg'
  },
  forwardArrow: '/assets/arrowRight.svg'
}

// Utils
import {cartSubtotal, extrasTotal, cartExtraTotal, cartTotal} from  '../../Utils/cartMath.js'
import {isInputValid} from   '../../Utils/isValid.js'

function Checkout(){
  const [orderType, setOrderType] = usePersistenceState("pickup", []);
  const [userName, setUserName] = useState('');
  const [phoneNo, setphoneNo] = useState('')
  
  const {cart, updateQty, removeLine} = useCart()
const subtotal = cart.reduce((sum, l)=> sum + l.price * l.qty, 0)
  
  return(
    <div className="checkoutBody">
      <div className="orderType">
        
        <div className={orderType === 'delivery' ? 'optionDelivery activeFufillment' : 'optionDelivery'} onClick={ ()=> setOrderType('delivery') }>
          <img src={orderType === 'delivery' ? icons['delivery'].white : icons['delivery'].brown} alt="motor-cycle"/>
          <p>Delivery</p>
        </div>
        
        <div className={orderType === 'pickup' ? 'optionPickup activeFufillment' : 'optionPickup'} onClick={ ()=> setOrderType('pickup')}>
          <img src={orderType === 'pickup' ? icons['pickup'].white : icons['pickup'].brown} alt="shoping-cart"/>
          <p>Pickup</p>
        </div>
        
      </div>
      <div className="form">
        
        <div className="contactContainer inputContainer">
          
          <img src="/assets/Contact.svg" alt="avatar"/>
          
          <label for="Customer name"> Who's eating ?</label>
          
          <input type="text" name="Customer name" placeholder="Collins Omonievusa" onChange={(e)=> setUserName(e.target.value)}/>
          
        </div>
        
        <div className="numberContainer inputContainer">
          <img src="/assets/Phone.svg" alt="avatar"/>
          
          <label for="Customer name">Contact number</label>
          
          <input type="Number" name="phone number" placeholder="08104900678" onChange={(e)=> setphoneNo(e.target.value)}/>
          
        </div>
        
        {
          orderType === 'delivery' && 
          <div className="deliveryLocation">
          <div>
            <div className="time">
              <p>Where to?</p>
              <div className="timeInterval">
                <img src="/assets/Clock.svg" alt="clock" className="clock"/>
                <p>30-45 min</p>
              </div>
            </div>
            {/*<input type="text" className="inputLocation"/>*/}
            <div className="delivery">
              <div className="deliveryZones">
                <p>Delivery Zones</p>
                <div className="locationAndPrice">
                  {/*<div>
                    <p>Location</p>
                    <p>Price</p>
                  </div>*/}
                  <select>
                    <option>Bdpa - N1500</option>
                    <option>Adolor - N1000</option>
                    <option>Osasogie - N700</option>
                    <option>Ekosodin - N1500</option>
                    <option>Uniben - 1000</option>
                  </select>
                  {
                  
                    
                  }
                </div>
              </div>
              <input type="text" placeholder='Adress'/>
              <div>
                
              </div>
              {/*<div className="currentLocation"><img alt="location" src="#"/>Use my location</div>*/}
              <input placeholder="Note for rider"/>
            </div>
      
          </div>
        </div>
        }
        
      </div>
      
      <div className="calcPrice">
        <div>
          <p>Subtotal</p>
          <p>N{cartSubtotal(cart)}</p>
        </div>
        <hr/>
        <div>
          <p>Delivery</p>
          <p>N1500</p>
        </div>
        <div>
          <p>Extras</p>
          <p>{cartExtraTotal(cart)}</p>
        </div>
        <div>
          <p>Total</p>
          <p>{cartTotal(cart)}</p>
        </div>
      </div>
      
      <NavLink to="/OrderSuccess" className="checkoutNav">
        <Button text={'Place order'} iconSrc={icons.forwardArrow} onClick={() => isInputValid(userName)}/>
      </NavLink>

    </div>
  )
}
export default Checkout