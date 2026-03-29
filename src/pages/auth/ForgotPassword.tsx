import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LockKeyhole, 
  Mail, 
  ArrowLeft, 
  ArrowRight 
} from 'lucide-react';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending reset link
    navigate('/check-email', { state: { email } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface font-body text-on-surface relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[5%] w-[40%] h-[40%] rounded-full bg-tertiary/5 blur-[120px]" />
      </div>

      <header className="fixed top-0 w-full bg-slate-50 border-b border-slate-200/50 z-50">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-slate-900 font-headline">
            Indigo Ledger
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-slate-500 hover:text-blue-700 transition-colors font-manrope text-sm font-semibold tracking-tight">Support</a>
            <a href="#" className="text-slate-500 hover:text-blue-700 transition-colors font-manrope text-sm font-semibold tracking-tight">Enterprise</a>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-4 pt-20 pb-12 relative z-10">
        <div className="w-full max-w-md">
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.04)] border border-outline-variant/20">
            {/* Branding/Icon Section */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-16 h-16 bg-primary-fixed flex items-center justify-center rounded-2xl mb-6">
                <LockKeyhole className="text-primary w-8 h-8" />
              </div>
              <h1 className="font-headline text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight text-center">
                Reset your password
              </h1>
              <p className="mt-3 text-on-surface-variant text-sm md:text-base leading-relaxed text-center">
                Enter the email address associated with your account and we'll send you a link to reset your password.
              </p>
            </div>

            {/* Form Section */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-label text-xs font-medium uppercase tracking-wider text-on-surface-variant mb-2 ml-1" htmlFor="email">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-outline group-focus-within:text-primary transition-colors" />
                  </div>
                  <input 
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-surface-container-highest border-none rounded-xl py-3.5 pl-11 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-4 px-6 rounded-xl font-headline font-bold text-sm tracking-wide shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center group"
              >
                <span>Send Reset Link</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Footer Links */}
            <div className="mt-10 pt-8 border-t border-outline-variant/10 flex flex-col items-center space-y-4">
              <Link to="/login" className="flex items-center text-sm font-medium text-primary hover:text-on-primary-fixed-variant transition-colors group">
                <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Login
              </Link>
            </div>
          </div>
          
          {/* Contextual Branding Shadow */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-primary/5 blur-xl rounded-full" />
        </div>
      </main>

      <footer className="flex flex-row justify-center space-x-8 py-8 w-full opacity-60">
        <a href="#" className="font-inter text-xs font-medium uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-all">Privacy Policy</a>
        <a href="#" className="font-inter text-xs font-medium uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-all">Terms of Service</a>
        <a href="#" className="font-inter text-xs font-medium uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-all">Support</a>
      </footer>
    </div>
  );
}
