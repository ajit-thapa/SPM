import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
export function AuthPage() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const result = mode === 'signin' ? await signIn(email, password) : await signUp(fullName, email, password);
    setMessage(result.error ?? (mode === 'signup' ? 'Account created. Check email confirmation if enabled.' : 'Signed in.'));
    setBusy(false);
  };
  return <div className="screen-center auth-screen"><form className="auth-card" onSubmit={submit}><div><h1>FlowPilot</h1><p>{mode === 'signin' ? 'Sign in to access your projects and tasks.' : 'Create an account to start managing work.'}</p></div>{mode === 'signup' ? <label><span>Full name</span><input value={fullName} onChange={event => setFullName(event.target.value)} required /></label> : null}<label><span>Email</span><input type="email" value={email} onChange={event => setEmail(event.target.value)} required /></label><label><span>Password</span><input type="password" value={password} onChange={event => setPassword(event.target.value)} required /></label>{message ? <div className="notice">{message}</div> : null}<button className="button primary" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}</button><button className="text-button" type="button" onClick={() => setMode(prev => prev === 'signin' ? 'signup' : 'signin')}>{mode === 'signin' ? 'Need an account? Sign up' : 'Already have an account? Sign in'}</button></form></div>;
}
