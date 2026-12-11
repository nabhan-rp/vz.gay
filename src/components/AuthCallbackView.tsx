import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';
import type { Language } from '../data/i18n';
import { completeVzPkceCallback, VZ_ACCOUNT_URLS } from '../lib/vzAuth';

interface AuthCallbackViewProps {
  lang: Language;
  onNavigate: (to: string) => void;
}

export function AuthCallbackView({ lang, onNavigate }: AuthCallbackViewProps) {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    let active = true;

    async function runCallback() {
      const search = typeof window !== 'undefined' ? window.location.search : '';
      const result = await completeVzPkceCallback(search);

      if (!active) return;

      if (result.ok) {
        setStatus('success');
        window.setTimeout(() => {
          if (active) {
            onNavigate(result.returnTo || '/');
          }
        }, 700);
      } else {
        setStatus('error');
        setErrorMessage(
          result.errorMessage ||
            (lang === 'id'
              ? 'Tidak dapat menyelesaikan proses masuk Akun VZ.'
              : 'Unable to complete Akun VZ sign-in.')
        );
      }
    }

    void runCallback();

    return () => {
      active = false;
    };
  }, [lang, onNavigate]);

  return (
    <section className="max-w-[540px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] text-center">
        {status === 'loading' && (
          <>
            <Loader2 className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400 animate-spin" />
            <h1 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
              {lang === 'id' ? 'Menyelesaikan Masuk Akun VZ...' : 'Completing Akun VZ Sign-In...'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'id'
                ? 'Mohon tunggu sebentar selagi sesi akun Anda diverifikasi.'
                : 'Please wait a moment while your account session is verified.'}
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 className="w-9 h-9 mx-auto text-emerald-600 dark:text-emerald-400" />
            <h1 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
              {lang === 'id' ? 'Berhasil Masuk ke Akun VZ' : 'Signed In to Akun VZ'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'id'
                ? 'Anda akan segera diarahkan kembali ke portal vz.gay.'
                : 'Redirecting you back to the vz.gay portal.'}
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <ShieldAlert className="w-9 h-9 mx-auto text-amber-600 dark:text-amber-400" />
            <h1 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
              {lang === 'id' ? 'Verifikasi Masuk Belum Selesai' : 'Sign-In Verification Incomplete'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{errorMessage}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={VZ_ACCOUNT_URLS.login}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors"
              >
                <span>{lang === 'id' ? 'Masuk di accounts.vz.gay' : 'Sign In at accounts.vz.gay'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-[#1C202B] dark:hover:bg-[#252B3B] rounded-lg transition-colors cursor-pointer"
              >
                <span>{lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
