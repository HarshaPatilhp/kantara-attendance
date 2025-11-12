import { useEffect, useState } from 'react';
import { subscribeAttendanceForEvent } from '../services/attendance';

export default function AttendanceTable({ eventId }){
  const [rows, setRows] = useState([]);
  useEffect(()=>{
    if(!eventId) return;
    const unsub = subscribeAttendanceForEvent(eventId, setRows);
    return ()=>unsub && unsub();
  },[eventId]);
  if(!eventId) return null;
  return (
    <div className="card">
      <div className="section-title">Attendance</div>
      <div className="sep" />
      <div style={{overflowX:'auto'}}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>USN</th>
              <th>Method</th>
              <th>Marked By</th>
              <th>Time</th>
              <th>Latitude</th>
              <th>Longitude</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r=>{
              const t = r.timestamp?.toDate ? r.timestamp.toDate() : null;
              return (
                <tr key={r.id}>
                  <td>{r.studentName || ''}</td>
                  <td>{r.studentUSN || ''}</td>
                  <td>{r.method}</td>
                  <td>{r.markedBy}</td>
                  <td>{t ? t.toLocaleString() : ''}</td>
                  <td>{r.location?.latitude ?? ''}</td>
                  <td>{r.location?.longitude ?? ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
