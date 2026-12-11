import type { CloudflareEnv, D1Database, PagesFunction } from '../../types';

export interface InternalUserSummaryResponse {
  serviceId: 'vz-portal';
  status: 'active';
  headline: string;
  itemCount: number;
  lastActivityAt: string | null;
  highlights: Array<{ label: string; value: string }>;
}

const FORBIDDEN_SQL_MUTATION_RE =
  /\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE|PRAGMA|ATTACH|DETACH|VACUUM|REINDEX|BEGIN|COMMIT|ROLLBACK)\b/i;

/**
 * Runtime SQL guard enforcing strictly read-only parameterized SELECT queries
 * scoped with a WHERE clause.
 */
export function assertReadOnlySelectSql(sql: string): { safe: boolean; reason?: string } {
  const normalized = sql.trim();
  if (!normalized) {
    return { safe: false, reason: 'EMPTY_SQL' };
  }
  if (normalized.includes(';')) {
    return { safe: false, reason: 'MULTI_STATEMENT_NOT_ALLOWED' };
  }
  if (!/^SELECT\b/i.test(normalized)) {
    return { safe: false, reason: 'MUST_BE_SELECT' };
  }
  if (FORBIDDEN_SQL_MUTATION_RE.test(normalized)) {
    return { safe: false, reason: 'MUTATION_KEYWORD_BLOCKED' };
  }
  if (!/\bWHERE\b/i.test(normalized) || !normalized.includes('?')) {
    return { safe: false, reason: 'PARAMETERIZED_WHERE_REQUIRED' };
  }
  return { safe: true };
}

/**
 * Constant-time string comparison resistant to timing side-channels.
 */
export function timingSafeEqual(provided: string, expected: string): boolean {
  const encoder = new TextEncoder();
  const a = encoder.encode(provided);
  const b = encoder.encode(expected);
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i += 1) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return diff === 0;
}

async function runReadOnlyFirst<T>(
  db: D1Database,
  sql: string,
  params: unknown[]
): Promise<T | null> {
  const guard = assertReadOnlySelectSql(sql);
  if (!guard.safe) {
    throw new Error(`READ_ONLY_SQL_GUARD_REJECTED:${guard.reason}`);
  }
  return db
    .prepare(sql)
    .bind(...params)
    .first<T>();
}

function normalizeHeader(value: string | null): string {
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeIsoTimestamp(value: string | null | undefined): string | null {
  if (!value || typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const parsed = Date.parse(trimmed);
  if (Number.isNaN(parsed)) return null;
  return new Date(parsed).toISOString();
}

function pickLatestIso(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return Date.parse(a) >= Date.parse(b) ? a : b;
}

function jsonResponse(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function handleInternalUserSummary(
  request: Request,
  env: CloudflareEnv
): Promise<Response> {
  if (request.method !== 'GET') {
    return jsonResponse({ error: 'Method Not Allowed' }, 405);
  }

  const configuredSecret =
    typeof env.INTERNAL_RPC_SECRET === 'string' ? env.INTERNAL_RPC_SECRET.trim() : '';
  const providedSecret = normalizeHeader(request.headers.get('X-VZ-Internal-Secret'));

  if (!configuredSecret || !providedSecret || !timingSafeEqual(providedSecret, configuredSecret)) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }

  const userSub = normalizeHeader(request.headers.get('X-VZ-User-Sub'));
  const legacySub = normalizeHeader(request.headers.get('X-VZ-Legacy-Sub'));
  const userEmail = normalizeHeader(request.headers.get('X-VZ-User-Email')).toLowerCase();
  const vzMail = normalizeHeader(
    request.headers.get('X-VZ-Mail') || request.headers.get('X-VZ-User-VzMail')
  ).toLowerCase();

  const subCandidates = Array.from(new Set([userSub, legacySub].filter(Boolean)));
  const emailCandidates = Array.from(new Set([userEmail, vzMail].filter(Boolean)));

  let itemCount = 0;
  let lastActivityAt: string | null = null;

  if (env.DB && (subCandidates.length > 0 || emailCandidates.length > 0)) {
    const whereClauses: string[] = [];
    const params: string[] = [];

    for (const sub of subCandidates) {
      whereClauses.push('user_sub = ?');
      params.push(sub);
      whereClauses.push('legacy_auth0_sub = ?');
      params.push(sub);
    }

    for (const email of emailCandidates) {
      whereClauses.push('LOWER(user_email) = ?');
      params.push(email);
    }

    const whereSql = whereClauses.join(' OR ');

    try {
      const bookmarkRow = await runReadOnlyFirst<{
        total: number | string | null;
        last_activity_at: string | null;
      }>(
        env.DB,
        `SELECT COUNT(DISTINCT service_id) AS total, MAX(updated_at) AS last_activity_at FROM user_bookmarks WHERE ${whereSql}`,
        params
      );

      if (bookmarkRow) {
        const parsedCount = Number(bookmarkRow.total ?? 0);
        itemCount = Number.isFinite(parsedCount) && parsedCount > 0 ? Math.floor(parsedCount) : 0;
        lastActivityAt = normalizeIsoTimestamp(bookmarkRow.last_activity_at);
      }
    } catch {
      // Table may not yet be migrated on a fresh D1 database; degrade cleanly to 0
    }

    try {
      const prefRow = await runReadOnlyFirst<{
        last_activity_at: string | null;
      }>(
        env.DB,
        `SELECT MAX(updated_at) AS last_activity_at FROM user_preferences WHERE ${whereSql}`,
        params
      );

      if (prefRow?.last_activity_at) {
        lastActivityAt = pickLatestIso(
          lastActivityAt,
          normalizeIsoTimestamp(prefRow.last_activity_at)
        );
      }
    } catch {
      // Optional preferences table may not yet exist
    }
  }

  const headline =
    itemCount > 0
      ? `${itemCount} layanan favorit tersimpan di portal vz.gay`
      : 'Belum ada layanan favorit tersimpan di portal vz.gay';

  const summary: InternalUserSummaryResponse = {
    serviceId: 'vz-portal',
    status: 'active',
    headline,
    itemCount,
    lastActivityAt,
    highlights: [
      {
        label: 'Layanan favorit',
        value: String(itemCount),
      },
    ],
  };

  return jsonResponse(summary, 200);
}

export const onRequest: PagesFunction = async ({ request, env }) => {
  return handleInternalUserSummary(request, env);
};
