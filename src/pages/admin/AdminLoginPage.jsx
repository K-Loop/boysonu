import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLock, FiShield, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const {
    isAuthenticated,
    isEnvConfigured,
    hasDevPasscode,
    setupDevPasscode,
    login,
  } = useAuth();

  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const isFirstTimeDevSetup = !isEnvConfigured && !hasDevPasscode;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isFirstTimeDevSetup) {
        if (passcode.length < 4) {
          setError('Passcode must be at least 4 characters.');
          setLoading(false);
          return;
        }
        if (passcode !== confirmPasscode) {
          setError('Passcodes do not match.');
          setLoading(false);
          return;
        }
        await setupDevPasscode(passcode);
        navigate('/admin', { replace: true });
      } else {
        const ok = await login(passcode);
        if (ok) {
          navigate('/admin', { replace: true });
        } else {
          setError('Invalid passcode. Please try again.');
        }
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070b] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl border border-white/15 bg-[#080d17] p-7 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-full bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-400">
              <FiLock className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-white">
                Studio Admin
              </h1>
              <p className="text-xs text-slate-400">Creativeboysonu CMS</p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            <span>Site</span>
          </Link>
        </div>

        {/* Security Notice */}
        <div className="mb-6 rounded-xl border border-amber-400/25 bg-amber-500/[0.06] p-3.5 text-xs text-amber-200/90 flex gap-2.5">
          <FiShield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            {isEnvConfigured ? (
              <span>
                Environment passcode configured via <code>VITE_ADMIN_PASSCODE</code>.
              </span>
            ) : (
              <span>
                <strong>Local Development Mode:</strong> No backend auth server is
                connected. Passcode hash is stored locally in your browser. Do not
                use this mode as production security.
              </span>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              {isFirstTimeDevSetup
                ? 'Create Local Admin Passcode (min 4 chars)'
                : 'Enter Admin Passcode'}
            </label>
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-400/60"
            />
          </div>

          {isFirstTimeDevSetup && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Confirm Passcode
              </label>
              <input
                type="password"
                required
                value={confirmPasscode}
                onChange={(e) => setConfirmPasscode(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-400/60"
              />
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3 py-2">
              <FiAlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#1d9bf0] to-[#0ea5e9] hover:from-sky-400 hover:to-blue-500 shadow-[0_0_24px_rgba(46,163,255,0.4)] transition-all cursor-pointer disabled:opacity-60"
          >
            {loading
              ? 'Verifying...'
              : isFirstTimeDevSetup
              ? 'Initialize Local Admin & Enter'
              : 'Unlock Dashboard'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
