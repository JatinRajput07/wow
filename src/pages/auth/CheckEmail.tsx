import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  MailCheck, 
  LogIn, 
  ShieldCheck, 
  Shield 
} from 'lucide-react';

export function CheckEmail() {
  const location = useLocation();
  const email = location.state?.email || 'your email';

  return (
    <div className="min-h-screen flex flex-col bg-background font-body text-on-background relative overflow-hidden">
      {/* TopAppBar Fragment */}
      <header className="fixed top-0 w-full bg-slate-50 border-b border-slate-200/50 z-50">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tight text-slate-900 font-headline">
            Indigo Ledger
          </div>
          <div className="flex items-center space-x-2 text-slate-500 font-medium text-sm">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Secure Portal</span>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center px-4 pt-16 pb-24 relative z-10">
        {/* Asymmetric Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-tertiary/5 rounded-full blur-3xl" />
        </div>

        {/* Central Confirmation Card */}
        <div className="w-full max-w-md">
          <div className="bg-surface-container-low p-1 rounded-2xl shadow-sm">
            <div className="bg-white rounded-2xl p-8 md:p-10 flex flex-col items-center text-center">
              {/* Icon Container with Tonal Depth */}
              <div className="w-16 h-16 bg-primary-fixed flex items-center justify-center rounded-2xl mb-8">
                <MailCheck className="text-primary w-10 h-10" />
              </div>

              {/* Editorial Hierarchy */}
              <h1 className="font-headline text-2xl md:text-3xl font-extrabold tracking-tight text-on-surface mb-4">
                Check your email
              </h1>
              <p className="text-on-surface-variant text-base leading-relaxed mb-8">
                We've sent a password reset link to <span className="font-semibold text-on-surface">{email}</span>. Please check your inbox and follow the instructions to create a new password.
              </p>

              {/* Primary Action */}
              <Link 
                to="/login"
                className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-3 px-6 rounded-xl font-semibold tracking-wide hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mb-6"
              >
                <LogIn className="w-4 h-4" />
                Back to Login
              </Link>

              {/* Secondary Link */}
              <p className="text-on-surface-variant text-sm">
                Didn't receive the email? 
                <button className="text-primary font-bold hover:underline transition-all ml-1">
                  Click to resend
                </button>
              </p>
            </div>
          </div>

          {/* Supporting Data/Security Badge */}
          <div className="mt-8 flex items-center justify-center gap-6 opacity-60">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-label uppercase tracking-widest">End-to-End Encrypted</span>
            </div>
            <div className="h-4 w-px bg-outline-variant/30" />
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span className="text-xs font-label uppercase tracking-widest">ISO 27001 Certified</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Fragment */}
      <footer className="fixed bottom-0 w-full bg-transparent">
        <div className="flex flex-row justify-center space-x-8 py-8 w-full opacity-60 font-label text-xs font-medium uppercase tracking-wider text-slate-400">
          <a href="#" className="hover:text-slate-900 transition-all">Privacy Policy</a>
          <a href="#" className="hover:text-slate-900 transition-all">Terms of Service</a>
          <a href="#" className="hover:text-slate-900 transition-all">Support</a>
        </div>
      </footer>
    </div>
  );
}
