import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import StarRating from '@/components/StarRating';
import ProgressBar from '@/components/ProgressBar';
import { Playlist, RatingWithProfile, UserPlaylist } from '@/lib/types';

export default function PlaylistDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [playlist, setPlaylist] = useState<Playlist | null>(null);
  const [ratings, setRatings] = useState<RatingWithProfile[]>([]);
  const [userPlaylist, setUserPlaylist] = useState<UserPlaylist | null>(null);
  const [newRating, setNewRating] = useState(0);
  const [newReview, setNewReview] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    if (!id || !user) return;
    const [pRes, rRes, upRes] = await Promise.all([
      supabase.from('playlists').select('*').eq('id', id).single(),
      supabase.from('ratings').select('*, profiles(*)').eq('playlist_id', id).order('created_at', { ascending: false }),
      supabase.from('user_playlists').select('*').eq('playlist_id', id).eq('user_id', user.id).maybeSingle(),
    ]);
    setPlaylist(pRes.data);
    setRatings(rRes.data || []);
    setUserPlaylist(upRes.data);
  };

  useEffect(() => { fetchData(); }, [id, user]);

  const handleAddToWatchlist = async (status: UserPlaylist['status']) => {
    if (!user || !id) return;
    if (userPlaylist) {
      await supabase.from('user_playlists').update({ status }).eq('id', userPlaylist.id);
    } else {
      await supabase.from('user_playlists').insert({ user_id: user.id, playlist_id: id, status, progress_percent: 0 });
    }
    fetchData();
  };

  const handleSubmitReview = async () => {
    if (!user || !id || newRating === 0) return;
    setSubmitting(true);
    await supabase.from('ratings').upsert({
      playlist_id: id,
      user_id: user.id,
      score: newRating,
      review_text: newReview,
    }, { onConflict: 'playlist_id,user_id' });
    setNewRating(0);
    setNewReview('');
    setSubmitting(false);
    fetchData();
  };

  const handleProgressUpdate = async (val: number) => {
    if (!userPlaylist) return;
    await supabase.from('user_playlists').update({ progress_percent: val }).eq('id', userPlaylist.id);
    fetchData();
  };

  const levelStyles: Record<string, string> = {
    Beginner: "bg-[rgba(52,211,153,0.12)] text-[#34D399]",
    Intermediate: "bg-[rgba(251,191,36,0.12)] text-[#fbbf24]",
    Advanced: "bg-[rgba(248,113,113,0.12)] text-[#f87171]",
  };

  if (!playlist) {
    return (
      <div className="min-h-screen bg-dark">
        <Navbar />
        <div className="flex items-center justify-center py-24 text-text-muted">Loading...</div>
      </div>
    );
  }

  const avgRating = ratings.length > 0
    ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1)
    : '0.0';

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-text-muted hover:text-[#F5F5F5] mb-8 transition-colors">
          <ArrowLeft size={16} /> Back
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header Card */}
          <div className="bg-dark-card border border-dark-border rounded-card p-8 mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-accent uppercase tracking-[0.1em] font-bold text-xs">{playlist.category}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${levelStyles[playlist.skill_level] || ''}`}>
                {playlist.skill_level}
              </span>
            </div>

            <h1 className="text-2xl font-heading font-extrabold mb-2">{playlist.title}</h1>
            <p className="text-text-muted text-sm mb-4">by {playlist.creator}</p>
            {playlist.description && <p className="text-text-muted text-sm mb-6">{playlist.description}</p>}

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <StarRating value={Math.round(parseFloat(avgRating))} />
                <span className="text-[#F5F5F5] text-sm font-bold ml-2">{avgRating}</span>
                <span className="text-text-muted text-xs">({ratings.length} reviews)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => window.open(playlist.youtube_url, '_blank')}
                className="bg-accent hover:bg-accent-hover text-[#000] px-6 py-3 rounded-full font-bold text-sm transition-colors flex items-center gap-2"
              >
                Watch on YouTube <ExternalLink size={14} />
              </button>
              {(['want-to-watch', 'watching', 'completed'] as const).map(status => (
                <button
                  key={status}
                  onClick={() => handleAddToWatchlist(status)}
                  className={`px-5 py-3 rounded-full text-sm font-bold border transition-all ${
                    userPlaylist?.status === status
                      ? 'border-accent text-accent'
                      : 'border-dark-hover text-text-muted hover:border-accent hover:text-[#F5F5F5]'
                  }`}
                >
                  {status === 'want-to-watch' ? 'Want to Watch' : status === 'watching' ? 'Watching' : 'Completed'}
                </button>
              ))}
            </div>

            {userPlaylist?.status === 'watching' && (
              <div className="mt-6">
                <p className="text-text-muted text-xs mb-2">Your Progress</p>
                <ProgressBar value={userPlaylist.progress_percent} onChange={handleProgressUpdate} />
              </div>
            )}
          </div>

          {/* Write Review */}
          <div className="bg-dark-card border border-dark-border rounded-card p-8 mb-8">
            <h2 className="font-heading font-bold text-lg mb-4">Write a Review</h2>
            <div className="mb-4">
              <StarRating value={newRating} onChange={setNewRating} />
            </div>
            <textarea
              placeholder="Share your experience..."
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              className="w-full bg-dark-subtle border border-dark-border rounded-card px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-text-muted focus:outline-none focus:border-accent min-h-[100px] resize-none transition-all"
            />
            <button
              onClick={handleSubmitReview}
              disabled={newRating === 0 || submitting}
              className="mt-4 bg-accent hover:bg-accent-hover text-[#000] px-6 py-2.5 rounded-full font-bold text-sm transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>

          {/* Reviews List */}
          <div className="bg-dark-card border border-dark-border rounded-card p-8">
            <h2 className="font-heading font-bold text-lg mb-6">Reviews ({ratings.length})</h2>
            {ratings.length === 0 ? (
              <p className="text-text-muted text-sm">No reviews yet. Be the first!</p>
            ) : (
              <div className="space-y-6">
                {ratings.map(r => (
                  <div key={r.id} className="border-b border-dark-border pb-6 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-[#000] font-bold text-xs">
                        {r.profiles?.full_name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{r.profiles?.full_name || 'Anonymous'}</p>
                        <p className="text-text-muted text-[10px]">{new Date(r.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <StarRating value={r.score} />
                    {r.review_text && <p className="text-text-muted text-sm mt-2">{r.review_text}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
