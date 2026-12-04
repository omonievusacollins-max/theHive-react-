import './CartItem.css'

// Utils
import { capitalizeWords } from '../../../Utils/capitalizeFirstWords.js';
import {useCart} from '../../../Context/CartProvider'
import {extrasTotal, unitPrice, lineTotal} from  '../../../Utils/cartMath.js'

//hooks
import useLongPress from '../../../hooks/useLongPress'

//Icons
const add = '/assets/add.svg'
const remove = '/assets/remove.svg'

function CartItem({item, onSelect, updateQty}){
  const {cart, removeLine} = useCart();
  const longPress = useLongPress(()=> onSelect(item), 400)
  // console.log(item.extras[0].name)
  const itemExtras = (item.extras ?? '')
  const selectedExtras = itemExtras.map(item => item.name).join(', ')
  
  // const extraTotal = itemExtras.map(item => Number(item.price)).reduce((acc, num) => acc + num, 0)
  return(
    <>
      <div className="meal_Container" {...longPress}>
        <img src="/assets/BugerImage.png" alt="burger" className="mealImage"/>
        <div>
          <div className="mealContent">
            <p className="mealName">{capitalizeWords(item.name)}</p>
            <p className="mealExtra">{selectedExtras ? capitalizeWords(`Extra ${selectedExtras}`) : 'No Extras'}</p>
          </div>
          <div className="amount">
            <p>N{lineTotal(item)}</p>
            <div className="quantityContainer no-hold">
              <button onClick ={()=> updateQty(item.lineId, item.qty - 1)} disabled={item.qty===1}><img src={remove}/></button>
              <p className="quantity">{item.qty}</p>
              <button onClick ={()=> updateQty(item.lineId, item.qty + 1)}><img src={add}/></button>
            </div>
          </div>
         
        </div>
        
      </div>
    </>
  )
}
export default CartItem