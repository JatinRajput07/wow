import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Wallet, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Fingerprint, 
  Key,
  Chrome
} from 'lucide-react';
import { auth, googleProvider, db } from '../../lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Check if user exists in Firestore, if not create
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          role: 'user', // Default role
          createdAt: serverTimestamp()
        });
      }
      
      navigate('/');
    } catch (error) {
      console.error("Error signing in with Google", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, we'll just navigate
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface font-body text-on-surface relative overflow-hidden">
      {/* Background Architectural Layer */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.15]" 
        style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #c3c6d7 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }} 
      />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-surface to-surface-container-low -z-10" />

      <main className="flex-grow flex items-center justify-center relative z-10 px-6 py-12">
        <div className="w-full max-w-md">
          {/* Brand Identity */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center mb-4 bg-primary rounded-xl p-3 shadow-lg shadow-primary/20">
              <Wallet className="text-white w-8 h-8" />
            </div>
            <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface mb-2">Indigo Ledger</h1>
            <p className="font-headline text-sm font-semibold tracking-widest text-primary uppercase opacity-80">Executive Portal</p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-2xl shadow-on-surface/5 p-8 border border-outline-variant/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Address */}
              <div className="space-y-2">
                <label className="font-label text-xs font-bold text-on-surface-variant tracking-wider uppercase" htmlFor="email">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input 
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-surface-container-highest border-transparent rounded-xl focus:ring-2 focus:ring-primary focus:bg-white focus:border-primary transition-all text-on-surface placeholder:text-on-surface-variant/40"
                    placeholder="executive@indigoledger.com"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <label className="font-label text-xs font-bold text-on-surface-variant tracking-wider uppercase" htmlFor="password">
                    Password
                  </label>
                  <Link to="/forgot-password" title="Forgot Password?" className="text-xs font-semibold text-primary hover:text-on-primary-fixed-variant transition-colors">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input 
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-12 py-3.5 bg-surface-container-highest border-transparent rounded-xl focus:ring-2 focus:ring-primary focus:bg-white focus:border-primary transition-all text-on-surface placeholder:text-on-surface-variant/40"
                    placeholder="••••••••"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-on-surface-variant/50 hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input 
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-surface transition-all"
                />
                <label htmlFor="remember" className="ml-2 block text-sm font-medium text-on-surface-variant">
                  Remember Me
                </label>
              </div>

              {/* Sign In Button */}
              <button 
                type="submit"
                className="w-full py-4 px-6 bg-gradient-to-br from-primary to-primary-container text-white font-headline font-bold text-base rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Sign In
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* SSO Options */}
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-outline-variant/30" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
                  <span className="px-2 bg-white text-on-surface-variant/40">Secure Enterprise Access</span>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-4">
                <button 
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-all text-sm font-bold text-on-surface shadow-sm active:scale-[0.98] disabled:opacity-50"
                >
                  <Chrome className="w-5 h-5 text-primary" />
                  Sign in with Google
                </button>
                <div className="flex gap-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-surface border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-colors text-sm font-semibold text-on-surface-variant">
                    <Fingerprint className="w-5 h-5" />
                    SSO
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-surface border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-colors text-sm font-semibold text-on-surface-variant">
                    <Key className="w-5 h-5" />
                    Auth0
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Support Link */}
          <p className="mt-8 text-center text-on-surface-variant/60 text-sm">
            Need access? <a href="#" className="text-primary font-semibold hover:underline">Contact System Administrator</a>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full flex flex-col md:flex-row justify-between items-center px-8 py-6 bg-transparent pointer-events-none">
        <div className="text-sm font-bold text-slate-900 mb-4 md:mb-0 pointer-events-auto">
          The Executive Lens
        </div>
        <div className="font-inter text-xs text-slate-500 space-x-6 pointer-events-auto">
          <span className="opacity-80 hover:opacity-100 transition-all cursor-pointer">Privacy Policy</span>
          <span className="opacity-80 hover:opacity-100 transition-all cursor-pointer">Terms of Service</span>
          <span className="opacity-80 hover:opacity-100 transition-all cursor-pointer">Support</span>
        </div>
        <div className="font-inter text-xs text-slate-500 mt-4 md:mt-0">
          © 2024 The Executive Lens. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
