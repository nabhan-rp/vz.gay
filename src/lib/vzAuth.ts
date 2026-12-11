/**
 * Akun VZ OIDC Authorization Code + PKCE (S256) client for vz.gay.
 * - Issuer: https://accounts.vz.gay (discovery: /.well-known/openid-configuration)
 * - Public client (no client_secret ever stored in frontend)
 * - Ephemeral state + PKCE verifier stored strictly in sessionStorage during handshake
 * - Active session tokens held only in memory (never written to localStorage)
 */

export interface VzOidcConfig {
  issuer: string;
  clientId: string;
  redirectUri: string;
  scopes: string;
  accountPortalUrl: string;
}

export interface VzOidcDiscoveryDocument {
  issuer: string;
  authorization_endpoint: string;
  token_endpoint: string;
  userinfo_endpoint: string;
  jwks_uri?: string;
  end_session_endpoint?: string;
}

export interface VzUserProfile {
  sub: string;
  name?: string;
  preferred_username?: string;
  email?: string;
  picture?: string;
  vz_mail?: string;
}

export interface VzAuthSession {
  accessToken: string;
  idToken?: string;
  expiresAt: number | null;
  user: VzUserProfile;
}

const DEFAULT_ISSUER = 'https://accounts.vz.gay';
const DEFAULT_CLIENT_ID = 'vzportal';
const DEFAULT_REDIRECT_URI = 'https://vz.gay/auth/callback';
const DEFAULT_ACCOUNT_PORTAL = 'https://myaccount.vz.gay';
const DEFAULT_SCOPES = 'openid profile email';

const PKCE_STATE_KEY = 'vz_oidc_pkce_state';
const PKCE_VERIFIER_KEY = 'vz_oidc_pkce_verifier';
const PKCE_RETURN_TO_KEY = 'vz_oidc_return_to';

function readEnv(key: string): string | undefined {
  try {
    const metaEnv = (import.meta as { env?: Record<string, string | undefined> }).env;
    const val = metaEnv?.[key];
    return typeof val === 'string' && val.trim() ? val.trim() : undefined;
  } catch {
    return undefined;
  }
}

export function getVzOidcConfig(): VzOidcConfig {
  const issuer = (readEnv('VITE_VZ_OIDC_ISSUER') || DEFAULT_ISSUER).replace(/\/+$/, '');
  const clientId = readEnv('VITE_VZ_OIDC_CLIENT_ID') || DEFAULT_CLIENT_ID;
  const redirectUri = readEnv('VITE_VZ_OIDC_REDIRECT_URI') || DEFAULT_REDIRECT_URI;
  const accountPortalUrl = (
    readEnv('VITE_ACCOUNT_PORTAL_URL') || DEFAULT_ACCOUNT_PORTAL
  ).replace(/\/+$/, '');

  return {
    issuer,
    clientId,
    redirectUri,
    scopes: DEFAULT_SCOPES,
    accountPortalUrl,
  };
}

export const VZ_ACCOUNT_URLS = {
  login: DEFAULT_ISSUER,
  register: `${DEFAULT_ISSUER}/register`,
  manageAccount: DEFAULT_ACCOUNT_PORTAL,
} as const;

let cachedDiscovery: { issuer: string; doc: VzOidcDiscoveryDocument } | null = null;
let inMemorySession: VzAuthSession | null = null;
const sessionListeners = new Set<(session: VzAuthSession | null) => void>();

function notifySessionListeners() {
  for (const listener of sessionListeners) {
    listener(inMemorySession);
  }
}

export function getCurrentVzSession(): VzAuthSession | null {
  if (inMemorySession?.expiresAt && Date.now() >= inMemorySession.expiresAt) {
    inMemorySession = null;
    notifySessionListeners();
    return null;
  }
  return inMemorySession;
}

export function setCurrentVzSession(session: VzAuthSession | null): void {
  inMemorySession = session;
  notifySessionListeners();
}

export function subscribeVzSession(
  listener: (session: VzAuthSession | null) => void
): () => void {
  sessionListeners.add(listener);
  return () => {
    sessionListeners.delete(listener);
  };
}

export function clearVzSession(): void {
  inMemorySession = null;
  clearPkceHandshakeStorage();
  notifySessionListeners();
}

