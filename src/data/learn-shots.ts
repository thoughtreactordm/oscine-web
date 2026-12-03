import { marked } from 'marked'
import sanitizeHtml from 'sanitize-html'

export type LearnSegment =
  | { type: 'markdown'; value: string }
  | { type: 'shot'; key: string }

const SHOT_COMMENT = /<!--\s*shot:\s*([a-z0-9-]+)\s*-->/gi

/** Alt text: one plain sentence of what is on screen, not the surface name. */
export const SHOT_ALTS: Record<string, string> = {
  'library-hero': "Oscine's library with the sidebar, a song list, and the now-playing bar.",
  'tunedeck-artist': 'The right-hand drawer open on the Artist tab beside the song list.',
  'tunedeck-track':
    'The right-hand drawer open on the Track tab, showing format, ReplayGain, and play counts.',
  'tunedeck-related':
    'The right-hand drawer on Related, listing the rest of the album and looser matches.',
  'theme-oscine-dark': 'The library window in a dark amber-on-taupe look.',
  'theme-oscine-light': 'The library window in a light amber-on-taupe look.',
  'theme-nocturne': 'The library window in a cold blue-grey look.',
  'theme-editor':
    'A Theme tokens window listing color-role ramps, with a WCAG check at the foot.',
  'curate-discover': 'Playlists on a left rail and Discover shelves of album cards.',
  stage: 'Now Playing filling the window with album art, a waveform ribbon, and synced lyrics.',
  zen: 'Fullscreen Now Playing with the title bar and tabs gone and play controls on the stage.',
  stats: 'A listening dashboard of totals, ranges, and ranked artists.',
  podcasts: 'A shows list with episode downloads beside an empty player.',
  'tools-writeback': 'A review table of staged tag edits before writing them to files.',
  'tools-equalizer':
    'An equalizer with a six-band curve over the spectrum display, above a table of band settings.',
  'tools-cdrip':
    'A CD rip screen with the matched release, its cover, a file naming template, and the track list.',
  'tag-editor':
    'A tag editor window open on a track, with the Release fields expanded under All fields.',
  palette: 'A command palette over the library, opened with Ctrl+K.',
  'quick-menu': 'A left-hand menu from Now Playing with recent additions.',
  onboarding: 'A first-run dialog over an empty library, asking to add a music folder.',
  'track-info': 'A track details window showing format, ReplayGain, and file info.',
  'pillar-columns': 'The song list showing sortable Title, Artist, Album, and Time columns.',
  'pillar-stage': 'Now Playing filling the window with album art and a waveform ribbon.',
  'pillar-theme-picker': 'The Theme tokens window with color-role ramps.',
  'explore-discover': 'Discover shelves of album cards, starting with Built for you.',
  'explore-stats': 'A listening range picker above play totals, a daily chart, and top tracks.',
  og: "Oscine's library with the sidebar, a song list, and the now-playing bar.",
  'theme-high-contrast': 'The library window in a light blue-on-white look with crisp dividers.',
  'theme-noctalia':
    'Theme settings with Color source set to Noctalia desktop, the window in neutral grays.',
  'library-year-sort':
    'The song list sorted by a Year column, oldest first, one album after another.',
  'stage-visualizer':
    'Now Playing with the cover moved to the corner and a flock of amber particles swirling behind it.',
  'stage-visualizer-tune':
    'The Bars visualizer behind an open tuning panel with Height, Cap fall speed, Cap hold, and Reflection sliders.',
  'keyboard-shortcuts':
    'A Keyboard shortcuts window listing playback and navigation keys over the library.',
  'tools-menu-detail':
    'The Tools menu with Tag write-back, Rip CD, Equalizer, an Equalizer on switch, and an Equalizer preset submenu.',
  'agent-access-detail':
    'The local agent server listening, with a masked token, Regenerate, and a Claude Code setup command.',
  'track-info-rg-source':
    'Track details scrolled to ReplayGain, with gains, peaks, and a Source row reading measured, not in file.',
  'tools-writeback-replaygain':
    'Tag write-back after Stage measured ReplayGain, noting 191 tracks staged while ReplayGain writes are on hold.',
  'settings-measure-replaygain':
    'Audio settings with Measure ReplayGain mid-run: 96 of 230 tracks, a progress bar, and Cancel.'
}

export function shotAlt(key: string): string {
  const alt = SHOT_ALTS[key]
  if (!alt) {
    throw new Error(
      `No alt text for screenshot key "${key}". Add it to SHOT_ALTS in src/data/learn-shots.ts.`
    )
  }
  return alt
}

export function parseLearnBody(body: string): LearnSegment[] {
  const segments: LearnSegment[] = []
  let lastIndex = 0
  const re = new RegExp(SHOT_COMMENT.source, 'gi')
  for (const match of body.matchAll(re)) {
    const markdown = body.slice(lastIndex, match.index)
    if (markdown.trim()) segments.push({ type: 'markdown', value: markdown })
    segments.push({ type: 'shot', key: match[1] })
    lastIndex = (match.index ?? 0) + match[0].length
  }
  const rest = body.slice(lastIndex)
  if (rest.trim()) segments.push({ type: 'markdown', value: rest })
  return segments
}

export function renderLearnHtml(markdown: string): string {
  const parsed = marked.parse(markdown, { async: false })
  if (typeof parsed !== 'string') {
    throw new Error('marked.parse returned a Promise')
  }

  return sanitizeHtml(parsed, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags.filter((tag) => tag !== 'img'), 'kbd'],
    allowedAttributes: {
      a: ['href', 'title'],
      code: ['class']
    },
    allowedSchemes: ['http', 'https', 'mailto']
  })
}
