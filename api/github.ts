/**
 * Optional Serverless Proxy for GitHub REST API (e.g. Vercel Functions).
 * Keeps GITHUB_TOKEN strictly on the server via process.env.GITHUB_TOKEN
 * when higher authenticated rate limits (5,000 req/hr) are desired.
 * Configure VITE_GITHUB_PROXY_URL=/api/github to enable.
 */
export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/github/, '') || '/';
  const targetUrl = `https://api.github.com${path}${url.search}`;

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

  return new Response(body, {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('Content-Type') ?? 'application/json',
      'X-RateLimit-Limit': upstream.headers.get('X-RateLimit-Limit') ?? '',
      'X-RateLimit-Remaining': upstream.headers.get('X-RateLimit-Remaining') ?? '',
      'X-RateLimit-Reset': upstream.headers.get('X-RateLimit-Reset') ?? '',
      'Cache-Control': 's-maxage=300, stale-while-revalidate=600',
    },
  });
}

