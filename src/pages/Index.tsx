'use client';

import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Star, ExternalLink } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Static data                                                       */
/* ------------------------------------------------------------------ */

const trendingPlaylists = [
  {
    id: '1',
    title: 'Full React.js Course 2024',
    creator: 'Traversy Media',
    category: 'Coding',
    skill_level: 'Beginner',
    avg_rating: 4.9,
    review_count: 312,
  },
  {
    id: '2',
    title: 'DaVinci Resolve Masterclass',
    creator: 'Casey Faris',
    category: 'Video Editing',
    skill_level: 'Intermediate',
    avg_rating: 4.8,
    review_count: 204,
  },
  {
    id: '3',
    title: 'Figma UI/UX Design Course',
    creator: 'DesignCourse',
    category: 'Design',
    skill_level: 'Beginner',
    avg_rating: 4.7,
    review_count: 289,
  },
  {
    id: '4',
    title: 'Java Spring Boot Full Course',
    creator: 'Amigoscode',
    category: 'Coding',
    skill_level: 'Intermediate',
    avg_rating: 4.9,
    review_count: 441,
  },
];

const howItWorksCards = [
  {
    n: '01',
    title: 'Browse by skill',
    desc: 'Explore curated playlists across 48 categories, from coding to music production.',
  },
  {
    n: '02',
    title: 'Read real reviews',
    desc: 'See honest ratings and reviews from learners who actually completed the playlist.',
  },
  {
    n: '03',
    title: 'Watch on YouTube',
    desc: 'Jump straight to YouTube. No paywalls, no subscriptions, just pure learning.',
  },
  {
    n: '04',
    title: 'Track your progress',
    desc: 'Mark playlists as watching or completed and build your learning journey over time.',
  },
];

const categories =
  'Coding  ·  Design  ·  Video Editing  ·  Drawing  ·  Music  ·  Data Science  ·  Photography  ·  Marketing';
const marqueeText = `${categories}     ${categories}     `;

const levelStyles: Record<string, string> = {
  Beginner: 'bg-[rgba(52,211,153,0.12)] text-[#34D399]',
  Intermediate: 'bg-[rgba(251,191,36,0.12)] text-[#fbbf24]',
  Advanced: 'bg-[rgba(248,113,113,0.12)] text-[#f87171]',
};

const categoryCardColors: Record<string, string> = {
  Coding: 'rgba(14,165,233,0.15)',
  Design: 'rgba(244,63,94,0.15)',
  'Video Editing': 'rgba(139,92,246,0.15)',
};

/* ------------------------------------------------------------------ */
/*  Hero Illustration                                                 */
/* ------------------------------------------------------------------ */

