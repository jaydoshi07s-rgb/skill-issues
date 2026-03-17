import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import PlaylistCard from '@/components/PlaylistCard';
import ProgressBar from '@/components/ProgressBar';
import SkeletonCard from '@/components/SkeletonCard';
import { PlaylistWithStats, UserPlaylist } from '@/lib/types';

const categories = ['Coding', 'Design', 'Video Editing', 'Drawing', 'Music', 'Data Science', 'Photography', 'Marketing'];

export default function Dashboard() {
  const { profile, user } = useAuth();
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState<PlaylistWithStats[]>([]);
  const [userPlaylists, setUserPlaylists] = useState<UserPlaylist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const [playlistsRes, userPlaylistsRes] = await Promise.all([
        supabase.from('playlists').select('*').order('created_at', { ascending: false }).limit(8),
        supabase.from('user_playlists').select('*').eq('user_id', user.id),
      ]);
      setPlaylists(playlistsRes.data || []);
      setUserPlaylists(userPlaylistsRes.data || []);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const stats = {
    watching: userPlaylists.filter(up => up.status === 'watching').length,
    completed: userPlaylists.filter(up => up.status === 'completed').length,
    wantToWatch: userPlaylists.filter(up => up.status === 'want-to-watch').length,
  };
  const total = stats.watching + stats.completed + stats.wantToWatch;
  const progress = total > 0 ? Math.round((stats.completed / total) * 100) : 0;

  const watchingPlaylists = userPlaylists.filter(up => up.status === 'watching');

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome */}
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-2xl font-heading font-extrabold mb-2">
            Welcome back, {profile?.full_name?.split(' ')[0] || 'Learner'}
          </h1>
          <p className="text-text-muted">Here is what you are learning today</p>
        </motion.header>

        {/* Learning Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-dark-card border border-dark-border rounded-card p-8 mb-12 shadow-depth"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
            <div>
              <h2 className="text-xl font-heading font-bold mb-6">Your Learning Journey</h2>
              <div className="flex gap-12">
                {[
                  { label: 'Watching', val: stats.watching },
                  { label: 'Completed', val: stats.completed },
                  { label: 'Watchlist', val: stats.wantToWatch },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-3xl font-heading font-extrabold text-accent tabular-nums">{s.val}</div>
                    <div className="text-xs text-text-muted uppercase tracking-wider font-bold">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-5xl font-heading font-extrabold text-accent mb-2">{progress}%</div>
              <button
                onClick={() => navigate('/watchlist')}
                className="bg-transparent border border-dark-hover hover:border-accent text-[#F5F5F5] px-6 py-2 rounded-full text-sm font-bold transition-all"
              >
                View Watchlist
              </button>
            </div>
          </div>
          <ProgressBar value={progress} height={8} />
        </motion.div>

        {/* Categories */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-accent rounded-full" />
            <h2 className="text-xl font-heading font-bold">Browse by Category</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => navigate(`/feed?category=${cat}`)}
                className="flex-shrink-0 bg-dark-card border border-dark-border hover:border-[rgba(52,211,153,0.3)] hover:-translate-y-1 p-5 rounded-card transition-all min-w-[160px]"
              >
                <span className="font-heading font-bold">{cat}</span>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Featured Playlists */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-accent rounded-full" />
            <h2 className="text-xl font-heading font-bold">Featured Playlists</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : playlists.map(p => <PlaylistCard key={p.id} playlist={p} />)
            }
          </div>
        </motion.section>

        {/* Continue Watching */}
        {watchingPlaylists.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-accent rounded-full" />
              <h2 className="text-xl font-heading font-bold">Continue Watching</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
              {watchingPlaylists.map(up => (
                <ContinueWatchingCard key={up.id} userPlaylist={up} />
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}

function ContinueWatchingCard({ userPlaylist }: { userPlaylist: UserPlaylist }) {
  const [playlist, setPlaylist] = useState<PlaylistWithStats | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.from('playlists').select('*').eq('id', userPlaylist.playlist_id).single()
      .then(({ data }) => setPlaylist(data));
  }, [userPlaylist.playlist_id]);

  if (!playlist) return null;

  return (
    <div className="flex-shrink-0 bg-dark-card border border-dark-border rounded-card p-4 min-w-[280px] max-w-[300px]">
      <h3 className="font-heading font-semibold text-sm text-[#F5F5F5] mb-1 line-clamp-2">{playlist.title}</h3>
      <p className="text-text-muted text-xs mb-3">{playlist.creator}</p>
      <div className="flex items-center justify-between mb-2">
        <div className="flex-1 h-1 bg-dark-subtle rounded-full overflow-hidden mr-3">
          <div className="h-full bg-accent rounded-full" style={{ width: `${userPlaylist.progress_percent || 0}%` }} />
        </div>
        <span className="text-accent text-xs font-bold tabular-nums">{userPlaylist.progress_percent || 0}%</span>
      </div>
      <button
        onClick={() => navigate(`/playlist/${playlist.id}`)}
        className="bg-accent hover:bg-accent-hover text-[#000] px-4 py-1.5 rounded-full text-xs font-bold transition-colors w-full"
      >
        Continue
      </button>
    </div>
  );
}
