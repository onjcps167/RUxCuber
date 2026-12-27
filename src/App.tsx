import { useEffect, useState } from 'react'
import { Crown, Timer, Trophy, Settings, BookOpen, Swords, Home, Share2, Menu, X, Sparkles, Users, ShieldCheck, ChevronRight, Zap } from 'lucide-react'

type Page = 'Home' | 'Timer' | 'VS' | 'Tournament' | 'Method' | 'Setting'
const pages: {name: Page; icon: typeof Home; note: string}[] = [
  {name:'Home',icon:Home,note:'Your speedcubing hub'},
  {name:'Timer',icon:Timer,note:'CXT · Solo timer'},
  {name:'VS',icon:Swords,note:'Live 1v1 matches'},
  {name:'Tournament',icon:Trophy,note:'Community tournaments'},
  {name:'Method',icon:BookOpen,note:'Learn and explore methods'},
  {name:'Setting',icon:Settings,note:'Your RU experience'},
]

export default function App() {
  const [page,setPage] = useState<Page>('Home')
  const [lite,setLite] = useState(false)
  const [drawer,setDrawer] = useState(false)
  const [installPrompt,setInstallPrompt] = useState<any>(null)
  const [notice,setNotice] = useState('')
  useEffect(()=>{
    document.documentElement.dataset.lite = String(lite)
    const handler=(e:Event)=>{e.preventDefault();setInstallPrompt(e)}
    window.addEventListener('beforeinstallprompt',handler)
    return ()=>window.removeEventListener('beforeinstallprompt',handler)
  },[lite])
  const share = async()=>{
    const data={title:'RUxCuber',text:'Join me on RUxCuber — an independent speedcubing community.',url:location.href}
    try { if(navigator.share) await navigator.share(data); else {await navigator.clipboard.writeText(location.href);setNotice('Link copied to clipboard.')} } catch { /* share sheet dismissed */ }
  }
  const install=async()=>{if(!installPrompt){setNotice('To install: use your browser menu and choose “Install app” or “Add to Home Screen”.');return} await installPrompt.prompt();setInstallPrompt(null)}
  const select=(p:Page)=>{setPage(p);setDrawer(false)}
  return <div className="app-shell">
    <div className="ambient fog fog-a"/><div className="ambient fog fog-b"/><div className="energy energy-left"/><div className="energy energy-right"/>
    <header className="topbar">
      <button className="brand" onClick={()=>select('Home')} aria-label="RUxCuber home">
        <span className="brand-crown"><Crown size={15}/></span><span className="brand-ru">RU</span><span className="brand-x">x</span><span className="brand-cuber">Cuber</span>
      </button>
      <div className="top-actions"><span className="follow-label">FOLLOW US</span><a href="https://tiktok.me/group/ZSp3www8P/" target="_blank" rel="noreferrer">TikTok</a><a href="https://discord.gg/FYWwjYD3pV" target="_blank" rel="noreferrer">Discord</a><button className="icon-button" onClick={share} aria-label="Share RUxCuber"><Share2 size={17}/></button><button className="menu-button" onClick={()=>setDrawer(!drawer)} aria-label="Open navigation">{drawer?<X/>:<Menu/>}</button></div>
    </header>
    {drawer && <><div className="scrim" onClick={()=>setDrawer(false)}/><aside className="drawer"><div className="drawer-head">NAVIGATION <button onClick={()=>setDrawer(false)}><X size={18}/></button></div>{pages.filter(p=>p.name!=='VS'&&p.name!=='Tournament').map(p=><button className={page===p.name?'nav-item active':'nav-item'} key={p.name} onClick={()=>select(p.name)}><p.icon size={18}/>{p.name}<ChevronRight size={15}/></button>)}</aside></>}
    <main className="main-content">
      {page==='Home'?<HomePage onSelect={select} onInstall={install} installReady={!!installPrompt}/>:<PageShell page={page} onHome={()=>select('Home')}/>}
    </main>
    <footer><span>RUxCuber (RU) is an independent speedcubing platform by Oniru Petniehnic utilizing official Google and WCA OAuth authentication.</span><div><button onClick={()=>setLite(!lite)} className="lite-toggle"><span className={lite?'switch on':'switch'}/>{lite?'Lite animation ON':'Lite animation OFF'}</button><span>© {new Date().getFullYear()} RUxCuber</span></div></footer>
    {notice && <div className="toast" role="status">{notice}<button onClick={()=>setNotice('')}>Dismiss</button></div>}
  </div>
}

