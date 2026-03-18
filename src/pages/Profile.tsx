'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import StarRating from '@/components/StarRating';
import AvatarDisplay, { AVATARS } from '@/components/Avatars';
import { Rating, Playlist, UserPlaylist } from '@/lib/types';

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [selectedAvatar, setSelectedAvatar] = useState(profile?.avatar_id || '1');
  const [tempAvatar, setTempAvatar] = useState(profile?.avatar_id || '1');
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.full_name || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [editingBio, setEditingBio] = useState(false);
  const [stats, setStats] = useState({ wantToWatch: 0, watching: 0, completed: 0, reviews: 0 });
  const [reviews, setReviews] = useState<(Rating & { playlist?: Playlist })[]>([]);

  useEffect(() => {
    if (profile) {
      setSelectedAvatar(profile.avatar_id || '1');
      setTempAvatar(profile.avatar_id || '1');
      setName(profile.full_name || '');
      setBio(profile.bio || '');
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
      setReviews(
        (ratingsRes.data || []).map((r: Rating & { playlist?: Playlist }) => ({
          ...r,
          playlist: r.playlist,
        }))
      );
    };
    fetchStats();
  }, [user]);

  const totalPlaylists = stats.wantToWatch + stats.watching + stats.completed;
  const progressPercent = totalPlaylists > 0 ? Math.round((stats.completed / totalPlaylists) * 100) : 0;

  const handleNameSave = async () => {
    setEditing(false);
    if (user && name.trim()) {
      await supabase.from('profiles').update({ full_name: name.trim() }).eq('id', user.id);
      refreshProfile();
    }
  };

  const handleBioSave = async () => {
    setEditingBio(false);
    if (user) {
      await supabase.from('profiles').update({ bio: bio.trim() || null }).eq('id', user.id);
      refreshProfile();
    }
  };

  const handleAvatarSave = async () => {
    setSelectedAvatar(tempAvatar);
    setShowAvatarModal(false);
    if (user) {
      await supabase.from('profiles').update({ avatar_id: tempAvatar }).eq('id', user.id);
      refreshProfile();
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Profile Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-dark-card border border-dark-border rounded-[20px] p-8 mb-6"
          style={{
            background:
              'linear-gradient(135deg, rgba(52,211,153,0.08) 0%, transparent 60%), #111111',
          }}
        >
          <div className="flex items-start gap-6 flex-col sm:flex-row">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div
                className="rounded-full"
                style={{
                  boxShadow: '0 0 0 3px #0B0B0B, 0 0 0 6px #34D399',
                }}
              >
                <AvatarDisplay avatarId={selectedAvatar} size={96} />
              </div>
              <button
                onClick={() => {
                  setTempAvatar(selectedAvatar);
                  setShowAvatarModal(true);
                }}
                className="text-accent text-xs font-medium hover:underline mt-1"
              >
                Change Avatar
              </button>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {editing ? (
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={handleNameSave}
                    onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
                    autoFocus
                    className="bg-dark-subtle border border-dark-border rounded-[10px] px-3 py-1 text-[#F5F5F5] font-heading font-extrabold text-[1.75rem] focus:outline-none focus:border-accent w-full"
                  />
                ) : (
                  <h1 className="font-heading font-extrabold text-[1.75rem] leading-tight">
                    {name || 'Anonymous'}
                  </h1>
                )}
              </div>
              <p className="text-text-muted text-[0.85rem] mb-1">
                {profile?.email || user?.email || ''}
              </p>

              {/* Bio */}
              {editingBio ? (
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  onBlur={handleBioSave}
                  placeholder="Write a short bio..."
                  autoFocus
                  rows={2}
                  className="w-full bg-dark-subtle border border-dark-border rounded-[10px] px-3 py-2 text-text-muted italic text-sm focus:outline-none focus:border-accent resize-none mt-1"
                />
              ) : (
                <p
                  onClick={() => setEditingBio(true)}
                  className="text-text-muted italic text-sm mt-1 cursor-pointer hover:text-[#aaa] transition-colors"
                >
                  {bio || 'Click to add a bio...'}
                </p>
              )}

              <p className="text-text-muted text-[0.8rem] mt-2">
                Member since{' '}
                {profile?.created_at
                  ? new Date(profile.created_at).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })
                  : 'recently'}
              </p>

              <button
                onClick={() => setEditing(true)}
                className="mt-3 bg-transparent border border-[#2a2a2a] hover:border-accent text-[#F5F5F5] px-5 py-1.5 rounded-full text-xs font-bold transition-all"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </motion.section>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Want to Watch', val: stats.wantToWatch },
            { label: 'Watching', val: stats.watching },
            { label: 'Completed', val: stats.completed },
            { label: 'Reviews Given', val: stats.reviews },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="bg-dark-card border border-dark-border rounded-[14px] p-5 text-center"
            >
              <div className="text-2xl font-heading font-extrabold text-accent tabular-nums">
                {s.val}
              </div>
              <div className="text-[0.75rem] text-text-muted uppercase tracking-wider font-bold mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning Journey */}
        <section className="bg-dark-card border border-dark-border rounded-[14px] p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-accent rounded-full" />
            <h2 className="font-heading font-extrabold text-lg">Learning Journey</h2>
          </div>

          {/* Overall progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-muted">Overall Progress</span>
              <span className="font-heading font-bold text-accent">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-dark-subtle rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-accent rounded-full"
              />
            </div>
          </div>

          {/* Three progress indicators */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Want to Watch', count: stats.wantToWatch },
              { label: 'Watching', count: stats.watching },
              { label: 'Completed', count: stats.completed },
            ].map((item) => {
              const ringPercent =
                totalPlaylists > 0 ? (item.count / totalPlaylists) * 100 : 0;
              const circumference = 2 * Math.PI * 20;
              const offset = circumference - (ringPercent / 100) * circumference;
              return (
                <div key={item.label} className="flex flex-col items-center gap-2">
                  <svg width="56" height="56" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="20" stroke="#171717" strokeWidth="4" fill="none" />
                    <circle
                      cx="28"
                      cy="28"
                      r="20"
                      stroke="#34D399"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      transform="rotate(-90 28 28)"
                      className="transition-all duration-1000"
                    />
                    <text
                      x="28"
                      y="32"
                      textAnchor="middle"
                      fill="#F5F5F5"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="Bricolage Grotesque, sans-serif"
                    >
                      {item.count}
                    </text>
                  </svg>
                  <span className="text-text-muted text-[0.65rem] uppercase tracking-wider font-bold text-center">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <motion.button
            whileHover={{ y: -2, borderColor: 'rgba(52,211,153,0.3)' }}
            onClick={() => navigate('/feed')}
            className="bg-dark-card border border-dark-border rounded-[14px] p-6 text-left transition-all"
          >
            <span className="font-heading font-bold">Browse Playlists</span>
            <p className="text-text-muted text-xs mt-1">Discover new learning content</p>
          </motion.button>
          <motion.button
            whileHover={{ y: -2, borderColor: 'rgba(52,211,153,0.3)' }}
            onClick={() => navigate('/watchlist')}
            className="bg-dark-card border border-dark-border rounded-[14px] p-6 text-left transition-all"
          >
            <span className="font-heading font-bold">My Watchlist</span>
            <p className="text-text-muted text-xs mt-1">Continue where you left off</p>
          </motion.button>
        </div>

        {/* Reviews */}
        <section className="bg-dark-card border border-dark-border rounded-[14px] p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-accent rounded-full" />
            <h2 className="font-heading font-extrabold text-lg">Your Reviews</h2>
          </div>
          {reviews.length === 0 ? (
            <div className="text-center py-8">
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="none"
                className="mx-auto mb-4 opacity-30"
              >
                <circle cx="32" cy="32" r="30" stroke="#34D399" strokeWidth="2" />
                <path
                  d="M20 40 Q32 32 44 40"
                  stroke="#34D399"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="24" cy="26" r="2" fill="#34D399" />
                <circle cx="40" cy="26" r="2" fill="#34D399" />
              </svg>
              <p className="text-text-muted text-sm mb-4">
                No reviews yet. Complete a playlist to share your experience.
              </p>
              <button
                onClick={() => navigate('/feed')}
                className="bg-accent hover:bg-accent-hover text-[#000] px-6 py-2 rounded-full text-sm font-bold transition-colors"
              >
                Browse Playlists
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div
                  key={r.id}
                  className="bg-dark-subtle border border-dark-border rounded-[14px] p-5"
                >
                  <h3 className="font-heading font-bold text-sm mb-1">
                    {r.playlist?.title || 'Playlist'}
                  </h3>
                  <StarRating value={r.score} />
                  <p className="text-text-muted text-sm mt-2">{r.review_text}</p>
                  <p className="text-text-muted text-xs mt-2 opacity-60">
                    {new Date(r.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Avatar Picker Modal */}
      <AnimatePresence>
        {showAvatarModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}
            onClick={() => setShowAvatarModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-dark-card border border-dark-border rounded-[20px] p-8 max-w-[600px] w-full mx-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-heading font-extrabold text-[1.25rem] mb-1">
                Choose Your Avatar
              </h2>
              <p className="text-text-muted text-[0.85rem] mb-6">
                Pick an avatar that represents you
              </p>

              <div className="grid grid-cols-4 gap-4 mb-8">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => setTempAvatar(avatar.id)}
                    className={`relative rounded-full p-1 transition-all hover:scale-105 ${
                      tempAvatar === avatar.id
                        ? 'ring-2 ring-accent bg-[rgba(52,211,153,0.1)]'
                        : ''
                    }`}
                  >
                    <AvatarDisplay avatarId={avatar.id} size={72} />
                    <span className="block text-[0.6rem] text-text-muted mt-1 text-center">
                      {avatar.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowAvatarModal(false)}
                  className="bg-transparent border border-[#2a2a2a] hover:border-accent text-[#F5F5F5] px-6 py-2 rounded-full text-sm font-bold transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAvatarSave}
                  className="bg-accent hover:bg-accent-hover text-[#000] px-6 py-2 rounded-full text-sm font-bold transition-colors"
                >
                  Save Avatar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
