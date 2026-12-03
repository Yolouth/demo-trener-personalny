import {useEffect,useRef,useState,type FormEvent} from 'react';
import {Users,CalendarDays,Images,Wallet,Settings2,RotateCcw,LogOut,LockKeyhole,Menu,X,ShieldCheck} from 'lucide-react';
import {Logo} from '../Shared';
import {useStudio,resetStudio} from '../../lib/storage';
import {Input,errorText,useConfirm} from './UI';
import Clients from './Clients';
import Appointments from './Appointments';
import {Transformations,Packages} from './Content';
import Settings from './Settings';
const tabs=[{id:'clients',label:'Podopieczni',icon:Users},{id:'appointments',label:'Rezerwacje',icon:CalendarDays},{id:'transformations',label:'Przemiany przed i po',icon:Images},{id:'packages',label:'Cennik i pakiety',icon:Wallet},{id:'settings',label:'Ustawienia strony i grafik',icon:Settings2}] as const;
type Tab=typeof tabs[number]['id'];const AUTH='kinetik.demo.login';
export default function Admin(){const data=useStudio();const {ask,confirmation}=useConfirm();const [logged,setLogged]=useState(false);const [ready,setReady]=useState(false);const [password,setPassword]=useState('');const [error,setError]=useState('');const [tab,setTab]=useState<Tab>('clients');const [selected,setSelected]=useState('');const [mobile,setMobile]=useState(false);
const menuToggle=useRef<HTMLButtonElement>(null);
const menuClose=useRef<HTMLButtonElement>(null);
function closeMenu(){
  setMobile(false);
  menuToggle.current?.focus();
}
const [version,setVersion]=useState(0);const [message,setMessage]=useState('');useEffect(()=>{try{setLogged(sessionStorage.getItem(AUTH)==='1')}catch{}setReady(true)},[]);useEffect(()=>{
  if(!mobile)return;
  menuClose.current?.focus();
  const desktop=window.matchMedia('(min-width: 851px)');
  const resize=()=>{if(desktop.matches)setMobile(false)};
  const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape')closeMenu()};
  window.addEventListener('keydown',onKey);
  desktop.addEventListener('change',resize);
  return ()=>{
    window.removeEventListener('keydown',onKey);
    desktop.removeEventListener('change',resize);
  };
},[mobile]);
function login(){try{sessionStorage.setItem(AUTH,'1')}catch{}setLogged(true);setError('');setPassword('')}function submit(e:FormEvent){e.preventDefault();if(password==='trener123')login();else setError('Nieprawidłowe hasło. Użyj hasła demonstracyjnego.')}function logout(){try{sessionStorage.removeItem(AUTH)}catch{}setLogged(false);setTab('clients');setSelected('');setMobile(false);setMessage('')}function selectTab(t:Tab){setTab(t);setSelected('');if(mobile)closeMenu();setMessage('')}function restore(){ask('Przywrócić dane demo? Wszystkie lokalne zmiany, nowe rezerwacje, notatki i pomiary zostaną usunięte.',()=>{try{resetStudio();setVersion(v=>v+1);setTab('clients');setSelected('');setError('');setMessage('Przywrócono dane demonstracyjne.')}catch(e){setError(errorText(e))}})}if(!ready)return <div className="a-login overflow-x-hidden min-w-0 max-w-full"><p>Wczytywanie panelu…</p></div>;if(!logged)return <div className="a-login overflow-x-hidden min-w-0 max-w-full"><div className="a-login-card"><Logo/><div className="a-login-icon"><LockKeyhole size={27}/></div><div className="kicker"><span/> STREFA TRENERA</div><h1>Panel właściciela<em>.</em></h1><p className="muted">Zaloguj się, aby zarządzać współpracą i stroną KINETIK.</p><form className="a-form" noValidate onSubmit={submit}><Input label="Hasło" value={password} onChange={setPassword} type="password" placeholder="Wpisz hasło"/>{error&&<p className="a-error" role="alert">{error}</p>}<button className="a-btn a-primary" type="submit">Zaloguj się</button><button className="a-btn" type="button" onClick={login}>Szybkie logowanie demo</button></form><div className="a-demo-hint"><ShieldCheck size={21}/><div><b>Hasło demo: trener123</b><p>To demonstracyjne logowanie, nie zabezpieczenie prawdziwych danych. Używaj wyłącznie danych fikcyjnych.</p></div></div><a href="/" className="a-back">Wróć do strony głównej</a></div></div>;return <div className="a-shell overflow-x-hidden min-w-0 max-w-full">{confirmation}{mobile&&<button className="a-overlay" aria-label="Zamknij nawigację" tabIndex={-1} onClick={closeMenu}/>}<aside id="admin-menu" className={'a-sidebar '+(mobile?'open':'')}><div className="a-brand"><Logo/><button className="a-icon a-mobile" ref={menuClose} onClick={closeMenu} aria-label="Zamknij menu"><X/></button></div><p className="a-side-label">PANEL WŁAŚCICIELA</p><nav aria-label="Nawigacja panelu">{tabs.map(t=><button key={t.id} aria-current={tab===t.id?'page':undefined} className={tab===t.id?'active':''} onClick={()=>selectTab(t.id)}><t.icon size={20}/><span>{t.label}</span></button>)}</nav><div className="a-side-bottom"><span className="a-local"><i/> Dane demonstracyjne</span><a href="/" target="_blank" rel="noreferrer">Zobacz stronę na żywo</a><button className="a-btn" onClick={logout}><LogOut size={17}/> Wyloguj się</button></div></aside><div className="a-workspace"><header className="a-topbar"><div className="a-top-title"><button className="a-icon a-mobile" ref={menuToggle} aria-label={mobile?'Zamknij menu':'Otwórz menu'} aria-controls="admin-menu" aria-expanded={mobile} onClick={()=>setMobile(!mobile)}><Menu/></button><div><small>STREFA TRENERA</small><b>{data.trainerProfile.name}</b></div></div><div className="a-top-actions"><a className="a-btn a-live" href="/" target="_blank" rel="noreferrer">Zobacz stronę na żywo</a><button className="a-btn" onClick={restore}><RotateCcw size={16}/><span>Przywróć dane demo</span></button></div></header><main id="main" className="a-main" key={version}>{message&&<p className="a-ok" role="status">{message}</p>}{error&&<p className="a-error" role="alert">{error}</p>}{tab==='clients'?<Clients data={data} selected={selected} onSelect={setSelected}/>:tab==='appointments'?<Appointments data={data} onClient={id=>{setTab('clients');setSelected(id)}}/>:tab==='transformations'?<Transformations data={data}/>:tab==='packages'?<Packages data={data}/>:<Settings data={data}/>}<footer className="a-footer">KINETIK — Trening Personalny · Wersja demonstracyjna · Zapis lokalny w tej przeglądarce</footer></main></div></div>}
