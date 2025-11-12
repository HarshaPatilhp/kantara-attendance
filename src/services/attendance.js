import { collection, doc, getDoc, onSnapshot, query, runTransaction, serverTimestamp, where } from 'firebase/firestore';
import { db } from '../firebase';

const attCol = collection(db, 'attendance');

function key(eventId, studentId){
  return `${eventId}_${studentId}`;
}

export async function hasAttendance(eventId, studentId){
  const ref = doc(db, 'attendance', key(eventId, studentId));
  const s = await getDoc(ref);
  return s.exists();
}

export async function markAttendanceSelf({ eventId, studentId, studentUSN, studentName, location, markedBy }){
  const ref = doc(db, 'attendance', key(eventId, studentId));
  await runTransaction(db, async (tx)=>{
    const s = await tx.get(ref);
    if (s.exists()) throw new Error('Attendance already marked');
    tx.set(ref, {
      eventId,
      studentId,
      studentUSN: studentUSN || '',
      studentName: studentName || '',
      timestamp: serverTimestamp(),
      location: location || null,
      markedBy: markedBy || studentId,
      method: 'self',
    });
  });
}

export async function addManualAttendance({ eventId, studentId, studentUSN, studentName, markedBy }){
  const ref = doc(db, 'attendance', key(eventId, studentId));
  await runTransaction(db, async (tx)=>{
    const s = await tx.get(ref);
    if (s.exists()) throw new Error('Attendance already exists');
    tx.set(ref, {
      eventId,
      studentId,
      studentUSN: studentUSN || '',
      studentName: studentName || '',
      timestamp: serverTimestamp(),
      location: null,
      markedBy: markedBy || '',
      method: 'manual',
    });
  });
}

export function subscribeAttendanceForEvent(eventId, cb){
  const q = query(attCol, where('eventId','==',eventId));
  return onSnapshot(q, (snap)=>{
    cb(snap.docs.map(d=>({ id: d.id, ...d.data() })));
  });
}
