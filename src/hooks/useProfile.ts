'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Profile } from '@/lib/types';

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        fetchOrCreateProfile(data.session.user);
      } else {
        setLoading(false);
      }
    });
  }, []);

  const fetchOrCreateProfile = async (user: {
    id: string;
    email?: string;
    user_metadata?: Record<string, unknown>;
  }) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (!data) {
      const { data: newProfile } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          full_name:
            (user.user_metadata?.full_name as string) ||
            user.email?.split('@')[0] ||
            'User',
          email: user.email,
          avatar_id: null,
          bio: null,
        })
        .select()
        .single();
      setProfile(newProfile);
    } else {
      setProfile(data);
    }
    setLoading(false);
  };

  return { profile, loading, setProfile };
}
