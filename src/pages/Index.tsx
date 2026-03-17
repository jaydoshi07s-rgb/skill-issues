import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import PlaylistCard from '@/components/PlaylistCard';
import { PlaylistWithStats } from '@/lib/types';

const trendingPlaylists: PlaylistWithStats[] = [
  {
    id: '1', youtube_url: 'https://youtube.com', title: 'Full React.js Course for Beginners',
    creator: 'Traversy Media', category: 'Coding', skill_level: 'Beginner',
    thumbnail: '', description: '', submitted_by: null, created_at: '',
    avg_rating: 4.9, review_count: 312,
  },
  {
    id: '2', youtube_url: 'https://youtube.com', title: 'DaVinci Resolve Masterclass',
    creator: 'Casey Faris', category: 'Video Editing', skill_level: 'Intermediate',
    thumbnail: '', description: '', submitted_by: null, created_at: '',
    avg_rating: 4.8, review_count: 204,
  },
  {
    id: '3', youtube_url: 'https://youtube.com', title: 'Figma UI/UX Design Course',
    creator: 'DesignCourse', category: 'Design', skill_level: 'Beginner',
    thumbnail: '', description: '', submitted_by: null, created_at: '',
    avg_rating: 4.7, review_count: 289,
  },
  {
    id: '4', youtube_url: 'https://youtube.com', title: 'Java Spring Boot Full Course',
    creator: 'Amigoscode', category: 'Coding', skill_level: 'Intermediate',
    thumbnail: '', description: '', submitted_by: null, created_at: '',
    avg_rating: 4.9, review_count: 441,
  },
];