function HeroIllustration() {
  return (
    <svg
      width="520"
      height="420"
      viewBox="0 0 520 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[520px]"
    >
      {/* Grid dots */}
      <defs>
        <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="rgba(52,211,153,0.08)" />
        </pattern>
      </defs>
      <rect width="520" height="420" fill="url(#dots)" />

      {/* Person sitting at desk with laptop */}
      {/* Desk */}
      <rect x="80" y="270" width="140" height="8" rx="4" fill="#FFFFFF" opacity="0.15" />
      <rect x="100" y="278" width="6" height="40" rx="3" fill="#FFFFFF" opacity="0.1" />
      <rect x="196" y="278" width="6" height="40" rx="3" fill="#FFFFFF" opacity="0.1" />

      {/* Laptop */}
      <rect x="105" y="230" width="90" height="40" rx="5" fill="#34D399" />
      <rect x="112" y="236" width="76" height="28" rx="3" fill="#000000" />
      {/* Screen glow */}
      <rect x="116" y="240" width="68" height="20" rx="2" fill="#34D399" opacity="0.2" />
      <rect x="120" y="244" width="30" height="2" rx="1" fill="#34D399" opacity="0.5" />
      <rect x="120" y="249" width="45" height="2" rx="1" fill="#34D399" opacity="0.3" />
      <rect x="120" y="254" width="20" height="2" rx="1" fill="#34D399" opacity="0.4" />
      {/* Laptop base */}
      <rect x="100" y="270" width="100" height="4" rx="2" fill="#34D399" opacity="0.6" />

      {/* Person 1 head */}
      <circle cx="150" cy="200" r="24" fill="#FFFFFF" />
      <rect x="128" y="178" width="44" height="14" rx="7" fill="#000000" />
      <circle cx="142" cy="198" r="2.5" fill="#000000" />
      <circle cx="158" cy="198" r="2.5" fill="#000000" />
      <path
        d="M144 207 Q150 212 156 207"
        stroke="#000000"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Body */}
      <path d="M130 224 Q150 220 170 224 L168 270 L132 270 Z" fill="#34D399" opacity="0.3" />

      {/* Person 2 sitting cross-legged with book */}
      <circle cx="350" cy="210" r="22" fill="#34D399" />
      <path d="M330 195 Q340 175 350 180 Q360 175 370 195" fill="#000000" />
      <circle cx="342" cy="208" r="2.5" fill="#000000" />
      <circle cx="358" cy="208" r="2.5" fill="#000000" />
      <path
        d="M345 218 Q350 222 355 218"
        stroke="#000000"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Body */}
      <path d="M330 232 Q350 228 370 232 L368 280 L332 280 Z" fill="#000000" opacity="0.3" />
      {/* Legs crossed */}
      <path d="M332 280 Q340 295 360 285" stroke="#000000" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.2" />
      <path d="M368 280 Q360 295 340 285" stroke="#000000" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.2" />
      {/* Book/tablet */}
      <rect x="335" y="260" width="30" height="40" rx="3" fill="#FFFFFF" />
      <rect x="340" y="268" width="20" height="2" rx="1" fill="#34D399" opacity="0.5" />
      <rect x="340" y="274" width="16" height="2" rx="1" fill="#34D399" opacity="0.3" />
      <rect x="340" y="280" width="18" height="2" rx="1" fill="#34D399" opacity="0.4" />
      <rect x="340" y="286" width="12" height="2" rx="1" fill="#34D399" opacity="0.3" />

      {/* Dotted connecting lines */}
      <line
        x1="195"
        y1="240"
        x2="335"
        y2="250"
        stroke="#34D399"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.2"
      />
      <line
        x1="150"
        y1="175"
        x2="240"
        y2="100"
        stroke="#34D399"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.15"
      />
      <line
        x1="350"
        y1="188"
        x2="440"
        y2="120"
        stroke="#34D399"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.15"
      />

      {/* Floating play button */}
      <motion.g
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="68" cy="120" r="18" fill="#34D399" opacity="0.15" />
        <path d="M62 112 L78 120 L62 128 Z" fill="#34D399" />
      </motion.g>

      {/* Floating star */}
      <motion.g
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <path
          d="M450 90 L454 100 L465 100 L456 107 L459 117 L450 110 L441 117 L444 107 L435 100 L446 100 Z"
          fill="#34D399"
        />
      </motion.g>

      {/* Floating chart */}
      <motion.g
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <rect x="230" y="65" width="48" height="36" rx="5" fill="#34D399" opacity="0.15" />
        <rect x="240" y="85" width="6" height="10" rx="2" fill="#34D399" />
        <rect x="250" y="78" width="6" height="17" rx="2" fill="#34D399" opacity="0.7" />
        <rect x="260" y="72" width="6" height="23" rx="2" fill="#34D399" />
      </motion.g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Landing Page                                                      */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-dark text-[#F5F5F5] selection:bg-accent/30">
      <Navbar />

      {/* ---- HERO ---- */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
            style={{
              background: 'rgba(52,211,153,0.1)',
              border: '1px solid rgba(52,211,153,0.25)',
            }}
          >
            <span className="relative flex h-[6px] w-[6px]">
              <motion.span
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inline-flex h-full w-full rounded-full bg-accent"
              />
            </span>
            <span className="text-xs font-medium text-accent">
              Now in Beta  ·  5,200+ learners
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-heading font-extrabold mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '-2px',
              lineHeight: 1.05,
            }}
          >
            Discover the best
            <br />
            <span className="text-accent">learning playlists</span>
            <br />
            on YouTube
          </h1>

          {/* Subtext */}
          <p
            className="text-text-muted mb-10 max-w-lg font-body"
            style={{ fontSize: '1rem', lineHeight: 1.75 }}
          >
            Stop wasting hours searching. Skillflow surfaces the highest-rated YouTube playlists
            curated by learners who actually completed them.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => navigate('/signup')}
              className="bg-accent hover:bg-accent-hover text-[#000] px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Now
            </button>
            <button
              onClick={() => navigate('/feed')}
              className="bg-transparent border border-[#2a2a2a] hover:border-accent text-[#F5F5F5] px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              Browse Playlists
            </button>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-0">
            {[
              { number: '2,800+', label: 'Playlists' },
              { number: '48', label: 'Categories' },
              { number: '5,200+', label: 'Learners' },
              { number: '4.7', label: 'Avg Rating' },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center">
                {i > 0 && (
                  <div className="w-px h-8 mx-5" style={{ background: '#1f1f1f' }} />
                )}
                <div>
                  <div className="font-heading font-extrabold text-accent text-[1.5rem] tabular-nums leading-none">
                    {stat.number}
                  </div>
                  <div className="font-body text-text-muted text-[0.75rem] mt-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column: Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="relative flex justify-center"
        >
          <HeroIllustration />
        </motion.div>
      </section>

      {/* ---- CATEGORY MARQUEE ---- */}
      <div
        className="border-t border-b overflow-hidden whitespace-nowrap"
        style={{
          borderColor: '#1f1f1f',
          padding: '12px 0',
        }}
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="inline-block"
          style={{ color: '#444', fontSize: '0.85rem' }}
        >
          {marqueeText}
        </motion.div>
      </div>

      {/* ---- HOW IT WORKS ---- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <span
            className="text-accent font-bold uppercase tracking-widest block mb-4"
            style={{ fontSize: '0.7rem' }}
          >
            How it works
          </span>
          <h2 className="font-heading font-extrabold text-[2.5rem]">
            Learn smarter, not harder
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksCards.map((card, i) => (
            <motion.div
              key={card.n}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-dark-card border border-dark-border rounded-[14px] p-6 relative overflow-hidden group hover:border-[rgba(52,211,153,0.3)] transition-colors"
            >
              <span
                className="font-heading font-extrabold absolute -top-1 -right-1"
                style={{
                  fontSize: '3rem',
                  color: 'rgba(52,211,153,0.15)',
                  lineHeight: 1,
                }}
              >
                {card.n}
              </span>
              <h3 className="font-heading font-bold text-[1rem] mb-2 relative z-10">
                {card.title}
              </h3>
              <p
                className="font-body text-text-muted relative z-10"
                style={{ fontSize: '0.85rem' }}
              >
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---- TRENDING PLAYLISTS ---- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-accent rounded-full" />
            <div>
              <span
                className="text-accent font-bold uppercase tracking-widest block mb-1"
                style={{ fontSize: '0.7rem' }}
              >
                Trending
              </span>
              <h2 className="font-heading font-extrabold text-2xl">
                Popular This Week
              </h2>
            </div>
          </div>
          <Link
            to="/feed"
            className="text-accent text-sm font-bold hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingPlaylists.map((p, i) => (
            <motion.div
              key={p.id}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3, borderColor: 'rgba(52,211,153,0.3)' }}
              className="bg-dark-card border border-dark-border rounded-[14px] overflow-hidden flex flex-col"
            >
              {/* Card thumbnail placeholder */}
              <div
                className="aspect-video relative"
                style={{
                  backgroundColor: categoryCardColors[p.category] || '#171717',
                }}
              >
                <div className="flex items-center justify-center h-full text-4xl font-heading font-bold opacity-20 text-[#F5F5F5]">
                  {p.category.charAt(0)}
                </div>
                <div
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${levelStyles[p.skill_level] || ''}`}
                >
                  {p.skill_level}
                </div>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <span className="text-accent uppercase tracking-[0.1em] font-bold text-[10px] mb-1">
                  {p.category}
                </span>
                <h3 className="font-heading font-bold text-[#F5F5F5] text-sm line-clamp-2 mb-2 leading-tight">
                  {p.title}
                </h3>
                <p className="text-text-muted text-xs mb-4">{p.creator}</p>

                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-[#F5F5F5] text-xs font-bold tabular-nums">
                      {p.avg_rating.toFixed(1)}
                    </span>
                    <span className="text-text-muted text-[10px]">({p.review_count})</span>
                  </div>
                  <button className="bg-accent hover:bg-accent-hover text-[#000] px-4 py-1.5 rounded-full text-[11px] font-bold transition-colors flex items-center gap-1.5">
                    Open <ExternalLink size={10} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---- FOOTER ---- */}
      <footer className="border-t border-dark-border bg-dark-card">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <span className="font-heading font-extrabold text-xl text-accent mb-4 block">
                Skillflow
              </span>
              <p className="text-text-muted text-sm leading-relaxed">
                Discover the best learning playlists on YouTube, curated by the community.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm mb-4">Product</h4>
              <div className="space-y-2 text-text-muted text-sm">
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Discover
                </p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Categories
                </p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Watchlist
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm mb-4">Company</h4>
              <div className="space-y-2 text-text-muted text-sm">
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  About
                </p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Blog
                </p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Contact
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm mb-4">Legal</h4>
              <div className="space-y-2 text-text-muted text-sm">
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Privacy
                </p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Terms
                </p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">
                  Cookies
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-text-muted text-sm">
            <span>2024 Skillflow. All rights reserved.</span>
            <span className="text-text-muted text-xs">
              Built for learners, by learners.
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
