import { useMemo, useState } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, Bell, BrainCircuit, ChevronDown, CircleHelp, Command, LayoutDashboard, LineChart, Search, Settings2, ShieldCheck, Sparkles, Star, WalletCards } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { isSupabaseConfigured } from './lib/supabase'

const marketData = [
  { time: '09:15', value: 24120 }, { time: '10:00', value: 24165 }, { time: '10:45', value: 24142 },
  { time: '11:30', value: 24210 }, { time: '12:15', value: 24188 }, { time: '13:00', value: 24254 },
  { time: '13:45', value: 24230 }, { time: '14:30', value: 24305 }, { time: '15:30', value: 24342 },
]
const watchlist = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: '1, outer', change: '+1.24%', positive: true },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: '3,842.10', change: '+0.86%', positive: true },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', price: '1,742.65', change: '-0.32%', positive: false },
  { symbol: 'INFY', name: 'Infosys Limited', price: '1,956.40', change: '+1.08%', positive: true },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', price: '1,298.75', change: '+0.54%', positive: true },
]
const formatINR = (v: string) => v === '1, outer' ? '1,284.50' : v

export default function App() {
  const [active, setActive] = useState('Overview')
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState('1D')
  const [saved, setSaved] = useState<string[]>(['RELIANCE', 'TCS'])
  const filtered = useMemo(() => watchlist.filter(s => (s.symbol + s.name).toLowerCase().includes(query.toLowerCase())), [query])
  const nav = [
    { label: 'Overview', icon: LayoutDashboard }, { label: 'Market Analysis', icon: LineChart },
    { label: 'AI Research', icon: BrainCircuit }, { label: 'My Portfolio', icon: WalletCards },
  ]
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Activity size={19}/></div><div><b>MarketMind<span> AI</span></b><small>INTELLIGENCE TERMINAL</small></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.label} className={active === item.label ? 'nav-item active' : 'nav-item'} onClick={() => setActive(item.label)}><item.icon size={17}/>{item.label}{item.label === 'AI Research' && <span className="nav-new">NEW</span>}</button>)}</nav>
      <div className="workspace-label watch-label">YOUR WORKSPACE</div>
      <button className="nav-item"><Star size={17}/>Watchlists</button>
      <button className="nav-item"><Bell size={17}/>Price Alerts</button>
      <div className="sidebar-bottom"><div className="secure-card"><ShieldCheck size={17}/><div><b>Read-only mode</b><small>Trading is disabled</small></div></div><div className="profile"><div className="avatar">SD</div><div><b>MarketMind User</b><small>Personal workspace</small></div><Settings2 size={17}/></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div><div className="top-actions"><div className="market-status"><i/> Market session ended</div><button className="icon-button"><CircleHelp size={18}/></button><button className="icon-button"><Bell size={18}/></button><div className="avatar small">SD</div></div></header>
      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> YOUR MARKET COMMAND CENTER</div><h1>Market overview</h1><p className="muted">A clearer view of the Indian markets, all in one place.</p></div><button className="date-button">Today, 27 Dec 2026 <ChevronDown size={15}/></button></section>
        <section className="market-strip">
          <div className="market-index"><div className="index-top"><span>NIFTY 50</span><span className="live-dot"/> <small>INDEX</small></div><b>24,342.80</b><div className="positive"><ArrowUpRight size={14}/> 124.65 (0.51%)</div></div>
          <div className="market-index"><div className="index-top"><span>SENSEX</span><small>INDEX</small></div><b>78,512.30</b><div className="positive"><ArrowUpRight size={14}/> 386.20 (0.49%)</div></div>
          <div className="market-index"><div className="index-top"><span>BANK NIFTY</span><small>INDEX</small></div><b>55,284.15</b><div className="negative"><ArrowDownRight size={14}/> 82.40 (0.15%)</div></div>
          <div className="market-index"><div className="index-top"><span>INDIA VIX</span><small>VOLATILITY</small></div><b>13.82</b><div className="positive"><ArrowDownRight size={14}/> 0.34 (2.40%)</div></div>
        </section>
        <section className="grid-main">
          <div className="panel chart-panel"><div className="panel-heading"><div><div className="panel-kicker">MARKET PERFORMANCE</div><h2>NIFTY 50 <span className="positive tiny">+0.51%</span></h2></div><div className="periods">{['1D','1W','1M','3M','1Y','ALL'].map(p=><button key={p} className={period===p?'selected':''} onClick={()=>setPeriod(p)}>{p}</button>)}</div></div><div className="chart-value">24,342.80 <span className="positive">+124.65 today</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={marketData}><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#54d6a0" stopOpacity={0.2}/><stop offset="95%" stopColor="#54d6a0" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#202b3d" vertical={false}/><XAxis dataKey="time" tick={{fill:'#75839a',fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:'#111b2b',border:'1px solid #29364b',borderRadius:10,color:'#fff'}}/><Area type="monotone" dataKey="value" stroke="#54d6a0" strokeWidth={2.5} fill="url(#chartFill)" /></AreaChart></ResponsiveContainer></div><div className="chart-foot"><span><i className="legend-dot"/> NIFTY 50</span><span>Illustrative preview data · Not a live feed</span></div></div>
          <div className="panel ai-panel"><div className="ai-icon"><BrainCircuit size={20}/></div><div className="panel-kicker">MARKETMIND INTELLIGENCE</div><h2>Research with<br/>more perspective.</h2><p>Ask questions, explore market trends, and turn complex signals into understandable research.</p><div className="prompt-sample">“What sectors are showing relative strength this week?”</div><button className="primary-button" onClick={()=>setActive('AI Research')}>Explore AI Research <span>→</span></button><small className="ai-note"><ShieldCheck size={13}/> Research assistance, not investment advice</small></div>
        </section>
        <section className="panel watch-panel"><div className="watch-heading"><div><div className="panel-kicker">KEEP AN EYE ON THE MARKET</div><h2>Watchlist <span className="count">{filtered.length}</span></h2></div><div className="watch-tools"><div className="search-box"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search stocks"/></div><button className="outline-button">View all <span>→</span></button></div></div><div className="table-head"><span>COMPANY</span><span>PRICE (₹)</span><span>CHANGE</span><span>WATCH</span></div>{filtered.map(s=><div className="stock-row" key={s.symbol}><div className="company"><div className="stock-logo">{s.symbol.slice(0,1)}</div><div><b>{s.symbol}</b><small>{s.name}</small></div></div><b className="stock-price">₹{formatINR(s.price)}</b><span className={s.positive?'positive':'negative'}>{s.change}</span><button className={saved.includes(s.symbol)?'star-button saved':'star-button'} onClick={()=>setSaved(old=>old.includes(s.symbol)?old.filter(x=>x!==s.symbol):[...old,s.symbol])}><Star size={17} fill={saved.includes(s.symbol)?'currentColor':'none'}/></button></div>)}</section>
        <footer><span>© 2026 MarketMind AI <i/> Built for thoughtful market research.</span><span className={isSupabaseConfigured?'configured':'not-configured'}><i/>{isSupabaseConfigured?'Supabase connected':'Supabase setup required'}</span></footer>
      </div>
    </main>
  </div>
}