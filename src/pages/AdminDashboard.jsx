import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import EventForm from '../components/EventForm';
import { createEvent, subscribeEvents } from '../services/events';
import AttendanceTable from '../components/AttendanceTable';
import { addManualAttendance } from '../services/attendance';

export default function AdminDashboard(){
  const { user, logout } = useAuth();
  const [events, setEvents] = useState([]);
  const [activeEventId, setActiveEventId] = useState('');
  const activeEvent = useMemo(()=> events.find(e=>e.id===activeEventId), [events, activeEventId]);

  useEffect(()=>{
    const unsub = subscribeEvents(setEvents);
    return ()=> unsub && unsub();
  },[]);

  const onCreate = async (data)=>{
    await createEvent(data, user);
  };

  const onManual = async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      eventId: fd.get('eventId'),
      studentId: fd.get('studentId'),
      studentUSN: fd.get('studentUSN'),
      studentName: fd.get('studentName'),
      markedBy: user.uid,
    };
    await addManualAttendance(payload);
    e.currentTarget.reset();
  };

  return (
    <div className="container">
      <div className="header">
        <div className="brand"><span className="badge">Admin</span> Kantara Attendance</div>
        <div className="toolbar">
          <ThemeToggle />
          <button className="button ghost" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card kantara-border">
          <div className="section-title">Create Event</div>
          <div className="sep" />
          <EventForm onCreate={onCreate} />
        </div>

        <div className="card kantara-border">
          <div className="section-title">All Events</div>
          <div className="sep" />
          <div className="grid" style={{gap:12}}>
            <select className="select" value={activeEventId} onChange={(e)=>setActiveEventId(e.target.value)}>
              <option value="">Select event</option>
              {events.map(e=> <option key={e.id} value={e.id}>{e.name} • {e.date} {e.time}</option>)}
            </select>
            {activeEvent ? (
              <div className="small">Lat {activeEvent.latitude}, Lng {activeEvent.longitude} • Radius {activeEvent.radius} m</div>
            ) : null}
          </div>
        </div>
      </div>

      <div style={{height:16}} />
      <AttendanceTable eventId={activeEventId} />

      <div style={{height:16}} />
      <div className="card kantara-border">
        <div className="section-title">Manual Attendance</div>
        <div className="sep" />
        <form className="grid" style={{gap:12}} onSubmit={onManual}>
          <select className="select" name="eventId" required>
            <option value="">Select event</option>
            {events.map(e=> <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
          <input className="input" name="studentId" placeholder="Student UID" required />
          <input className="input" name="studentUSN" placeholder="Student USN" />
          <input className="input" name="studentName" placeholder="Student name" />
          <button className="button" type="submit">Add Manual Entry</button>
        </form>
      </div>
    </div>
  );
}
