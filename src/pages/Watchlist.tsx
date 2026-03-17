import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import ProgressBar from '@/components/ProgressBar';
import { UserPlaylist, Playlist } from '@/lib/types';

type TabStatus = 'all' | 'want-to-watch' | 'watching' | 'completed';

export default function Watchlist() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userPlaylists, setUserPlaylists] = useState<(UserPlaylist & { playlist?: Playlist })[]>([]);
  const [activeTab, setActiveTab] = useState<TabStatus>('all');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('user_playlists')
      .select('*, playlist:playlists(*)')
      .eq('user_id', user.id);
    setUserPlaylists((data || []).map(d => ({ ...d, playlist: d.playlist })));
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [user]);

  const stats = {
    'want-to-watch': userPlaylists.filter(up => up.status === 'want-to-watch').length,
    watching: userPlaylists.filter(up => up.status === 'watching').length,
    completed: userPlaylists.filter(up => up.status === 'completed').length,
  };

  const filtered = activeTab === 'all' ? userPlaylists : userPlaylists.filter(up => up.status === activeTab);

  const updateStatus = async (id: string, status: UserPlaylist['status']) => {
    await supabase.from('user_playlists').update({ status }).eq('id', id);
    fetchData();
  };

  const removePlaylist = async (id: string) => {
    await supabase.from('user_playlists').delete().eq('id', id);
    fetchData();
  };

  const updateProgress = async (id: string, progress: number) => {
    await supabase.from('user_playlists').update({ progress_percent: progress }).eq('id', id);
    fetchData();
  };

  const tabs: { label: string; value: TabStatus }[] = [
    { label: 'All', value: 'all' },
    { label: 'Want to Watch', value: 'want-to-watch' },
    { label: 'Watching', value: 'watching' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-heading font-extrabold mb-8">My Watchlist</h1>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Want to Watch', val: stats['want-to-watch'] },
            { label: 'Watching', val: stats.watching },
            { label: 'Completed', val: stats.completed },
          ].map(s => (
            <div key={s.label} className="bg-dark-card border border-dark-border rounded-card p-6 text-center">
              <div className="text-3xl font-heading font-extrabold text-accent tabular-nums">{s.val}</div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-bold mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-5 py-2 rounded-full text-sm font-bold border transition-all flex-shrink-0 ${
                activeTab === tab.value
                  ? 'bg-accent text-[#000] border-accent'
                  : 'bg-dark-card border-dark-border text-text-muted hover:text-[#F5F5F5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Items */}
        {loading ? (
          <div className="text-text-muted text-center py-12">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-muted mb-4">No playlists here yet.</p>
            <button
              onClick={() => navigate('/feed')}
              className="bg-accent hover:bg-accent-hover text-[#000] px-6 py-3 rounded-full font-bold text-sm transition-colors"
            >
              Browse Playlists
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(up => (
              <div key={up.id} className="bg-dark-card border border-dark-border rounded-card p-5 relative">
                <button
                  onClick={() => removePlaylist(up.id)}
                  className="absolute top-3 right-3 text-text-muted hover:text-[#F5F5F5] transition-colors"
                >
                  <X size={16} />
                </button>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#F5F5F5] mb-1">
                      {up.playlist?.title || 'Unknown Playlist'}
                    </h3>
                    <p className="text-text-muted text-xs">{up.playlist?.creator}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {(['want-to-watch', 'watching', 'completed'] as const).map(status => (
                      <button
                        key={status}
                        onClick={() => updateStatus(up.id, status)}
                        className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                          up.status === status
                            ? 'border-accent text-accent'
                            : 'border-dark-border text-text-muted hover:text-[#F5F5F5]'
                        }`}
                      >
                        {status === 'want-to-watch' ? 'Want to Watch' : status === 'watching' ? 'Watching' : 'Completed'}
                      </button>
                    ))}
                  </div>
                </div>

                {up.status === 'watching' && (
                  <div className="mt-4">
                    <ProgressBar value={up.progress_percent} onChange={(v) => updateProgress(up.id, v)} />
                  </div>
                )}

                <div className="mt-3 text-right">
                  <button
                    onClick={() => up.playlist && window.open(up.playlist.youtube_url, '_blank')}
                    className="bg-accent hover:bg-accent-hover text-[#000] px-4 py-1.5 rounded-full text-xs font-bold transition-colors"
                  >
                    Open
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
