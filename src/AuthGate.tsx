import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { ArrowRight, BarChart3, ShieldCheck } from 'lucide-react'
import App from './App'
import { isSupabaseConfigured, supabase } from './lib/supabase'

export default function AuthGate() {
  const [session, setSession] = useState<Session | null>(null)
  const [checking, setChecking] = useState(true)
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) { setChecking(false); return }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setChecking(false)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) return
    setBusy(true); setError(''); setMessage('')
    try {
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email, password, options: { data: { display_name: displayName.trim() } },
        })
        if (authError) throw authError
        if (!data.session) setMessage('Account created. Check your email to confirm your address, then sign in.')
        else setMessage('Your account is ready.')
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
        if (authError) throw authError
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed. Please try again.')
    } finally { setBusy(false) }
  }

  if (checking) return <div className="auth-loading">Loading your secure workspace…</div>
  if (session) return <><div className="session-bar"><span><ShieldCheck size={14}/> Signed in as {session.user.email}</span><button onClick={() => supabase?.auth.signOut()}>Sign out</button></div><App /></>
  if (!isSupabaseConfigured) return <div className="auth-screen"><div className="auth-card"><div className="auth-brand"><div className="auth-mark"><BarChart3/></div><div><b>MarketMind <em>AI</em></b><small>INDIAN MARKET INTELLIGENCE</small></div></div><h1>Supabase setup required</h1><p className="auth-subtitle">Add your Supabase project URL and publishable anon key to the local <code>.env</code> file, then restart Vite.</p><div className="setup-code">VITE_SUPABASE_URL=…<br/>VITE_SUPABASE_ANON_KEY=…</div><p className="auth-foot">Use only the browser-safe anon/publishable key here. Never add service-role, broker, or model secrets to VITE_ variables.</p></div></div>

  return <div className="auth-screen"><div className="auth-card"><div className="auth-brand"><div className="auth-mark"><BarChart3/></div><div><b>MarketMind <em>AI</em></b><small>INDIAN MARKET INTELLIGENCE</small></div></div><div className="auth-eyebrow">YOUR PRIVATE RESEARCH WORKSPACE</div><h1>{mode === 'signin' ? 'Welcome back.' : 'Create your account.'}</h1><p className="auth-subtitle">{mode === 'signin' ? 'Sign in to access your watchlists and market research.' : 'Set up a secure workspace for your market research.'}</p><form onSubmit={submit}>{mode === 'signup' && <label>Your name<input autoComplete="name" value={displayName} onChange={e=>setDisplayName(e.target.value)} required placeholder="Display name"/></label>}<label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label><label>Password<input type="password" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} minLength={8} value={password} onChange={e=>setPassword(e.target.value)} required placeholder="At least 8 characters"/></label><button className="auth-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight size={16}/></button></form>{error && <p className="auth-error" role="alert">{error}</p>}{message && <p className="auth-message" role="status">{message}</p>}<div className="auth-switch">{mode === 'signin' ? 'New to MarketMind AI?' : 'Already have an account?'} <button onClick={()=>{setMode(mode === 'signin' ? 'signup' : 'signin');setError('');setMessage('')}}>{mode === 'signin' ? 'Create account' : 'Sign in'}</button></div><div className="auth-foot"><ShieldCheck size={13}/> Protected by Supabase Auth · Your data stays scoped to your account.</div></div></div>
}
