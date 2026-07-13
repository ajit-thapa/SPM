import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
export function useRealtimeData(onRefresh: () => void) {
  useEffect(() => {
    const channel = supabase.channel('flowpilot-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, onRefresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, onRefresh)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [onRefresh]);
}
