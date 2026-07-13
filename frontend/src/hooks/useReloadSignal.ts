import { useState } from 'react';
export function useReloadSignal() { const [reloadToken, setReloadToken] = useState(0); const reloadView = () => setReloadToken(prev => prev + 1); return { reloadToken, reloadView }; }
