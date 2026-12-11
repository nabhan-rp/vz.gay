import { useEffect, useState } from 'react';
import {
  clearVzSession,
  getCurrentVzSession,
  startVzPkceLogin,
  subscribeVzSession,
  type VzAuthSession,
} from '../lib/vzAuth';

export function useVzAuth() {
  const [session, setSession] = useState<VzAuthSession | null>(() => getCurrentVzSession());

  useEffect(() => {
    return subscribeVzSession(setSession);
  }, []);

  return {
    session,
    user: session?.user ?? null,
    isAuthenticated: Boolean(session?.accessToken),
    signIn: startVzPkceLogin,
    signOut: clearVzSession,
  };
}
