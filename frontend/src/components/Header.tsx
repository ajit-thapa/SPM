import { Bell, LogOut, Search, SunMoon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
export function Header() {
  const { currentUserName } = useAppContext();
  const { signOut } = useAuth();
  return <header className="topbar"><label className="searchbox"><Search size={18} /><input placeholder="Search projects, tasks, owners" /></label><div className="topbar-actions"><button className="icon-button" type="button" aria-label="Toggle theme"><SunMoon size={18} /></button><button className="icon-button" type="button" aria-label="Notifications"><Bell size={18} /></button><button className="icon-button" type="button" aria-label="Sign out" onClick={() => void signOut()}><LogOut size={18} /></button><div className="user-chip"><span className="avatar">AT</span><div><strong>{currentUserName}</strong><small>owner</small></div></div></div></header>;
}
