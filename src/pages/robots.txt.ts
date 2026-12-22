import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('/sitemap.xml', site ?? 'https://www.oscine.app').href
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