export function clearPkceHandshakeStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(PKCE_STATE_KEY);
    window.sessionStorage.removeItem(PKCE_VERIFIER_KEY);
    window.sessionStorage.removeItem(PKCE_RETURN_TO_KEY);
  } catch {
    // Ignore storage access restrictions
  }
}

export function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function generateRandomBase64Url(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export async function derivePkceChallengeS256(codeVerifier: string): Promise<string> {
  const encoded = new TextEncoder().encode(codeVerifier);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return base64UrlEncode(new Uint8Array(digest));
}

export function constantTimeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  const maxLen = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < maxLen; i += 1) {
    diff |= (aBytes[i] ?? 0) ^ (bBytes[i] ?? 0);
  }
  return diff === 0;
}

export function getFallbackDiscovery(issuer: string): VzOidcDiscoveryDocument {
  const base = issuer.replace(/\/+$/, '');
  return {
    issuer: base,
    authorization_endpoint: `${base}/oauth/authorize`,
    token_endpoint: `${base}/oauth/token`,
    userinfo_endpoint: `${base}/oauth/userinfo`,
    jwks_uri: `${base}/.well-known/jwks.json`,
  };
}

export async function discoverVzOidc(
  issuer = getVzOidcConfig().issuer
): Promise<VzOidcDiscoveryDocument> {
  const normalized = issuer.replace(/\/+$/, '');
  if (cachedDiscovery && cachedDiscovery.issuer === normalized) {
    return cachedDiscovery.doc;
  }

  const fallback = getFallbackDiscovery(normalized);
  try {
    const response = await fetch(`${normalized}/.well-known/openid-configuration`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      return fallback;
    }
    const raw = (await response.json()) as Partial<VzOidcDiscoveryDocument>;
    const doc: VzOidcDiscoveryDocument = {
      issuer: typeof raw.issuer === 'string' && raw.issuer ? raw.issuer : fallback.issuer,
      authorization_endpoint:
        typeof raw.authorization_endpoint === 'string' && raw.authorization_endpoint
          ? raw.authorization_endpoint
          : fallback.authorization_endpoint,
      token_endpoint:
        typeof raw.token_endpoint === 'string' && raw.token_endpoint
          ? raw.token_endpoint
          : fallback.token_endpoint,
      userinfo_endpoint:
        typeof raw.userinfo_endpoint === 'string' && raw.userinfo_endpoint
          ? raw.userinfo_endpoint
          : fallback.userinfo_endpoint,
      jwks_uri: typeof raw.jwks_uri === 'string' ? raw.jwks_uri : fallback.jwks_uri,
      end_session_endpoint:
        typeof raw.end_session_endpoint === 'string' ? raw.end_session_endpoint : undefined,
    };
    cachedDiscovery = { issuer: normalized, doc };
    return doc;
  } catch {
    return fallback;
  }
}

export async function buildVzAuthorizeRequest(options?: {
  config?: VzOidcConfig;
  discovery?: VzOidcDiscoveryDocument;
  prompt?: 'login' | 'consent' | 'none';
}): Promise<{
  authorizeUrl: string;
  state: string;
  codeVerifier: string;
  codeChallenge: string;
}> {
  const config = options?.config || getVzOidcConfig();
  const discovery = options?.discovery || (await discoverVzOidc(config.issuer));
  const state = generateRandomBase64Url(24);
  const codeVerifier = generateRandomBase64Url(48);
  const codeChallenge = await derivePkceChallengeS256(codeVerifier);

  const url = new URL(discovery.authorization_endpoint);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('client_id', config.clientId);
  url.searchParams.set('redirect_uri', config.redirectUri);
  url.searchParams.set('scope', config.scopes);
  url.searchParams.set('state', state);
  url.searchParams.set('code_challenge', codeChallenge);
  url.searchParams.set('code_challenge_method', 'S256');
  if (options?.prompt) {
    url.searchParams.set('prompt', options.prompt);
  }

  return {
    authorizeUrl: url.toString(),
    state,
    codeVerifier,
    codeChallenge,
  };
}

