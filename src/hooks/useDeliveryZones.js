import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase.js';

function deliveryZones() {
    const [zone, setZone] = useState([]);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, "deliveryZones"), (snapshot) => {
            const zones = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
              .filter(extra => extra.available === true);
            setExtraItems(zones);
        });
        return () => unsubscribe();
    }, []);

    const extras = extraItems.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {});
    return extras;

}

export default deliveryZones;