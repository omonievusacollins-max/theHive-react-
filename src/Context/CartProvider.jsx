import {createContext, useContext ,useState, useEffect} from 'react';
import {buildLineId} from '../Utils/buildLineId'

const CartContext = createContext(null)


export function CartProvider({children}){
  const [cart, setCart] = useState(()=>{
    try{
      return JSON.parse(localStorage.getItem('hive-cart') || '[]')
    }catch{
      return []
    }
  })
  
  useEffect(()=> {
    localStorage.setItem('hive-cart', JSON.stringify(cart))
  }, [cart])
  
  const addToCart = (item) => {
    const line = {
      itemId: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      qty: 1,
      spice: null,
      extras: [],
      note: '',
      lineId: buildLineId(item.id)
    }
    
    setCart(prev =>{
      const alreadyInCart = prev.some(e => e.lineId === line.lineId);
      console.log(`prev: ${prev}`)
      if(alreadyInCart){
        return prev.map(l => l.lineId === line.lineId ? {...l, qty: l.qty + 1} : l)
      }else{
      return [...prev, line]
      }
    })
  }
  
  const updateQty = (lineId, newQty) => {
      setCart(prev => {
        return prev.map(l => l.lineId === lineId ? {...l, qty: newQty} : l);
      })
    }
  // Updates item line amd merges similar lines when customized
  const updateLine = (lineId, choices) => {
    setCart(prev => {
      
      const oldLine = prev.find(item => item.lineId === lineId) // Current line you're editing
      if(!oldLine) return prev
      const newId = buildLineId(oldLine.itemId, choices)
      const twin = prev.find(item => item.lineId === newId && item.lineId !== lineId);
      // If twin merge
      if(twin){
      return prev.map(item => item.lineId === newId ? {...item, qty: item.qty + oldLine.qty} : item)
       .filter(item => item.lineId !== oldLine.lineId)
      console.log(`twinny${JSON.stringify(twinny)}`)
      }
      return prev.map(item => item.lineId === lineId ? ({...item, ...choices, lineId: buildLineId(item.itemId, choices)}) : item)
      
    })
    //
  }
  
  const removeLine = (lineId) => {
    setCart(prev=> prev.filter(l => l.lineId !== lineId))
  }
  
  
  return(
  <CartContext.Provider value={{cart, setCart, addToCart, updateQty, removeLine, updateLine}}>
    {children}
  </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if(!context){
    throw new Error('useCart must be used inside CartProvider. Wrap it around the routes in Customer.jsx.')
  }
  return context
}