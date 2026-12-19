import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { FEATURE_TABS } from '../data/features'

const STATIC_ROUTES = ['/', '/download/', '/changelog/', '/disclosure/', '/learn/']

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://www.oscine.app')
  const learnPages = (await getCollection('learn')).sort((a, b) => a.data.order - b.data.order)

  // /features is intentionally omitted: it is a noindex redirect shim to the default tab.
  // Trailing slashes match Astro's directory-format canonical URLs.
  const paths = [
    ...STATIC_ROUTES,
    ...FEATURE_TABS.map((tab) => `/features/${tab.slug}/`),
    ...learnPages.map((page) => `/learn/${page.id}/`)
  ]

  const urls = paths
    .map((path) => `  <url><loc>${escapeXml(new URL(path, origin).href)}</loc></url>`)
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  })
}
