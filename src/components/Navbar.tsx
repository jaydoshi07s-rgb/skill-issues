import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar() {
  const { session, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const getInitials = () => {
    if (profile?.full_name) {
      return profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return '?';
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-dark/80 border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to={session ? '/dashboard' : '/'} className="flex items-center gap-2">
          <img src="/logo.png" width={28} height={28} alt="Skillflow" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          <span className="font-heading font-extrabold text-xl text-accent">Skillflow</span>
        </Link>

        {session ? (
          <>
            <div className="bg-dark-card border border-dark-border rounded-full p-1 flex items-center gap-1">
              <Link
                to="/feed"
                className={`px-5 py-1.5 rounded-full text-sm font-bold transition-all duration-200 ${
                  isActive('/feed') ? 'bg-accent text-[#000]' : 'text-text-muted hover:text-[#F5F5F5]'
                }`}
              >
                Discover
              </Link>
              <Link
                to="/watchlist"
                className={`px-5 py-1.5 rounded-full text-sm font-bold transition-all duration-200 ${
                  isActive('/watchlist') ? 'bg-accent text-[#000]' : 'text-text-muted hover:text-[#F5F5F5]'
                }`}
              >
                Watchlist
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/profile')}
                className="w-8 h-8 rounded-full bg-accent text-[#000] font-bold text-xs flex items-center justify-center hover:bg-accent-hover transition-colors"
              >
                {getInitials()}
              </button>
              <button
                onClick={() => { signOut(); navigate('/'); }}
                className="text-text-muted hover:text-[#F5F5F5] text-sm font-medium transition-colors"
              >
                Sign Out
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-text-muted hover:text-[#F5F5F5] text-sm font-medium transition-colors">
              Log In
            </Link>
            <Link to="/signup" className="bg-accent hover:bg-accent-hover text-[#000] px-6 py-2 rounded-full text-sm font-bold transition-colors">
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
