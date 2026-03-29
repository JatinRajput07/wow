import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LockKeyhole, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Circle, 
  ArrowLeft, 
  ShieldCheck,
  Building
} from 'lucide-react';

export function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate password reset success
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface font-body text-on-surface relative overflow-hidden">
      {/* Top Navigation Anchor */}
      <header className="fixed top-0 w-full bg-slate-50 border-b border-slate-200/50 z-50">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-container rounded-lg flex items-center justify-center">
              <Building className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 font-headline">Indigo Ledger</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <span className="text-slate-500 font-manrope text-sm font-semibold tracking-tight cursor-default">Security Gateway</span>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center w-full px-4 pt-20 pb-24 relative z-10">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] rounded-full bg-tertiary/5 blur-[100px]" />
        </div>

        {/* Central Card Container */}
        <div className="w-full max-w-md relative">
          <div className="bg-white rounded-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.04)] overflow-hidden border border-outline-variant/20">
            <div className="p-8 md:p-10">
              {/* Title & Instruction Header */}
              <div className="mb-10 space-y-3">
                <h1 className="text-2xl md:text-3xl font-extrabold font-headline tracking-tight text-on-surface">
                  Create new password
                </h1>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Your new password must be different from previous ones.
                </p>
              </div>

              {/* Form Section */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* New Password Field */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant font-label" htmlFor="new_password">
                    New Password
                  </label>
                  <div className="relative group">
                    <input 
                      id="new_password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary transition-all duration-200 outline-none"
                      placeholder="••••••••"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {/* Password Strength Indicator */}
                  <div className="flex gap-1 mt-2">
                    <div className="h-1 flex-1 bg-primary rounded-full" />
                    <div className="h-1 flex-1 bg-primary rounded-full" />
                    <div className="h-1 flex-1 bg-surface-variant rounded-full" />
                    <div className="h-1 flex-1 bg-surface-variant rounded-full" />
                  </div>
                </div>

                {/* Confirm New Password Field */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant font-label" htmlFor="confirm_password">
                    Confirm New Password
                  </label>
                  <div className="relative group">
                    <input 
                      id="confirm_password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary transition-all duration-200 outline-none"
                      placeholder="••••••••"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Security Requirements Checklist */}
                <div className="bg-surface-container-low p-4 rounded-xl space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-on-secondary-fixed-variant">At least 8 characters long</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Circle className="w-4 h-4 text-outline" />
                    <span className="text-xs font-medium text-on-surface-variant">Include a number and a symbol</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Circle className="w-4 h-4 text-outline" />
                    <span className="text-xs font-medium text-on-surface-variant">Both passwords must match</span>
                  </div>
                </div>

                {/* Reset Button */}
                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-br from-primary to-primary-container text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    Reset Password
                    <LockKeyhole className="w-5 h-5" />
                  </button>
                </div>
              </form>

              {/* Back to Login Anchor */}
              <div className="mt-8 text-center">
                <Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-on-primary-fixed-variant transition-colors group">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Back to Login
                </Link>
              </div>
            </div>
          </div>

          {/* Contextual Illustration */}
          <div className="absolute -z-10 -right-20 top-20 hidden xl:block w-48 h-48">
            <div className="w-full h-full bg-white/70 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/40 shadow-xl">
              <ShieldCheck className="text-primary w-16 h-16 opacity-40" />
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <footer className="fixed bottom-0 w-full bg-transparent flex flex-row justify-center space-x-8 py-8 opacity-60">
        <div className="flex items-center space-x-8">
          <span className="font-inter text-xs font-medium uppercase tracking-wider text-slate-400">
            © 2024 Indigo Ledger. Secure Enterprise Portal.
          </span>
          <div className="flex space-x-6">
            <a href="#" className="font-inter text-xs font-medium uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-all">Privacy Policy</a>
            <a href="#" className="font-inter text-xs font-medium uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-all">Terms of Service</a>
            <a href="#" className="font-inter text-xs font-medium uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-all">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
