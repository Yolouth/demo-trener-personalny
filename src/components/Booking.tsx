import {useEffect,useState,useRef,useMemo,type FormEvent} from 'react';
import {CalendarDays,Clock3,Check,CheckCircle2,ChevronLeft,ChevronRight,ShieldCheck,Dumbbell} from 'lucide-react';
import {useStudio,showBooking,money,nextDays,dayOfWeek,isTaken,slotIsPast,makeBooking,prettyDate} from '../lib/storage';
import {validEmail,validPhone} from '../lib/validation';
import type {Booking as BookingRecord} from '../data/studio';
const dayLabels=['ND','PON','WT','ŚR','CZW','PT','SOB'];
const blank={name:'',phone:'',email:'',goal:''};
type Field=keyof typeof blank;

function DateStrip({days, date, isAvailable, onSelect}:{
  days:string[];
  date:string;
  isAvailable:(day:string)=>boolean;
  onSelect:(day:string)=>void;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{x:number;y:number} | null>(null);
  const [edges, setEdges] = useState({start:true, end:true});

  useEffect(()=>{
    const row = strip.current;
    if (!row) return;

    const updateEdges = () => {
      const start = row.scrollLeft < 1;
      const end = row.scrollWidth - row.clientWidth - row.scrollLeft < 1;
      setEdges(previous=>previous.start === start && previous.end === end ? previous : {start, end});
    };

    const observer = new ResizeObserver(updateEdges);
    observer.observe(row);
    row.addEventListener('scroll', updateEdges, {passive:true});
    updateEdges();
    return ()=>{
      observer.disconnect();
      row.removeEventListener('scroll', updateEdges);
    };
  },[days.length]);

  function move(direction:-1|1) {
    if (direction === -1 ? edges.start : edges.end) return;
    const row = strip.current;
    row?.scrollBy({left:direction * row.clientWidth});
  }

  return (
    <section className="booking-step">
      <div className="step-heading">
        <h2><span>02</span> Wybierz dzień</h2>
        <div className="strip-controls">
          <button type="button" onClick={()=>move(-1)} aria-label="Poprzednie dni" aria-controls="booking-dates" aria-disabled={edges.start}><ChevronLeft size={19}/></button>
          <button type="button" onClick={()=>move(1)} aria-label="Następne dni" aria-controls="booking-dates" aria-disabled={edges.end}><ChevronRight size={19}/></button>
        </div>
      </div>
      <p className="muted">Najbliższe 14 dni · czas polski</p>
      <div id="booking-dates" className="date-strip" ref={strip} role="group" aria-label="Dostępne dni"
        onTouchStart={event=>{
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? {x:touch.clientX, y:touch.clientY} : null;
        }}
        onTouchCancel={()=>{touchStart.current = null}}
        onTouchEnd={event=>{
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}>
        {days.map(day=>{
          const free = isAvailable(day);
          const selected = date === day;
          return (
            <button key={day} type="button" disabled={!free} aria-pressed={selected}
              aria-label={prettyDate(day)+(free?' — dostępny':' — niedostępny')}
              className={'date-card '+(selected?'selected':'')} onClick={()=>onSelect(day)}>
              <span>{dayLabels[dayOfWeek(day)]}</span>
              <strong>{day.slice(8,10)}.{day.slice(5,7)}</strong>
              <i className={free?'available-dot':'unavailable-dot'}/>
            </button>
          );
        })}
      </div>
      <div className="legend">
        <span><i className="available-dot"/> Dostępny</span>
        <span><i className="unavailable-dot"/> Niedostępny</span>
      </div>
    </section>
  );
}

export default function Booking(){const data=useStudio();const {studioInfo:studio}=data;const packages=useMemo(()=>data.packages.filter(showBooking),[data.packages]);const [pkgId,setPkgId]=useState('');const [days,setDays]=useState<string[]>([]);const [date,setDate]=useState('');const [time,setTime]=useState('');const [form,setForm]=useState(blank);const [errors,setErrors]=useState<Partial<Record<Field|'selection'|'general',string>>>({});const [confirmed,setConfirmed]=useState<BookingRecord|null>(null);const feedback=useRef<HTMLDivElement>(null);const available=(d:string,t:string)=>!studio.closedDays.includes(dayOfWeek(d))&&!isTaken(data,d,t)&&!slotIsPast(d,t);const pkg=packages.find(p=>p.id===pkgId);const availableDay=(d:string)=>studio.slots.some(t=>available(d,t));
useEffect(()=>{setDays(nextDays());const requested=new URLSearchParams(location.search).get('pakiet');setPkgId(requested||'konsultacja');const timer=window.setInterval(()=>setDays(nextDays()),30000);return()=>clearInterval(timer)},[]);
useEffect(()=>{setPkgId(prev=>packages.some(p=>p.id===prev)?prev:packages[0]?.id??'');},[packages]);
useEffect(()=>{if(days.length&&(!date||!days.includes(date)||!availableDay(date))){setDate(days.find(availableDay)||'');setTime('');}else if(date&&time&&!available(date,time))setTime('');},[data,days,date,time]);
function field(key:Field,value:string){setForm(prev=>({...prev,[key]:value}));setErrors(prev=>({...prev,[key]:undefined,general:undefined}));}
function submit(e:FormEvent){e.preventDefault();const next:typeof errors={};if(!pkg||!date||!time||!available(date,time))next.selection='Wybierz dostępną formę współpracy, dzień i godzinę.';if(form.name.trim().length<3||form.name.trim().split(/\s+/).length<2)next.name='Wpisz imię i nazwisko.';if(!validPhone(form.phone))next.phone='Wpisz prawidłowy numer telefonu (9–15 cyfr).';if(!validEmail(form.email))next.email='Wpisz prawidłowy adres e-mail.';if(form.goal.trim().length<5)next.goal='Opisz krótko swój cel (minimum 5 znaków).';setErrors(next);if(Object.keys(next).length){feedback.current?.focus();return;}try{setConfirmed(makeBooking({packageId:pkgId,date,time,name:form.name.trim(),phone:form.phone.trim(),email:form.email.trim(),goal:form.goal.trim()}));}catch(e){setErrors({general:e instanceof Error?e.message:'Nie udało się zapisać rezerwacji.'});feedback.current?.focus();}}
useEffect(()=>{if(confirmed)feedback.current?.focus()},[confirmed]);
return <section className="section booking-page"><div className="shell"><a className="back-link" href="/">Strona główna</a><div className="page-heading"><div><div className="kicker"><span/> ZACZNIJ DZIAŁAĆ</div><h1>Umów trening<br/>lub konsultację<span className="red">.</span></h1><p>Wybierz formę współpracy i dogodny termin. Spotkajmy się na treningu.</p></div><span className="hours-badge"><Clock3 size={18}/> {studio.hours.some(h=>h.time!=='Nieczynne')?studio.hours.filter(h=>h.time!=='Nieczynne').map(h=>h.days).join(', ')+' · 06:00–21:00':'Brak dostępnych dni pracy'}</span></div>{confirmed?<div className="confirmation" ref={feedback} tabIndex={-1}><CheckCircle2 size={52}/><div className="kicker">TERMIN ZAPISANY</div><h2>Twój trening jest zarezerwowany!</h2><p>{confirmed.name}, zapisaliśmy Twój termin.</p><div className="reference"><span>KOD REZERWACJI</span><strong>{confirmed.id}</strong></div><p><b>{confirmed.packageName}</b> · {prettyDate(confirmed.date)}, godz. {confirmed.time} · {money(confirmed.price)}</p><p className="muted">{studio.demo?'To rezerwacja demonstracyjna, zapisana wyłącznie w tej przeglądarce. Nie wysłano wiadomości ani nie pobrano płatności.':'Rezerwacja zapisana lokalnie. Skontaktuj się z trenerem, aby uzgodnić szczegóły.'}</p><div className="hero-actions"><button className="btn primary" onClick={()=>{setConfirmed(null);setTime('');setForm(blank)}}>UMÓW KOLEJNY TERMIN</button><a className="btn outline" href="/">WRÓĆ NA STRONĘ GŁÓWNĄ</a></div></div>:<div className="booking-grid"><div className="booking-main"><section className="booking-step"><h2><span>01</span> Wybierz formę współpracy</h2>{!packages.length&&<p className="muted">Obecnie nie ma dostępnych pakietów. Skontaktuj się z trenerem.</p>}<div className="package-options" role="group" aria-label="Forma współpracy">{packages.map(p=><button type="button" key={p.id} aria-pressed={pkgId===p.id} className={'package-option '+(pkgId===p.id?'selected':'')} onClick={()=>{setPkgId(p.id);setErrors({})}}><span className="radio-mark">{pkgId===p.id&&<Check size={14}/>}</span><span><strong>{p.name}</strong><small>{p.description}</small></span><b>{money(p.price)}</b></button>)}</div></section><DateStrip days={days} date={date} isAvailable={availableDay} onSelect={day=>{setDate(day);setTime('');setErrors({})}}/><section className="booking-step"><h2><span>03</span> Wybierz godzinę</h2><p className="muted">{date?prettyDate(date):'Brak dostępnych dni'}</p><div className="slot-grid" role="group" aria-label="Dostępne godziny">{studio.slots.map(t=><button key={t} type="button" disabled={!date||!available(date,t)} aria-pressed={time===t} className={'slot '+(time===t?'selected':'')} onClick={()=>{setTime(t);setErrors({})}}>{t}</button>)}</div><p className="muted small">Przekreślone godziny są zajęte lub niedostępne.</p></section></div><aside className="booking-summary"><div className="summary-top"><div className="kicker"><span/> TWÓJ TERMIN</div><h2>Podsumowanie</h2><dl><div><dt><Dumbbell size={18}/> Forma współpracy</dt><dd>{pkg?.name||'Nie wybrano'}</dd></div><div><dt><CalendarDays size={18}/> Dzień</dt><dd>{date?prettyDate(date):'Nie wybrano'}</dd></div><div><dt><Clock3 size={18}/> Godzina</dt><dd>{time||'Nie wybrano'}</dd></div></dl><div className="summary-price"><span>Cena pakietu</span><strong>{pkg?money(pkg.price):'—'} <small>PLN</small></strong></div></div><form noValidate onSubmit={submit} className="booking-form"><h3>Twoje dane</h3><div ref={feedback} tabIndex={-1} className="form-feedback" aria-live="polite">{(errors.selection||errors.general)&&<p className="error">{errors.selection||errors.general}</p>}{Object.keys(errors).some(k=>['name','email','phone','goal'].includes(k))&&<p className="error">Sprawdź zaznaczone pola.</p>}</div>{([{key:'name',label:'Imię i nazwisko',placeholder:'np. Jan Kowalski',type:'text',auto:'name'},{key:'phone',label:'Telefon / WhatsApp',placeholder:'np. +48 123 456 789',type:'tel',auto:'tel'},{key:'email',label:'E-mail',placeholder:'np. jan@przyklad.pl',type:'email',auto:'email'},{key:'goal',label:'Twój cel',placeholder:'np. redukcja, budowa masy, nauka techniki',type:'textarea',auto:'off'}] as const).map(f=><label className="field" key={f.key} htmlFor={'booking-'+f.key}>{f.label} <span className="red">*</span>{f.type==='textarea'?<textarea id={'booking-'+f.key} rows={3} required value={form[f.key]} placeholder={f.placeholder} onChange={e=>field(f.key,e.target.value)} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?'error-'+f.key:undefined}/>:<input id={'booking-'+f.key} type={f.type} autoComplete={f.auto} required value={form[f.key]} placeholder={f.placeholder} onChange={e=>field(f.key,e.target.value)} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?'error-'+f.key:undefined}/>} {errors[f.key]&&<span className="error" id={'error-'+f.key}>{errors[f.key]}</span>}</label>)}<button type="submit" className="btn primary full">POTWIERDŹ TERMIN TRENINGU</button><p className="privacy-note"><ShieldCheck size={17}/> {studio.demo?'Wersja demonstracyjna: użyj fikcyjnych danych. Zapis pozostaje w tej przeglądarce.':'Dane służą do obsługi rezerwacji. Zapis lokalny.'}</p></form></aside></div>}</div></section>}
