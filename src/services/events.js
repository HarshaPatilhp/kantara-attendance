import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const eventsCol = collection(db, 'events');

export async function createEvent(data, user){
  const payload = {
    name: data.name,
    description: data.description || '',
    date: data.date,
    time: data.time,
    latitude: Number(data.latitude),
    longitude: Number(data.longitude),
    radius: Number(data.radius || 100),
    createdBy: user?.uid || '',
    createdAt: serverTimestamp(),
  };
  return addDoc(eventsCol, payload);
}

export function subscribeEvents(cb){
  const q = query(eventsCol, orderBy('createdAt','desc'));
  return onSnapshot(q, (snap)=>{
    cb(snap.docs.map(d=>({ id: d.id, ...d.data() })));
  });
}
