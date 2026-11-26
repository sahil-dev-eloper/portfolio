/**
 * Vercel Serverless Function proxy for GitHub REST API.
 * - Uses process.env.GITHUB_TOKEN on the server if configured (5,000 req/hr).
 * - Even without a token, caches responses on Vercel's Edge CDN (s-maxage=900)
 *   so mobile visitors on shared carrier IPs don't hit per-IP rate limits.
 */
interface NodeReq {
  url?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface NodeRes {
  status: (code: number) => NodeRes;
  setHeader: (name: string, value: string) => void;
  send: (body: string) => void;
}

export default async function handler(req: NodeReq, res: NodeRes): Promise<void> {
  try {
    const reqUrl = new URL(req.url || '/', 'http://localhost');
    const pathParam = reqUrl.searchParams.get('path') || '';

    // Allow either /api/github?path=/users/... or /api/github/users/...
    const cleanPath = pathParam
      ? pathParam.startsWith('/')
        ? pathParam
        : `/${pathParam}`
      : reqUrl.pathname.replace(/^\/api\/github/, '') || '/';

    if (!cleanPath.startsWith('/users/') && !cleanPath.startsWith('/repos/')) {
      res.status(400).send(JSON.stringify({ message: 'Unsupported GitHub API path' }));
      return;
    }

    reqUrl.searchParams.delete('path');
    const qs = reqUrl.searchParams.toString();
    const targetUrl = `https://api.github.com${cleanPath}${qs ? `?${qs}` : ''}`;

    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'sahil-portfolio-proxy',
    };

    const token = process.env.GITHUB_TOKEN;
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const upstream = await fetch(targetUrl, { headers });
    const body = await upstream.text();

    res.setHeader(
      'Content-Type',
      upstream.headers.get('content-type') || 'application/json; charset=utf-8'
    );

    const forwardHeaders = [
      'x-ratelimit-limit',
      'x-ratelimit-remaining',
      'x-ratelimit-reset',
      'link',
    ];
    for (const h of forwardHeaders) {
      const val = upstream.headers.get(h);
      if (val) res.setHeader(h, val);
    }

    if (upstream.ok) {
      res.setHeader(
        'Cache-Control',
        'public, s-maxage=900, stale-while-revalidate=3600'
      );
    } else {
      res.setHeader('Cache-Control', 'no-store');
    }

    res.status(upstream.status).send(body);
  } catch (err) {
    res
      .status(502)
      .send(
        JSON.stringify({
          message: err instanceof Error ? err.message : 'GitHub proxy error',
        })
      );
  }
}
