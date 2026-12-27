import React from 'react';
import { Lock, LogOut, ArrowLeft, ShieldAlert, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBrand } from '../../context/BrandContext';
import { TMLogo } from '../common/TMLogo';

interface AdminAuthGateProps {
  onReturnHome: () => void;
  children: React.ReactNode;
}

export const AdminAuthGate: React.FC<AdminAuthGateProps> = ({ onReturnHome, children }) => {
  const { settings } = useBrand();
  const {
    authReady,
    roleLoading,
    user,
    isAuthorized,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();

  if (!authReady || roleLoading) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-20 text-center space-y-4">
        <Loader2 className="w-7 h-7 text-[#004D3A] animate-spin" />
        <p className="text-xs uppercase tracking-[0.2em] text-[#0D0D0D]/60 font-semibold">
          Verifying access credentials...
        </p>
      </div>
    );
  }

  if (user && isAuthorized) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 font-sans">
      <div className="w-full max-w-md bg-white border border-black/10 rounded-lg shadow-lg overflow-hidden">
        <div className="bg-[#083628] text-[#F7F4EE] px-8 py-8 text-center space-y-3 border-b border-[#C8A35B44]">
          <TMLogo size="md" showWordmark={false} customLogoUrl={settings.customLogoUrl} />
          <div className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
            <Lock className="w-3 h-3" />
            <span>Restricted Staff Portal</span>
          </div>
          <h1 className="font-editorial text-3xl font-bold text-[#F7F4EE]">
            {user ? 'Access Restricted' : 'Administrator Sign-In'}
          </h1>
        </div>

        <div className="p-8 space-y-5">
          {authError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-800 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{authError}</span>
            </div>
          )}

          {!user ? (
            <>
              <p className="text-xs text-[#0D0D0D]/70 leading-relaxed text-center">
                This management console is restricted exclusively to the TM Brand Creator and
                authorized Administrators. Sign in with an approved Google account to continue.
              </p>

              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="w-full py-3.5 px-4 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-3 shadow-sm"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#F7F4EE"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </>
          ) : (
            <>
              <div className="p-4 bg-[#F7F4EE] border border-[#C8A35B55] rounded-md text-xs space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[#004D3A] font-bold block">
                  Signed In Account
                </span>
                <span className="font-mono text-[#0D0D0D] break-all block">{user.email}</span>
                {!user.emailVerified && (
                  <p className="text-red-700 text-[11px] pt-1">
                    Your email address is not verified. Verify your account before requesting access.
                  </p>
                )}
              </div>

              <p className="text-xs text-[#0D0D0D]/70 leading-relaxed text-center">
                This account does not have Creator or Administrator permissions. Ask the storefront
                creator to authorize your email address, or sign in with an authorized account.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="flex-1 py-2.5 px-4 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
                >
                  Switch Account
                </button>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="py-2.5 px-4 bg-white border border-black/15 hover:bg-black/5 text-[#0D0D0D] text-xs font-semibold uppercase tracking-wider rounded transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-black/10 text-center">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 text-xs text-[#004D3A] hover:text-[#083628] font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Storefront</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