export async function startVzPkceLogin(returnTo = '/'): Promise<void> {
  if (typeof window === 'undefined') return;
  const safeReturnTo = returnTo.startsWith('/') && !returnTo.startsWith('//') ? returnTo : '/';
  const { authorizeUrl, state, codeVerifier } = await buildVzAuthorizeRequest();

  window.sessionStorage.setItem(PKCE_STATE_KEY, state);
  window.sessionStorage.setItem(PKCE_VERIFIER_KEY, codeVerifier);
  window.sessionStorage.setItem(PKCE_RETURN_TO_KEY, safeReturnTo);

  window.location.assign(authorizeUrl);
}

export interface VzCallbackResult {
  ok: boolean;
  session?: VzAuthSession;
  returnTo: string;
  errorMessage?: string;
}

export async function completeVzPkceCallback(search: string): Promise<VzCallbackResult> {
  const params = new URLSearchParams(search);
  const errorParam = params.get('error');
  const code = params.get('code');
  const returnedState = params.get('state');

  const storedState =
    typeof window !== 'undefined' ? window.sessionStorage.getItem(PKCE_STATE_KEY) : null;
  const codeVerifier =
    typeof window !== 'undefined' ? window.sessionStorage.getItem(PKCE_VERIFIER_KEY) : null;
  const rawReturnTo =
    typeof window !== 'undefined' ? window.sessionStorage.getItem(PKCE_RETURN_TO_KEY) : null;
  const returnTo =
    rawReturnTo && rawReturnTo.startsWith('/') && !rawReturnTo.startsWith('//')
      ? rawReturnTo
      : '/';

  // Always clear ephemeral handshake state once consumed
  clearPkceHandshakeStorage();

  if (errorParam) {
    return {
      ok: false,
      returnTo,
      errorMessage: params.get('error_description') || errorParam,
    };
  }

  if (!code || !returnedState || !storedState || !codeVerifier) {
    return {
      ok: false,
      returnTo,
      errorMessage: 'Sesi verifikasi masuk tidak ditemukan atau sudah kedaluwarsa.',
    };
  }

  if (!constantTimeEqual(returnedState, storedState)) {
    return {
      ok: false,
      returnTo,
      errorMessage: 'Parameter keamanan sesi tidak valid. Silakan ulangi proses masuk.',
    };
  }

  const config = getVzOidcConfig();
  const discovery = await discoverVzOidc(config.issuer);

  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: config.redirectUri,
    client_id: config.clientId,
    code_verifier: codeVerifier,
  });

  const tokenRes = await fetch(discovery.token_endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body: body.toString(),
  });

  if (!tokenRes.ok) {
    return {
      ok: false,
      returnTo,
      errorMessage: 'Gagal menyelesaikan verifikasi akun. Silakan coba masuk kembali.',
    };
  }

  const tokenPayload = (await tokenRes.json()) as {
    access_token?: string;
    id_token?: string;
    expires_in?: number;
  };

  if (!tokenPayload.access_token) {
    return {
      ok: false,
      returnTo,
      errorMessage: 'Respon sesi akun tidak lengkap. Silakan coba masuk kembali.',
    };
  }

  let profile: VzUserProfile = { sub: '' };
  try {
    const userInfoRes = await fetch(discovery.userinfo_endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${tokenPayload.access_token}`,
        Accept: 'application/json',
      },
    });
    if (userInfoRes.ok) {
      const userData = (await userInfoRes.json()) as Partial<VzUserProfile>;
      profile = {
        sub: typeof userData.sub === 'string' ? userData.sub : '',
        name: typeof userData.name === 'string' ? userData.name : undefined,
        preferred_username:
          typeof userData.preferred_username === 'string'
            ? userData.preferred_username
            : undefined,
        email: typeof userData.email === 'string' ? userData.email : undefined,
        picture: typeof userData.picture === 'string' ? userData.picture : undefined,
        vz_mail: typeof userData.vz_mail === 'string' ? userData.vz_mail : undefined,
      };
    }
  } catch {
    // Allow session completion even if optional userinfo fetch is temporarily unreachable
  }

  const expiresAt =
    typeof tokenPayload.expires_in === 'number' && tokenPayload.expires_in > 0
      ? Date.now() + tokenPayload.expires_in * 1000
      : null;

  const session: VzAuthSession = {
    accessToken: tokenPayload.access_token,
    idToken: tokenPayload.id_token,
    expiresAt,
    user: profile,
  };

  setCurrentVzSession(session);
  return {
    ok: true,
    session,
    returnTo,
  };
}
