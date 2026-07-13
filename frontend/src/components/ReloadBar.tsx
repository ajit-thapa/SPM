import { RefreshCw } from 'lucide-react';
export function ReloadBar({ onReload }: { onReload: () => void }) { return <div className="status-line"><span className="small-chip">Live workspace</span><button className="button ghost" type="button" onClick={onReload}><RefreshCw size={16} /> Reload view</button></div>; }
