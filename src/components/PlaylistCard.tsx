import { motion } from 'framer-motion';
import { Star, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PlaylistWithStats } from '@/lib/types';

const categoryColors: Record<string, string> = {
  'Coding': 'rgba(14,165,233,0.15)',
  'Design': 'rgba(244,63,94,0.15)',
  'Video Editing': 'rgba(139,92,246,0.15)',
  'Drawing': 'rgba(245,158,11,0.15)',
  'Music': 'rgba(99,102,241,0.15)',
  'Data Science': 'rgba(16,185,129,0.15)',
  'Photography': 'rgba(20,184,166,0.15)',
  'Marketing': 'rgba(249,115,22,0.15)',
};

const levelStyles: Record<string, string> = {
  Beginner: "bg-[rgba(52,211,153,0.12)] text-[#34D399]",
  Intermediate: "bg-[rgba(251,191,36,0.12)] text-[#fbbf24]",
  Advanced: "bg-[rgba(248,113,113,0.12)] text-[#f87171]",
};

export default function PlaylistCard({ playlist }: { playlist: PlaylistWithStats }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -3, borderColor: 'rgba(52,211,153,0.3)' }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      className="group bg-dark-card border border-dark-border rounded-card overflow-hidden flex flex-col cursor-pointer shadow-depth"
      onClick={() => navigate(`/playlist/${playlist.id}`)}
    >
      <div
        className="aspect-video relative overflow-hidden"
        style={{ backgroundColor: categoryColors[playlist.category] || '#171717' }}
      >
        {playlist.thumbnail ? (
          <img src={playlist.thumbnail} alt={playlist.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        ) : (
          <div className="flex items-center justify-center h-full text-4xl font-heading font-bold opacity-20 text-[#F5F5F5]">
            {playlist.category.charAt(0)}
          </div>
        )}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${levelStyles[playlist.skill_level] || ''}`}>
          {playlist.skill_level}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-accent uppercase tracking-[0.1em] font-bold text-[10px] mb-1">
          {playlist.category}
        </span>
        <h3 className="font-heading font-bold text-[#F5F5F5] text-sm line-clamp-2 mb-2 group-hover:text-accent transition-colors leading-tight">
          {playlist.title}
        </h3>
        <p className="text-text-muted text-xs mb-4">{playlist.creator}</p>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-[#F5F5F5] text-xs font-bold tabular-nums">
              {playlist.avg_rating ? Number(playlist.avg_rating).toFixed(1) : '0.0'}
            </span>
            <span className="text-text-muted text-[10px]">({playlist.review_count || 0})</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); window.open(playlist.youtube_url, '_blank'); }}
            className="bg-accent hover:bg-accent-hover text-[#000] px-4 py-1.5 rounded-full text-[11px] font-bold transition-colors flex items-center gap-1.5"
          >
            Open <ExternalLink size={10} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
