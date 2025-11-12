import { useEffect, useState } from 'react';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { subscribeEvents } from '../services/events';
import EventCard from '../components/EventCard';
import { getCurrentPosition, haversineMeters } from '../services/geo';
import { hasAttendance, markAttendanceSelf } from '../services/attendance';

export default function StudentDashboard(){
  const { user, profile, logout } = useAuth();
  const [events, setEvents] = useState([]);
  const [position, setPosition] = useState(null);
  const [checking, setChecking] = useState({});
  const [marked, setMarked] = useState({});

  useEffect(()=>{
    const unsub = subscribeEvents(setEvents);
    return ()=> unsub && unsub();
  },[]);

  useEffect(()=>{
    async function load(){
      if(!user) return;
      const map = {};
      for(const e of events){
        const done = await hasAttendance(e.id, user.uid);
        map[e.id] = done;
      }
      setMarked(map);
    }
    load();
  },[events, user]);

  useEffect(()=>{
    let watchId;
    if ('geolocation' in navigator) {
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setPosition({ latitude, longitude });
        },
        () => {},
        { enableHighAccuracy:true, timeout:10000, maximumAge:0 }
      );
    }
    return ()=> {
      if (watchId !== undefined && navigator.geolocation && navigator.geolocation.clearWatch) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  },[]);

  const useLocation = async ()=>{
    try{
      const pos = await getCurrentPosition();
      setPosition(pos);
    }catch(e){
    }
  };

  const mark = async (event)=>{
    if(checking[event.id]) return;
    setChecking(s=>({ ...s, [event.id]: true }));
    try{
      let pos = position;
      if(!pos){
        pos = await getCurrentPosition();
        setPosition(pos);
      }
      const dist = haversineMeters(pos.latitude, pos.longitude, event.latitude, event.longitude);
      if(dist > Number(event.radius || 100)){
        alert(`You are ${Math.round(dist)}m away. Required within ${event.radius}m.`);
        return;
      }
      await markAttendanceSelf({
        eventId: event.id,
        studentId: user.uid,
        studentUSN: profile?.usn || '',
        studentName: profile?.name || user.email,
        location: pos,
        markedBy: user.uid,
      });
      setMarked(m=>({ ...m, [event.id]: true }));
      alert('Attendance marked');
    }catch(e){
      alert(e.message || 'Failed to mark attendance');
    }finally{
      setChecking(s=>({ ...s, [event.id]: false }));
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="brand"><span className="badge">Student</span> Kantara Attendance</div>
        <div className="toolbar">
          <button className="button ghost" onClick={useLocation}>Use Current Location</button>
          <ThemeToggle />
          <button className="button ghost" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="grid" style={{gap:12}}>
        {events.map(ev=>{
          const dist = position ? Math.round(haversineMeters(position.latitude, position.longitude, ev.latitude, ev.longitude)) : null;
          const disabled = !!marked[ev.id];
          return (
            <EventCard key={ev.id} event={ev}>
              <div className="toolbar" style={{justifyContent:'space-between'}}>
                <div className="small">{position ? `You are ${dist} m away` : 'Location not set'}</div>
                <button className="button" onClick={()=>mark(ev)} disabled={disabled || checking[ev.id]}>
                  {disabled ? 'Already Marked' : checking[ev.id] ? 'Marking...' : 'Mark Attendance'}
                </button>
              </div>
            </EventCard>
          );
        })}
      </div>
    </div>
  );
}