function HeroIllustration() {
  return (
    <svg width="500" height="400" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[500px]">
      {/* Person with laptop */}
      <circle cx="150" cy="180" r="28" fill="#FFFFFF" />
      <rect x="122" y="175" width="12" height="3" rx="1.5" fill="#000000" />
      <circle cx="140" cy="172" r="2.5" fill="#000000" />
      <circle cx="152" cy="172" r="2.5" fill="#000000" />
      <path d="M142 180 Q147 185 155 180" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="110" y="210" width="80" height="50" rx="6" fill="#34D399" />
      <rect x="120" y="220" width="60" height="30" rx="3" fill="#000000" />
      <rect x="130" y="260" width="40" height="6" rx="3" fill="#171717" />
      <path d="M120 210 L115 260 Q115 268 123 268 L177 268 Q185 268 185 260 L180 210" fill="#34D399" opacity="0.3" />
      
      {/* Person reading book */}
      <circle cx="320" cy="160" r="25" fill="#34D399" />
      <circle cx="312" cy="155" r="2.5" fill="#000000" />
      <circle cx="326" cy="155" r="2.5" fill="#000000" />
      <path d="M314 163 Q320 167 328 163" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="295" y="190" width="50" height="70" rx="4" fill="#FFFFFF" />
      <rect x="302" y="200" width="36" height="3" rx="1.5" fill="#000000" opacity="0.3" />
      <rect x="302" y="208" width="28" height="3" rx="1.5" fill="#000000" opacity="0.3" />
      <rect x="302" y="216" width="32" height="3" rx="1.5" fill="#000000" opacity="0.3" />
      <rect x="302" y="224" width="20" height="3" rx="1.5" fill="#000000" opacity="0.3" />
      
      {/* Person with headphones */}
      <circle cx="420" cy="200" r="24" fill="#FFFFFF" />
      <circle cx="412" cy="195" r="2.5" fill="#000000" />
      <circle cx="428" cy="195" r="2.5" fill="#000000" />
      <path d="M415 204 Q420 208 427 204" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M396 195 Q396 175 420 175 Q444 175 444 195" stroke="#34D399" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="392" y="192" width="10" height="16" rx="5" fill="#34D399" />
      <rect x="438" y="192" width="10" height="16" rx="5" fill="#34D399" />
      
      {/* Floating play button */}
      <motion.g animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
        <path d="M70 100 L90 112 L70 124 Z" fill="#34D399" />
      </motion.g>
      
      {/* Floating star */}
      <motion.g animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
        <path d="M440 80 L444 90 L455 90 L446 97 L449 107 L440 100 L431 107 L434 97 L425 90 L436 90 Z" fill="#34D399" />
      </motion.g>
      
      {/* Floating screen */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
        <rect x="220" y="70" width="40" height="30" rx="4" fill="#34D399" />
        <rect x="226" y="76" width="28" height="18" rx="2" fill="#000000" />
        <rect x="232" y="100" width="16" height="4" rx="2" fill="#34D399" />
      </motion.g>
    </svg>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-dark text-[#F5F5F5] selection:bg-accent/30">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-32 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="inline-flex items-center gap-2 bg-dark-subtle border border-dark-border px-3 py-1 rounded-full mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-xs font-medium text-text-muted">Now in Beta · 5,200+ learners</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-heading font-extrabold leading-[1.1] mb-6">
            Discover the best{' '}
            <span className="text-accent">learning playlists</span>{' '}
            on YouTube
          </h1>
          <p className="text-text-muted text-lg mb-10 max-w-lg font-body">
            Stop wasting hours searching. Find community-rated playlists for any skill, curated by experts and learners like you.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => navigate('/signup')}
              className="bg-accent hover:bg-accent-hover text-[#000] px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Now
            </button>
            <button
              onClick={() => navigate('/login')}
              className="bg-transparent border border-dark-hover hover:border-accent text-[#F5F5F5] px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              Browse Playlists
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-8 text-text-muted text-sm tabular-nums"
          >
            <div><b className="text-[#F5F5F5]">2800+</b> Playlists</div>
            <div><b className="text-[#F5F5F5]">48</b> Categories</div>
            <div><b className="text-[#F5F5F5]">5200+</b> Learners</div>
            <div><b className="text-[#F5F5F5]">4.7</b> Avg Rating</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <HeroIllustration />
        </motion.div>
      </section>

      {/* How it Works */}
      <section className="bg-dark-card py-24 border-y border-dark-border">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-heading font-extrabold mb-16 text-center">How Skillflow Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: '01', t: 'Browse by skill category' },
              { n: '02', t: 'Read community reviews' },
              { n: '03', t: 'Watch on YouTube' },
              { n: '04', t: 'Track your progress' },
            ].map((step, i) => (
              <motion.div
                key={step.n}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-dark-subtle p-8 rounded-card border border-dark-border relative overflow-hidden group"
              >
                <span className="font-heading font-extrabold text-6xl text-[rgba(52,211,153,0.18)] absolute -top-2 -right-2">
                  {step.n}
                </span>
                <p className="font-heading font-bold text-lg relative z-10">{step.t}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-heading font-extrabold mb-12 text-center">Trending This Week</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingPlaylists.map((p) => (
            <PlaylistCard key={p.id} playlist={p} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-border bg-dark-card">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <span className="font-heading font-extrabold text-xl text-accent mb-4 block">Skillflow</span>
              <p className="text-text-muted text-sm">Discover the best learning playlists on YouTube, curated by the community.</p>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm mb-4">Product</h4>
              <div className="space-y-2 text-text-muted text-sm">
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Discover</p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Categories</p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Watchlist</p>
              </div>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm mb-4">Company</h4>
              <div className="space-y-2 text-text-muted text-sm">
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">About</p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Blog</p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Contact</p>
              </div>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm mb-4">Legal</h4>
              <div className="space-y-2 text-text-muted text-sm">
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Privacy</p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Terms</p>
                <p className="hover:text-[#F5F5F5] transition-colors cursor-pointer">Cookies</p>
              </div>
            </div>
          </div>
          <div className="border-t border-dark-border pt-8 text-text-muted text-sm text-center">
            © 2024 Skillflow. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
