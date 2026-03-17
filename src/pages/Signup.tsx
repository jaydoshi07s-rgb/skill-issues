import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

export default function Signup() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const fullName = `${firstName} ${lastName}`.trim();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: window.location.origin },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      await supabase.from('profiles').upsert({
        id: data.user.id,
        full_name: fullName,
      });
      navigate('/dashboard');
    }
    setLoading(false);
  };

  const handleGoogleSignup = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-dark-card border border-dark-border rounded-card p-8"
      >
        <div className="text-center mb-8">
          <span className="font-heading font-extrabold text-2xl text-accent">Skillflow</span>
          <p className="text-text-muted mt-2">Join 5,200+ learners</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {error && <p className="text-[#f87171] text-sm text-center">{error}</p>}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-full bg-dark-subtle border border-dark-border rounded-card px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-text-muted focus:outline-none focus:border-accent focus:shadow-[0_0_0_4px_rgba(52,211,153,0.1)] transition-all"
            />
            <input
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="w-full bg-dark-subtle border border-dark-border rounded-card px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-text-muted focus:outline-none focus:border-accent focus:shadow-[0_0_0_4px_rgba(52,211,153,0.1)] transition-all"
            />
          </div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-dark-subtle border border-dark-border rounded-card px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-text-muted focus:outline-none focus:border-accent focus:shadow-[0_0_0_4px_rgba(52,211,153,0.1)] transition-all"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full bg-dark-subtle border border-dark-border rounded-card px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-text-muted focus:outline-none focus:border-accent focus:shadow-[0_0_0_4px_rgba(52,211,153,0.1)] transition-all"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-hover text-[#000] py-3 rounded-full font-bold text-sm transition-colors disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-dark-border" />
          <span className="text-text-muted text-xs">or</span>
          <div className="flex-1 h-px bg-dark-border" />
        </div>

        <button
          onClick={handleGoogleSignup}
          className="w-full bg-transparent border border-dark-hover hover:border-accent text-[#F5F5F5] py-3 rounded-full font-bold text-sm transition-all"
        >
          Sign up with Google
        </button>

        <p className="text-text-muted text-sm text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-accent hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}
