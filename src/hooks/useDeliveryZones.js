import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase.js';

export function useDeliveryZones() {
    const [zones, setZones] = useState([]);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, "deliveryZones"), (snapshot) => {
            const area = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
                .sort((a, b) => a.order - b.order)
                .filter(zone => zone.available === true);
            setZones(area);
        });
        return () => unsubscribe();
    }, []);

    return zones;

}

// export default useDeliveryZones;