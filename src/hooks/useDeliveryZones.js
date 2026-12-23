import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase.js';

export function useDeliveryZones() {
    const [zones, setZones] = useState([]);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, "deliveryZones"), (snapshot) => {
            const area = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
              .filter(zone => zone.available === true);
            setZones(area);
        });
        return () => unsubscribe();
    }, []);

    const zone = zones.sort((a, b) => a.order - b.order)
    .filter(item => item.available === true)
    return zone;

}

// export default useDeliveryZones;