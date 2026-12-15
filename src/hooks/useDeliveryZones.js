import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase.js';
function deliveryZones() {
  const [zone, setZone] = useState([]);
  
  useEffect(()=> {
    const unsubscribe = onSnapshot()
  })
}

export default useDeliveryZones