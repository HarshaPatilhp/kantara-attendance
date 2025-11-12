export default function EventCard({ event, children }){
  return (
    <div className="card kantara-border">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div style={{fontWeight:700}}>{event.name}</div>
        <span className="badge">{event.date} {event.time}</span>
      </div>
      <div className="small" style={{marginBottom:10}}>{event.description}</div>
      <div className="small" style={{marginBottom:12}}>Lat {event.latitude}, Lng {event.longitude} • Radius {event.radius} m</div>
      {children}
    </div>
  );
}
