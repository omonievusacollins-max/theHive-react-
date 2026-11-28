import { useEffect, useState } from "react";

export default function Rough(){
  const [state, setState] = useState('')
  setState(prev => prev = false || 'numbers')
  console.log(state)
}