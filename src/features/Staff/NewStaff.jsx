import './NewStaff.css'
import Header from '../Customer/Component/Header'
import Menu from '../Customer/Menu';

// Context
import {CartProvider} from '../../Context/CartProvider'

// COMPONENTS
import OrderCard from './Component/OrderCard'
import Banner from '../Customer/Component/Banner'
import BottomNav from '../Customer/Component/BottomNav'
function NewStaff(){
  return(
    <CartProvider>
      <div>
        <Header/>
        <Menu showChild={false}/>
         <BottomNav/>
        {/* <OrderCard/> */}
      </div>
    </CartProvider>
  )
}

export default NewStaff