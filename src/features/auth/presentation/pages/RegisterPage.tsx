/**
 * src/features/auth/presentation/pages/RegisterPage.tsx
 */

import React, { useState } from 'react';
import { useAuthStore } from '../providers/auth_provider';
import { motion } from 'motion/react';
import { LucideMail, LucideLock, LucideDroplets, LucideArrowRight, LucideUser } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export const RegisterPage: React.FC = () => {
  const { signUp, signInWithGoogle, loading, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signUp(email, password, name);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-8 pt-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center mb-12"
      >
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200 mb-6">
          <LucideDroplets size={32} />
        </div>
        <h1 className="text-3xl font-black text-text-primary tracking-tight">AQUAFlow</h1>
        <p className="text-text-secondary font-bold text-xs uppercase tracking-[0.2em] mt-1">Join the Flow</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-2xl font-black text-text-primary">Create Account</h2>
        <p className="text-sm text-text-secondary mt-2">Start your premium water delivery service.</p>
      </motion.div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-4">
        <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-secondary">
              <LucideUser size={18} />
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="block w-full pl-12 pr-4 py-4 bg-white border border-blue-50 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
              required
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-secondary">
              <LucideMail size={18} />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="block w-full pl-12 pr-4 py-4 bg-white border border-blue-50 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
              required
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-secondary">
              <LucideLock size={18} />
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="block w-full pl-12 pr-4 py-4 bg-white border border-blue-50 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
              required
            />
          </div>
        </div>

        {error && (
          <p className="text-xs font-bold text-red-500 mt-2 px-2">{error}</p>
        )}

        <div className="pt-4">
          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl text-sm font-black shadow-lg shadow-blue-200 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{loading ? 'Creating Account...' : 'Continue'}</span>
            {!loading && <LucideArrowRight size={18} />}
          </motion.button>
        </div>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-blue-50"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-black tracking-widest text-text-secondary">
            <span className="bg-background px-4">Or continue with</span>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => signInWithGoogle()}
          className="w-full py-4 bg-white border border-blue-100 text-text-primary rounded-2xl text-sm font-black shadow-sm flex items-center justify-center space-x-3"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          <span>Google</span>
        </motion.button>
      </form>

      <div className="mt-auto pb-10 text-center">
        <p className="text-sm text-text-secondary">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-black hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
