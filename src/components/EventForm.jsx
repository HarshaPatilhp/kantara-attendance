import { useState } from 'react';

export default function EventForm({ onCreate }){
  const [form, setForm] = useState({ name:'', description:'', date:'', time:'', latitude:'', longitude:'', radius:100 });
  const change = (e)=> setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e)=>{
    e.preventDefault();
    await onCreate(form);
    setForm({ name:'', description:'', date:'', time:'', latitude:'', longitude:'', radius:100 });
  };
  return (
    <form onSubmit={submit} className="grid" style={{gap:12}}>
      <input className="input" name="name" placeholder="Event name" value={form.name} onChange={change} required/>
      <textarea className="input" name="description" placeholder="Description" value={form.description} onChange={change} rows={3} />
      <div className="grid grid-2">
        <input className="input" name="date" type="date" value={form.date} onChange={change} required/>
        <input className="input" name="time" type="time" value={form.time} onChange={change} required/>
      </div>
      <div className="grid grid-2">
        <input className="input" name="latitude" placeholder="Latitude" value={form.latitude} onChange={change} required/>
        <input className="input" name="longitude" placeholder="Longitude" value={form.longitude} onChange={change} required/>
      </div>
      <input className="input" name="radius" type="number" placeholder="Radius meters (default 100)" value={form.radius} onChange={change} />
      <button className="button" type="submit">Create Event</button>
    </form>
  );
}