function HomePage({onSelect,onInstall,installReady}:{onSelect:(p:Page)=>void;onInstall:()=>void;installReady:boolean}) {
  return <div className="home">
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> THE NEXT MOVE STARTS HERE</div><h1>Speedcubing.<br/><em>Without limits.</em></h1><p className="hero-sub">Train your method. Chase your best. Meet the community.</p><div className="hero-cta"><button className="primary-button" onClick={()=>onSelect('Timer')}><Timer size={18}/> OPEN TIMER</button><button className="secondary-button" onClick={onInstall}>{installReady?'INSTALL RU':'ADD TO DEVICE'} <ChevronRight size={16}/></button></div><div className="trust-line"><ShieldCheck size={15}/> REAL PEOPLE. REAL SOLVES. ONE COMMUNITY.</div></div>
      <div className="cube-stage"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="gold-cube"><div className="cube-face front">{Array.from({length:9},(_,i)=><i key={i}/>)}</div><div className="cube-face side">{Array.from({length:9},(_,i)=><i key={i}/>)}</div><div className="cube-face top">{Array.from({length:9},(_,i)=><i key={i}/>)}</div></div><div className="cube-caption"><span>RU</span> / MAKE YOUR MOVE</div></div>
    </section>
    <section className="profile-panel"><div className="avatar"><Users size={24}/></div><div className="profile-info"><span className="muted-label">YOUR CUBER PROFILE</span><strong>Welcome, Cuber</strong><span className="profile-meta">Sign in to create your profile · WCA status: Not linked</span></div><div className="rank-pill">UNRATED</div></section>
    <section className="action-grid">
      <ActionCard icon={Timer} title="TIMER" sub="Practice your next PB" tag="CXT" onClick={()=>onSelect('Timer')}/>
      <ActionCard icon={Trophy} title="TOURNAMENT" sub="Compete with real cubers" tag="10 PLAYER" onClick={()=>onSelect('Tournament')}/>
      <ActionCard icon={Settings} title="SETTING" sub="Tune your RU experience" tag="PERSONALIZE" onClick={()=>onSelect('Setting')}/>
    </section>
    <section className="community-strip"><div className="strip-icon"><Zap size={20}/></div><div><strong>Built for the cubing community.</strong><p>Independent. Competitive. Community-powered.</p></div><button onClick={()=>onSelect('VS')}>EXPLORE VS <ChevronRight size={16}/></button></section>
    <div className="sponsor-placeholder"><span className="muted-label">COMMUNITY SUPPORT</span><span>Sponsor showcase will appear here when the founder adds a sponsor.</span></div>
  </div>
}
function ActionCard({icon:Icon,title,sub,tag,onClick}:{icon:typeof Timer;title:string;sub:string;tag:string;onClick:()=>void}) {
  return <button className="action-card" onClick={onClick}><div className="card-top"><span className="action-icon"><Icon size={21}/></span><span className="card-tag">{tag}</span></div><strong>{title}</strong><span className="card-sub">{sub}</span><span className="card-arrow"><ChevronRight size={18}/></span></button>
}
function PageShell({page,onHome}:{page:Page;onHome:()=>void}) {
  const details:Record<Page,{icon:typeof Timer;title:string;description:string;status:string}> = {
    Timer:{icon:Timer,title:'CXT · Solo Timer',description:'A precision-first practice timer with random-state 3×3 scrambles.',status:'Phase 3 · Not implemented yet'},
    VS:{icon:Swords,title:'Live 1v1',description:'Challenge another real cuber in a server-authoritative match.',status:'Phase 5 · Requires Supabase and realtime match server'},
    Tournament:{icon:Trophy,title:'Tournament',description:'Ten real players. Double elimination. One champion.',status:'Phase 6 · Requires backend and development testing'},
    Method:{icon:BookOpen,title:'Method Lab',description:'Explore Cross, F2L, OLL, PLL, CMLL, LSE and ZBLL case training.',status:'Phase 4 · Algorithm licensing and simulator tests required'},
    Setting:{icon:Settings,title:'Settings',description:'Profile, timer, cube, theme, privacy and accessibility preferences.',status:'Phase 1 shell · Account settings arrive in Phase 2'},
    Home:{icon:Home,title:'Home',description:'Your speedcubing hub.',status:'Ready'},
  }
  const d=details[page], Icon=d.icon
  return <section className="coming-panel"><button className="back-link" onClick={onHome}><Home size={15}/> BACK TO HOME</button><div className="coming-icon"><Icon size={30}/></div><div className="eyebrow">RUxCUBER / {page.toUpperCase()}</div><h1>{d.title}</h1><p>{d.description}</p><div className="phase-status"><span className="status-dot"/>{d.status}</div><div className="empty-state"><Crown size={21}/><strong>No placeholder opponents or fake records.</strong><span>This section will show real data when its backend phase is complete.</span></div></section>
}
