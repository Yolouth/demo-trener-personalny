import {useState,type CSSProperties} from 'react';
import {Check,ChevronsLeftRight,Target,ClipboardList,Activity,Dumbbell,Zap} from 'lucide-react';
import {useStudio,money,showHome,showBooking} from '../lib/storage';
import type {Transformation} from '../data/studio';
import {SectionHead,Photo,DemoNote} from './Shared';
function Comparison({item}:{item:Transformation}) {
  const [position,setPosition]=useState(50);
  const split = {'--compare-position': `${position}%`} as CSSProperties;

  return (
    <article className="trans-card">
      <div className="comparison" style={split}>
        <Photo className="compare-photo" src={item.after} alt={'Zdjęcie ilustracyjne po — '+item.name} loading="lazy"/>
        <Photo className="compare-photo compare-before" src={item.before} alt={'Zdjęcie ilustracyjne przed — '+item.name} loading="lazy"/>
        <span className="photo-label before">PRZED</span>
        <span className="photo-label after">PO</span>
        <div className="compare-divider" aria-hidden="true"/>
        <div className="compare-handle" aria-hidden="true"><ChevronsLeftRight size={25}/></div>
        <input type="range" min="0" max="100" step="1" value={position}
          onChange={e=>setPosition(Number(e.target.value))}
          aria-label={'Porównanie przed i po — '+item.name}
          aria-valuetext={`${position}% zdjęcia przed`}
          className="compare-range"/>
      </div>
      <div className="trans-body">
        <div className="trans-meta"><span>{item.category}</span><span>{item.duration}</span></div>
        <h3>{item.name}, {item.age} lat</h3>
        <div className="metrics">{item.metrics.map(m=><span key={m}>{m}</span>)}</div>
        <p>„{item.quote}”</p>
      </div>
    </article>
  );
}
const filters=['Wszystkie','Redukcja','Budowa masy','Rekompozycja'] as const;
export default function Home(){const {studioInfo:studio,trainerProfile,packages,transformations}=useStudio();const [filter,setFilter]=useState<(typeof filters)[number]>('Wszystkie');return <>
<section className="hero"><div className="shell hero-grid"><div className="hero-copy"><div className="kicker"><span/><div className="hero-kicker-text"><span>TRENING PERSONALNY 1 NA 1</span><span><b className="hero-kicker-separator">• </b>PROWADZENIE <b>•</b> REDUKCJA I SIŁA</span></div></div><h1>Bez zgadywania.<br/>Konkretny plan<br/>i <em>realna forma.</em></h1><p className="hero-lead">Zbuduj silniejsze ciało, popraw sylwetkę i trenuj z pewnością. Indywidualny plan, realne wsparcie i progres, który możesz zmierzyć.</p><div className="hero-actions"><a className="btn primary" href="/rezerwacja">ZAREZERWUJ TRENING</a><a className="btn outline" href="#przemiany">ZOBACZ PRZEMIANY</a></div><div className="stats">{studio.stats.map(s=><div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>{studio.demo&&<small className="hero-demo">Przykładowe dane marki demonstracyjnej.</small>}</div><div className="hero-visual"><div className="hero-photo"><Photo src={trainerProfile.portrait} alt="Ilustracyjny portret trenera na siłowni" fetchPriority="high"/><div className="hero-shade"/><div className="image-top"><span className="live-dot"/> {studio.city.toLocaleUpperCase('pl-PL')} / TRENING 1 NA 1</div><div className="image-bottom"><span>01 / KINETIK</span><strong>SIŁA.<br/>KONSEKWENCJA.</strong></div></div><div className="float-badge"><Dumbbell size={25}/><span>Treningi personalne<br/><b>i prowadzenie online</b></span></div><div className="vertical-label">RUCH MA ZNACZENIE / 001</div></div></div></section>
<div className="ticker"><div className="shell ticker-inner"><span><Zap size={19}/> CEL</span><i/> <span>PLAN</span><i/> <span>KONSEKWENCJA</span><i/> <span>PROGRES</span><i/> <span>FORMA</span></div></div>
<section id="przemiany" className="section"><div className="shell"><div className="section-top"><SectionHead kicker="WYNIKI PODOPIECZNYCH" title="Przemiany przed i po" description="Każda droga jest inna. Zobacz przykładowe efekty systematycznej pracy."/><div className="section-index">01 / WYNIKI</div></div><div className="filter-row" aria-label="Filtr przemian">{filters.map(f=><button key={f} type="button" className={'filter '+(filter===f?'selected':'')} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="trans-grid">{transformations.filter(t=>filter==='Wszystkie'||t.category===filter).map(t=><Comparison key={t.id} item={t}/>)}</div>{!transformations.some(t=>filter==='Wszystkie'||t.category===filter)&&<p className="muted">Nie ma jeszcze przemian w tej kategorii.</p>}<DemoNote/></div></section>
<section className="section method"><div className="shell method-grid"><div><SectionHead kicker="JAK PRACUJEMY" title="Nie na wyczucie. Na podstawie danych." description="Skuteczny trening to proces. Od pierwszej rozmowy po kolejne rekordy — wiesz, co robisz i po co."/><a className="text-link" href="/rezerwacja">Zacznij od konsultacji</a><div className="trainer-mini"><Photo src={trainerProfile.portrait} alt="Ilustracyjny portret trenera" loading="lazy"/><div><strong>{trainerProfile.name}</strong><span>Trener personalny KINETIK</span><p>{trainerProfile.bio}</p></div></div></div><div className="steps">{[{icon:Target,title:'Diagnoza i cel',desc:'Rozmawiamy o Twoich potrzebach, doświadczeniu i możliwościach. Ustalamy mierzalny cel.'},{icon:ClipboardList,title:'Twój plan działania',desc:'Dobieram ćwiczenia, obciążenia i częstotliwość do Twojego poziomu i stylu życia.'},{icon:Activity,title:'Kontrola i progres',desc:'Monitorujemy efekty, poprawiamy technikę i modyfikujemy plan, kiedy tego potrzebujesz.'}].map((s,i)=><article key={s.title} className="step"><span className="step-num">0{i+1}</span><s.icon size={30}/><div><h3>{s.title}</h3><p>{s.desc}</p></div></article>)}</div></div></section>
<section className="section" id="cennik"><div className="shell"><SectionHead center kicker="WSPÓŁPRACA I CENNIK" title="Wybierz formę treningu" description="Zacznij od jednej sesji lub postaw na stałe wsparcie. Bez przypadkowych rozwiązań."/><div className="price-grid">{packages.filter(showHome).map((p,i)=><article className={'price-card '+(p.featured?'featured':'')} key={p.id}>{p.featured&&<div className="best"><Zap size={15}/> NAJLEPSZE EFEKTY</div>}<div className="price-number">0{i+1} / WSPÓŁPRACA</div><h3>{p.name}</h3><p className="price-description">{p.description}</p><div className="price"><strong>{money(p.price)}</strong><span>{p.unit}</span></div><ul>{p.features.map(f=><li key={f}><Check size={19}/><span>{f}</span></li>)}</ul>{showBooking(p)?<a href={'/rezerwacja?pakiet='+encodeURIComponent(p.id)} className={'btn '+(p.featured?'primary':'outline')}>{p.cta}</a>:<a href="/kontakt" className="btn outline">Zapytaj o pakiet</a>}</article>)}</div></div></section>
<section className="closing"><div className="shell closing-inner"><div><div className="kicker"><span/> PIERWSZY KROK NALEŻY DO CIEBIE</div><h2>Twoja forma. <em>Twój ruch.</em></h2><p>Nie musisz być w formie, żeby zacząć. Zacznij, żeby ją zbudować.</p></div><a className="btn primary" href="/rezerwacja">UMÓW PIERWSZY TRENING</a></div></section></>}
