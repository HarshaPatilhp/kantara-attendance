import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle(){
  const [theme, setTheme] = useState('light');
  useEffect(()=>{
    const saved = localStorage.getItem('theme');
    const pref = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark':'light';
    const t = saved || pref;
    setTheme(t);
    document.documentElement.setAttribute('data-theme', t);
  },[]);
  const toggle = ()=>{
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };
  return (
    <button className="button ghost" onClick={toggle} aria-label="Toggle theme">
      {theme==='dark' ? <Sun size={18}/> : <Moon size={18}/>}
      <span className="small">{theme==='dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
