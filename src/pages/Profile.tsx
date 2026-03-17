import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import StarRating from '@/components/StarRating';
import { Rating, Playlist, UserPlaylist } from '@/lib/types';

const avatars = Array.from({ length: 12 }, (_, i) => i + 1);

function AvatarIcon({ id, size = 64 }: { id: number; size?: number }) {
  const hairStyles: Record<number, JSX.Element> = {
    1: <><circle cx="32" cy="36" r="18" fill="#FFFFFF"/><rect x="14" y="16" width="36" height="12" rx="6" fill="#000000"/></>,
    2: <><circle cx="32" cy="36" r="18" fill="#34D399"/><ellipse cx="32" cy="18" rx="14" ry="8" fill="#000000"/></>,
    3: <><circle cx="32" cy="36" r="18" fill="#FFFFFF"/><path d="M18 28 Q20 10 32 12 Q44 10 46 28" fill="#000000"/></>,
    4: <><circle cx="32" cy="36" r="18" fill="#34D399"/></>,
    5: <><circle cx="32" cy="36" r="18" fill="#FFFFFF"/><rect x="18" y="12" width="28" height="16" rx="4" fill="#34D399"/></>,
    6: <><circle cx="32" cy="36" r="18" fill="#34D399"/><path d="M16 30 Q16 10 32 14 Q48 10 48 30" fill="#000000"/><rect x="20" y="28" width="24" height="6" rx="3" fill="#FFFFFF" opacity="0.6"/></>,
    7: <><circle cx="32" cy="36" r="18" fill="#FFFFFF"/><ellipse cx="32" cy="20" rx="16" ry="10" fill="#000000"/><circle cx="22" cy="20" r="4" fill="#000000"/><circle cx="42" cy="20" r="4" fill="#000000"/></>,
    8: <><circle cx="32" cy="36" r="18" fill="#34D399"/><path d="M20 24 Q32 8 44 24" fill="#000000"/></>,
    9: <><circle cx="32" cy="36" r="18" fill="#FFFFFF"/><rect x="14" y="8" width="36" height="20" rx="4" fill="#34D399"/></>,
    10: <><circle cx="32" cy="36" r="18" fill="#34D399"/><path d="M14 28 Q14 6 32 10 Q50 6 50 28" fill="#FFFFFF"/></>,
    11: <><circle cx="32" cy="36" r="18" fill="#FFFFFF"/><rect x="20" y="12" width="24" height="14" rx="7" fill="#000000"/><path d="M12 34 L16 28 M52 34 L48 28" stroke="#34D399" strokeWidth="4" strokeLinecap="round"/></>,
    12: <><circle cx="32" cy="36" r="18" fill="#34D399"/><ellipse cx="32" cy="16" rx="18" ry="8" fill="#000000"/><rect x="22" y="30" width="20" height="6" rx="3" fill="#FFFFFF" opacity="0.5"/></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="32" fill="#171717" />
      {hairStyles[id]}
      <circle cx="26" cy="34" r="2" fill="#000000" />
      <circle cx="38" cy="34" r="2" fill="#000000" />
      <path d={`M28 ${40 + (id % 3)} Q32 ${43 + (id % 2)} 36 ${40 + (id % 3)}`} stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [selectedAvatar, setSelectedAvatar] = useState(profile?.avatar_id || '1');
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.full_name || '');
  const [stats, setStats] = useState({ wantToWatch: 0, watching: 0, completed: 0, reviews: 0 });
  const [reviews, setReviews] = useState<(Rating & { playlist?: Playlist })[]>([]);

  useEffect(() => {
    if (profile) {
      setSelectedAvatar(profile.avatar_id || '1');
      setName(profile.full_name || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    const fetchStats = async () => {
      const [upRes, ratingsRes] = await Promise.all([
        supabase.from('user_playlists').select('status').eq('user_id', user.id),
        supabase.from('ratings').select('*, playlist:playlists(*)').eq('user_id', user.id),
      ]);
      const ups = upRes.data || [];
      setStats({
        wantToWatch: ups.filter((u: UserPlaylist) => u.status === 'want-to-watch').length,
        watching: ups.filter((u: UserPlaylist) => u.status === 'watching').length,
        completed: ups.filter((u: UserPlaylist) => u.status === 'completed').length,
        reviews: ratingsRes.data?.length || 0,
      });
      setReviews((ratingsRes.data || []).map(r => ({ ...r, playlist: r.playlist })));
    };
    fetchStats();
  }, [user]);

  const handleAvatarSelect = async (id: number) => {
    const avatarId = id.toString();
    setSelectedAvatar(avatarId);
    if (user) {
      await supabase.from('profiles').update({ avatar_id: avatarId }).eq('id', user.id);
      refreshProfile();
    }
  };

  const handleNameSave = async () => {
    setEditing(false);
    if (user && name.trim()) {
      await supabase.from('profiles').update({ full_name: name.trim() }).eq('id', user.id);
      refreshProfile();
    }
  };

  const getInitials = () => {
    if (name) return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    return '?';
  };

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-heading font-extrabold mb-12">Your Profile</h1>

        {/* Avatar Picker */}
        <section className="bg-dark-card border border-dark-border rounded-card p-8 mb-8">
          <h2 className="text-sm font-bold text-text-muted uppercase tracking-widest mb-6">Choose Avatar</h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
            {avatars.map(id => (
              <button
                key={id}
                onClick={() => handleAvatarSelect(id)}
                className={`relative rounded-full p-1 transition-all ${
                  selectedAvatar === id.toString()
                    ? 'ring-2 ring-accent ring-offset-4 ring-offset-dark'
                    : 'hover:scale-110'
                }`}
              >
                <AvatarIcon id={id} />
              </button>
            ))}
          </div>
        </section>

        {/* Profile Info */}
        <section className="bg-dark-card border border-dark-border rounded-card p-8 mb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
              {selectedAvatar ? (
                <AvatarIcon id={parseInt(selectedAvatar)} size={80} />
              ) : (
                <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center text-[#000] font-bold text-xl">
                  {getInitials()}
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                {editing ? (
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={handleNameSave}
                    onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
                    autoFocus
                    className="bg-dark-subtle border border-dark-border rounded-md px-3 py-1 text-[#F5F5F5] font-heading font-extrabold text-xl focus:outline-none focus:border-accent"
                  />
                ) : (
                  <>
                    <h2 className="font-heading font-extrabold text-xl">{name || 'Anonymous'}</h2>
                    <button onClick={() => setEditing(true)} className="text-text-muted hover:text-accent transition-colors">
                      <Pencil size={14} />
                    </button>
                  </>
                )}
              </div>
              <p className="text-text-muted text-sm mt-1">
                Joined {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'recently'}
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Want to Watch', val: stats.wantToWatch },
            { label: 'Watching', val: stats.watching },
            { label: 'Completed', val: stats.completed },
            { label: 'Reviews', val: stats.reviews },
          ].map(s => (
            <div key={s.label} className="bg-dark-card border border-dark-border rounded-card p-6 text-center">
              <div className="text-2xl font-heading font-extrabold text-accent tabular-nums">{s.val}</div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-bold mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => navigate('/watchlist')}
            className="bg-dark-card border border-dark-border hover:border-accent rounded-card p-6 text-left transition-all"
          >
            <span className="font-heading font-bold">My Watchlist</span>
          </button>
          <button
            onClick={() => navigate('/feed')}
            className="bg-dark-card border border-dark-border hover:border-accent rounded-card p-6 text-left transition-all"
          >
            <span className="font-heading font-bold">Discover More</span>
          </button>
        </div>

        {/* Reviews */}
        <section className="bg-dark-card border border-dark-border rounded-card p-8">
          <h2 className="text-sm font-bold text-text-muted uppercase tracking-widest mb-6">Your Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-text-muted text-sm">You haven't written any reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map(r => (
                <div key={r.id} className="border-b border-dark-border pb-4 last:border-0 last:pb-0">
                  <h3 className="font-heading font-bold text-sm mb-1">{r.playlist?.title || 'Playlist'}</h3>
                  <StarRating value={r.score} />
                  <p className="text-text-muted text-sm mt-2">{r.review_text}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
