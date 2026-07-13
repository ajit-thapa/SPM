import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { AuthGate } from './components/AuthGate';
export function App() {
  return <AuthGate><div className="app-shell"><Sidebar /><Header /><main className="main-panel"><Routes><Route path="/" element={<DashboardPage />} /></Routes></main></div></AuthGate>;
}
