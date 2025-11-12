import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

export default function Login(){
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e)=>{
    e.preventDefault();
    setError('');
    try{
      await login(email, password);
      nav('/', { replace:true });
    }catch(err){
      setError('Login failed');
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="brand"><span className="badge">Kantara</span> BMSIT Attendance</div>
        <ThemeToggle />
      </div>
      <div className="grid" style={{maxWidth:480, margin:'40px auto'}}>
        <div className="card kantara-border pattern">
          <div className="section-title">Sign in</div>
          <div className="sep" />
          <form onSubmit={submit} className="grid" style={{gap:12}}>
            <input className="input" type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
            <input className="input" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
            <button className="button" type="submit">Sign in</button>
            {error ? <div className="small" style={{color:'crimson'}}>{error}</div> : null}
            <div className="small">Demo: admin@bmsit.in, staff@bmsit.in, student@bmsit.in</div>
          </form>
        </div>
      </div>
    </div>
  );
}
