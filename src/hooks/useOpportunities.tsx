import { useEffect, useState } from 'react';
import { supabase } from '@/lib/integrations/supabase/client';
import { OPPORTUNITIES_DATA } from '@/data/opportunities';

export type Opportunity = (typeof OPPORTUNITIES_DATA)[number] & {
  posted_by?: string | null;
  posted_by_name?: string | null;
  is_community?: boolean;
  start_date?: string;
};

// The generated Supabase types don't include the opportunities table yet
const db = supabase as any;

const withPosterNames = async (rows: any[]): Promise<Opportunity[]> => {
  const ids = [...new Set(rows.map((r) => r.posted_by).filter(Boolean))];
  let names: Record<string, string> = {};
  if (ids.length) {
    const { data } = await db.from('profiles').select('id, full_name').in('id', ids);
    names = Object.fromEntries((data || []).map((p: any) => [p.id, p.full_name]));
  }
  return rows.map((r) => ({
    ...r,
    requirements: r.requirements || [],
    benefits: r.benefits || [],
    tags: r.tags || [],
    views_count: r.views_count || 0,
    posted_by_name: names[r.posted_by] || null,
    is_community: true,
  }));
};

export const useOpportunities = () => {
  const [posted, setPosted] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await db
        .from('opportunities')
        .select('*')
        .eq('status', 'approved')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      if (error) console.error('Error loading posted opportunities:', error);
      const rows = data ? await withPosterNames(data) : [];
      if (active) {
        setPosted(rows);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { opportunities: [...posted, ...(OPPORTUNITIES_DATA as Opportunity[])], loading };
};

export const useOpportunity = (id?: string) => {
  const local = OPPORTUNITIES_DATA.find((o) => o.id === id) as Opportunity | undefined;
  const [remote, setRemote] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(!local);

  useEffect(() => {
    if (local || !id) return;
    let active = true;
    setLoading(true);
    (async () => {
      const { data } = await db.from('opportunities').select('*').eq('id', id).maybeSingle();
      const rows = data ? await withPosterNames([data]) : [];
      if (active) {
        setRemote(rows[0] || null);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id, local]);

  return { opportunity: local || remote, loading };
};
