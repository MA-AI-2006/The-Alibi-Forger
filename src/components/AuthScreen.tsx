import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Loader2,
  Mail,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { HERO_DESK_IMAGE } from '../data/mysteryData';
import { InvestigatorProfile } from '../types/game';

interface AuthScreenProps {
  currentProfile: InvestigatorProfile | null;
  onSignInDemo: (profile: InvestigatorProfile) => void;
  onSignInFirebase?: (profile: InvestigatorProfile) => void;
  onSignOut: () => void;
  onBack: () => void;
}

function buildFirebaseProfile(user: User, fallbackName?: string): InvestigatorProfile {
  return {
    uid: user.uid,
    name: user.displayName || fallbackName || user.email?.split('@')[0] || 'Investigator',
    email: user.email || '',
    mode: 'firebase',
    signedInAt: new Date().toISOString(),
  };
}

function formatFirebaseAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';

  if (code === 'auth/unauthorized-domain') {
    const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
    return `Domain "${host}" is not authorized in Firebase Auth yet. Add it under Firebase Console → Authentication → Settings → Authorized domains.`;
  }
  if (code === 'auth/operation-not-allowed') {
    return 'This sign-in provider is not enabled yet in Firebase Console → Authentication → Sign-in method.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect email or password for this investigator account.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Switch to Sign In instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Password must be at least 6 characters long.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Sign-in window was closed before completing authentication.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Pop-up was blocked by the browser. Allow pop-ups for this site and try again.';
  }
  return err instanceof Error ? err.message : 'Unable to authenticate with Firebase right now.';
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  currentProfile,
  onSignInDemo,
  onSignInFirebase,
  onSignOut,
  onBack,
}) => {
  const [mode, setMode] = useState<'signin' | 'register' | 'forgot'>('signin');
  const [name, setName] = useState(currentProfile?.name || 'Inspector Julian Vance');
  const [email, setEmail] = useState(currentProfile?.email || '');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'success'; text: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setFeedback({ kind: 'error', text: 'Enter your email address to continue.' });
      return;
    }

    setBusy(true);
    try {
      if (mode === 'forgot') {
        await sendPasswordResetEmail(auth, trimmedEmail);
        setFeedback({
          kind: 'success',
          text: `Password reset email sent to ${trimmedEmail}. Check your inbox to reset credentials.`,
        });
        return;
      }

      if (!password.trim()) {
        setFeedback({ kind: 'error', text: 'Enter your password to continue.' });
        return;
      }

      if (mode === 'register') {
        const cleanName = name.trim() || trimmedEmail.split('@')[0] || 'Investigator';
        const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
        if (cleanName) {
          await updateProfile(cred.user, { displayName: cleanName });
        }
        const profile = buildFirebaseProfile(cred.user, cleanName);
        onSignInFirebase?.(profile);
        setFeedback({
          kind: 'success',
          text: `Registered and connected to Firebase Cloud (${profile.email}).`,
        });
      } else {
        const cred = await signInWithEmailAndPassword(auth, trimmedEmail, password);
        const profile = buildFirebaseProfile(cred.user);
        onSignInFirebase?.(profile);
        setFeedback({
          kind: 'success',
          text: `Signed in to Firebase Cloud (${profile.email}).`,
        });
      }
    } catch (err) {
      setFeedback({ kind: 'error', text: formatFirebaseAuthError(err) });
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setFeedback(null);
    setBusy(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const profile = buildFirebaseProfile(cred.user);
      onSignInFirebase?.(profile);
      setFeedback({
        kind: 'success',
        text: `Connected with Google via Firebase (${profile.email}).`,
      });
    } catch (err) {
      setFeedback({ kind: 'error', text: formatFirebaseAuthError(err) });
    } finally {
      setBusy(false);
    }
  };

  const handleSignOutClick = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      if (currentProfile?.mode === 'firebase') {
        await signOut(auth);
      }
      onSignOut();
    } catch (err) {
      setFeedback({ kind: 'error', text: formatFirebaseAuthError(err) });
    } finally {
      setBusy(false);
    }
  };

  const enterLocalDemo = () => {
    const cleanName = name.trim() || 'Inspector Julian Vance';
    const cleanEmail = email.trim() || 'local.investigator@etoile.case';
    onSignInDemo({
      name: cleanName,
      email: cleanEmail,
      mode: 'local_demo',
      signedInAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#F3EBDD] text-[#302622] grid grid-cols-1 lg:grid-cols-2">
      {/* Left: Atmospheric Detective Desk Artwork */}
      <div className="relative min-h-[280px] lg:min-h-screen bg-[#1D1613] overflow-hidden flex flex-col justify-between p-8 md:p-12 text-[#FAF6ED]">
        <img
          src={HERO_DESK_IMAGE}
          alt="Investigation desk in warm chiaroscuro lighting"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,18,15,0.72) 0%, rgba(24,18,15,0.45) 50%, rgba(24,18,15,0.92) 100%)',
          }}
        />
        <div className="relative z-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs text-[#F3EBDD]/80 hover:text-[#FAF6ED] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Case Desk</span>
          </button>
        </div>

        <div className="relative z-10 max-w-md">
          <p className="text-xs tracking-[0.24em] uppercase text-[#B49A6A] mb-3">
            Bureau Archive Access · Cloud Sync
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#FAF6ED]">
            The Alibi Forger
          </h1>
          <p className="mt-4 font-serif italic text-lg text-[#C99D9B]">
            “Every lie leaves a trace. Every truth has a price.”
          </p>
        </div>
      </div>

      {/* Right: Luxury Editorial Sign-In Composition */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center p-6 md:p-12 lg:p-16 paper-grain"
      >
        <div className="w-full max-w-md bg-[#FAF6ED] border border-[#302622]/15 p-8 paper-shadow">
          <div className="flex items-center justify-between border-b border-[#302622]/10 pb-4">
            <div>
              <p className="text-xs font-mono text-[#713B46] uppercase tracking-wider">
                Investigator Credentials · my-projects-60959
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#302622]">
                {mode === 'signin'
                  ? 'Sign In to Dossier'
                  : mode === 'register'
                    ? 'Register Investigator'
                    : 'Reset Credentials'}
              </h2>
            </div>
          </div>

          {currentProfile && (
            <div className="mt-5 p-4 bg-[#F3EBDD] border border-[#B49A6A]/40 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#302622]">
                  Active: {currentProfile.name}
                </span>
                <span className="font-mono text-[#713B46]">
                  {currentProfile.mode === 'firebase' ? 'Firebase Cloud Sync' : 'Local Demo Mode'}
                </span>
              </div>
              <p className="mt-1 text-[#45413D]">{currentProfile.email}</p>
              <button
                type="button"
                disabled={busy}
                onClick={handleSignOutClick}
                className="mt-2 text-[#713B46] underline hover:text-[#302622] cursor-pointer disabled:opacity-50"
              >
                {currentProfile.mode === 'firebase'
                  ? 'Sign out of Firebase account'
                  : 'Sign out of local profile'}
              </button>
            </div>
          )}

          {/* Segmented mode tabs */}
          <div className="mt-6 flex gap-1 p-1 bg-[#F3EBDD] border border-[#302622]/10">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setFeedback(null);
              }}
              className={`flex-1 py-2 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'signin'
                  ? 'bg-[#FAF6ED] text-[#302622] shadow-sm'
                  : 'text-[#45413D] hover:text-[#302622]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setFeedback(null);
              }}
              className={`flex-1 py-2 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#FAF6ED] text-[#302622] shadow-sm'
                  : 'text-[#45413D] hover:text-[#302622]'
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('forgot');
                setFeedback(null);
              }}
              className={`flex-1 py-2 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'forgot'
                  ? 'bg-[#FAF6ED] text-[#302622] shadow-sm'
                  : 'text-[#45413D] hover:text-[#302622]'
              }`}
            >
              Recovery
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-[#45413D] mb-1.5">
                  Investigator Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Inspector Julian Vance"
                  className="w-full px-3.5 py-2.5 bg-[#F3EBDD]/60 border border-[#302622]/20 text-sm text-[#302622] focus:outline-none focus:border-[#713B46]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#45413D] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#45413D]/60 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="investigator@etoile-dossier.fr"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#F3EBDD]/60 border border-[#302622]/20 text-sm text-[#302622] focus:outline-none focus:border-[#713B46]"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <label className="block text-xs font-medium text-[#45413D] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#45413D]/60 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-[#F3EBDD]/60 border border-[#302622]/20 text-sm text-[#302622] focus:outline-none focus:border-[#713B46]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-2.5 px-4 bg-[#302622] hover:bg-[#45413D] text-[#FAF6ED] text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {busy && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {mode === 'signin'
                  ? 'Sign In with Cloud Account'
                  : mode === 'register'
                    ? 'Create Cloud Account'
                    : 'Send Recovery Link'}
              </span>
            </button>
          </form>

          <button
            type="button"
            disabled={busy}
            onClick={handleGoogleSignIn}
            className="mt-3 w-full py-2.5 px-4 bg-[#FAF6ED] hover:bg-[#F3EBDD] border border-[#302622]/20 text-[#302622] text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span>Continue with Google</span>
          </button>

          {feedback && (
            <div
              className={`mt-4 p-3 border text-xs text-[#302622] flex items-start gap-2.5 ${
                feedback.kind === 'success'
                  ? 'bg-[#ECEFE4] border-[#A6AC91]'
                  : 'bg-[#C99D9B]/20 border-[#713B46]/30'
              }`}
            >
              {feedback.kind === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-[#4A6B4E] shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="w-4 h-4 text-[#713B46] shrink-0 mt-0.5" />
              )}
              <p className="leading-relaxed">{feedback.text}</p>
            </div>
          )}

          {/* Clearly labeled Local Demo Mode */}
          <div className="mt-7 pt-6 border-t border-[#302622]/15">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#713B46]">
              Local Demo Mode Available
            </p>
            <p className="mt-1 text-xs text-[#45413D] leading-relaxed">
              Play immediately with browser persistence (all transcripts, forged evidence, and
              journal notes saved locally).
            </p>
            <div className="mt-3">
              <label className="block text-[11px] text-[#45413D] mb-1">
                Investigator Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-[#F3EBDD]/70 border border-[#302622]/20 text-xs text-[#302622] focus:outline-none focus:border-[#713B46]"
              />
            </div>
            <button
              type="button"
              onClick={enterLocalDemo}
              className="mt-3 w-full py-2.5 px-4 bg-[#713B46] hover:bg-[#824652] text-[#FAF6ED] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>Enter Local Demo Mode</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

