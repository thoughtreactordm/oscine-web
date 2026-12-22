# oscine.app: site spec

What the site is, as built. The reasoning behind the current shape (the 1.2
refresh, its principles, and the gating table) is on the Kleron wiki page
**`oscine-site-1-2`**. When this file and the code disagree, the code wins and
this file gets fixed.

## Principles

1. **Features, not versions.** Home and Features describe what Oscine does for
   someone who has never used it. "Improved X" belongs in the changelog.
   Nothing on the home page should go stale when the next version ships. The
   one version reference on home is the release pill linking to `/changelog`,
   and it reads the version from the latest release.
2. **Show it moving.** Use video where a still undersells speed or range.
3. **Don't claim what isn't verified.** Claims that wait on app verification
   are noted in HTML comments at the top of the section or article that makes
   them (look for `Gating:` and `<!-- gate: … -->`). The table lives on the wiki
   page.
4. **Voice.** See [Voice](#voice).

## Stack and hosting

- Astro, `output: 'static'`, with Vue islands (`@astrojs/vue`, app entry
  `src/vue-app.ts`) and Nuxt UI as a Vite plugin (`router: false`,
  `colorMode: false`, primary amber, neutral taupe). Use stock Nuxt UI
  components before custom styling.
- `@astrojs/vercel` with web analytics; `BaseLayout.astro` mounts Speed
  Insights. Vercel deploys `main` to www.oscine.app.
- A custom `?bloom` Vite plugin in `astro.config.ts` (see
  [Bloom](#bloom)).
- `GITHUB_TOKEN` is optional at build time and avoids API rate limits.
- `src/styles/ui-colors.css` is a static copy of Nuxt UI's color tokens,
  imported after `@nuxt/ui` in `global.css`. Nuxt UI injects its tokens at
  runtime through `useHead`, which Astro doesn't run, so without this block the
  page paints unstyled until the header island hydrates. Regenerate it if
  `ui.colors` changes in `astro.config.ts`. The mark's fills live in
  unscoped CSS in `global.css` for the same reason, and `BaseLayout.astro`
  preloads the latin Sora and Roboto woff2 files.

## Pages and routes

| Route | Source | What it is |
|---|---|---|
| `/` | `src/pages/index.astro` → `HomeLanding.vue` | Home |
| `/features` | `src/pages/features/index.astro` | No content. A small script maps old `#anchor` links to `/features/<tab>#<section>` and otherwise goes to `/features/library` |
| `/features/[tab]` | `src/pages/features/[tab].astro` → `FeaturesPage.vue` | Five tab pages, one per entry in `FEATURE_TABS` |
| `/learn` | `src/pages/learn/index.astro` → `LearnIndex.vue` | Guide index |
| `/learn/[slug]` | `src/pages/learn/[slug].astro` → `LearnArticle.vue` + `LearnBody.astro` | One guide |
| `/download` | `src/pages/download.astro` → `DownloadView.vue` | Downloads, checksums, install notes |
| `/changelog` | `src/pages/changelog.astro` → `ChangelogView.vue` | Release notes from GitHub |
| `/disclosure` | `src/pages/disclosure.astro` → `Disclosure.vue` | The AI/LLM disclosure |

Every page uses `BaseLayout.astro`. Its default `og:image` is
`crops/og.png` (a 1200×630 crop of `library-hero`, not the mark). A page can
pass `ogImage` to override it.

## Home

`HomeLanding.vue`, in order:

1. **Hero.** Release pill (links to `/changelog`), the headline, and
   `HeroByline.vue`'s rotating phrases. Below it, the hero video
   (`src/assets/video/hero.*`, poster from `library-hero.png`) pinned under the
   header with a pause button, then Download and See features buttons.
2. **Pillars** (`#pillars`): Control, Elegance and Personalization as
   full-width alternating rows. Each has a lead, three `UPageFeature` proof
   points that link into Features, and a looping clip (`PillarClip.astro`,
   `pillar-*.webm`/`.mp4`). Only the clip nearest the middle of the screen
   plays.
3. **Tools** (`#tools`): four cards, Equalizer, CD ripping, Tag editing and
   ReplayGain.
4. **Explore** (`#explore`): the Tunedeck shot (`tunedeck-track`) with the
   Discover and Stats crops.
5. **A Better Harmony**: the values grid and the manifesto paragraph.
6. **FAQ** (`FaqAccordion.vue`).
7. **Download CTA.**

The page script starts and pauses videos by viewport position, reduced-motion
preference and the visitor's own pause. Reduced-motion visitors get the poster
and never download the hero video unless they press play.

## Features

Tabs come from `src/data/features.ts`:

| Tab | Title | Sections, in order |
|---|---|---|
| `library` | Your library. | library, podcasts |
| `listening` | Listening. | playback, stage, lyrics, visualizers, equalizer |
| `explore` | Explore. | tunedeck, curate-discover, stats, scrobbling |
| `tools` | Tools. | tag-editing, replaygain, cd-ripping, agent-access |
| `make-it-yours` | Make it yours. | themes, noctalia, quick-access |

`FeaturesPage.vue` renders the header, the sticky `FeatureTabs.vue` bar (real
links, not in-page tabs), each section component from
`src/components/features/` in order with alternating sides, and the download
CTA. `src/data/features.test.ts` checks that every section belongs to exactly
one tab and that the legacy anchor map is complete.

Screenshots reach sections through `src/data/tour-shots.ts`. `SECTION_SHOTS`
lists the shots each section uses, and `loadTourShots()` builds only those for
the current tab, as AVIF and WebP at 1280 and 1920 plus a bloom. Sections render
them with `TourShot.vue`, sized by the presets in `features/tour.ts`. Sections
without a shot (lyrics, scrobbling, agent-access) are listed in `COPY_ONLY` in
`FeaturesPage.vue` and take no `shots` prop. Agent access stays copy-only on
purpose: it's mentioned, not marketed.

## Learn

- Collection `learn` (`src/content.config.ts`), Markdown in
  `src/content/learn/`. Frontmatter: `title`, `description`, `order`,
  `section` (default `Guide`; `getting-started` is `Start`, the rest `App`).
- `LearnIndex.vue` sorts by `order` and shows a card grid.
- Current articles, by order: getting-started, library, stage, curate,
  tunedeck, themes, podcasts, stats, quick-access, tools (editing tags),
  replaygain, equalizer, cd-ripping, keyboard, agent-access.
- Learn is where the *how* goes. Every claim is checked against the app's code
  on the current integration branch, and anything the code doesn't back is cut.
- **Screenshots in articles:** a line `<!-- shot: key -->` becomes a figure.
  `parseLearnBody()` in `src/data/learn-shots.ts` splits the body on those
  comments. `LearnBody.astro` resolves the key to
  `src/assets/screenshots/<key>.png`, then `crops/<key>.png`, and fails the
  build if neither exists. The alt comes from `SHOT_ALTS` in the same file, and
  a missing alt also fails the build. Alts are one plain sentence of what's on
  screen.
- A shot that doesn't exist yet is written as
  `<!-- shot-pending: key (note) -->`, which renders nothing. There are none
  at the moment.
- Body Markdown goes through marked and sanitize-html. `<img>` is stripped
  (shots only come through the comment), and `<kbd>` is allowed.

## Download and changelog

- `src/data/release.ts`: `getLatestRelease()` reads
  `repos/thoughtreactordm/oscine/releases/latest` at build time. It matches the
  Windows `Setup…exe` and either a Linux tarball or an AppImage and `.deb`
  pair, and takes each SHA-256 from the asset's `digest`. A hard-coded
  fallback release covers a failed fetch.
- `src/data/releases.ts`: every non-draft release, paginated. Bodies are
  cleaned (no "by @user in" suffixes, "Full Changelog", "What's Changed" or
  "New Contributors") and rendered with marked and sanitize-html. A failed
  fetch fails the build.

## Screenshots

Everything that turns the app into site media is in `tools/capture/`, driven
over CDP against a local Oscine checkout (`../oscine`) in a throwaway profile
(`XDG_CONFIG_HOME=~/oscine-capture/config`). The operator's real install is
never touched. `tools/capture/README.md` has the commands and the video
details.

**Masters.** `shoot.mjs <key>|--all` captures each shot at 1280×820 CSS pixels
and device scale 2, so every master is a 2560×1640 PNG in
`src/assets/screenshots/`. Bare app window with its own title bar, no OS chrome,
dark Oscine theme unless the shot is about a theme. The recipes live in
`prepareShot()`. They set state through the renderer's Pinia stores and IPC,
never an app patch. Where a moment is too short to catch (a CD in the drive, a
ReplayGain run mid-way) the recipe stages it in the store.

Every shot starts from `setBaseState()` in `lib/oscine.mjs`: overlays and
toasts closed, dark Oscine theme, no token overrides, Reactive color off, EQ
off, visualizer off at automatic quality, agent access off, Oscine color
source, ReplayGain job read back from the app, Year column hidden, sorted by
artist, collections route. The capture lead plays about 1:10 in at 70% volume with
a queue behind it, seeded once per run by `ensureCaptureState()` (listens,
playlists and favorites from `seed-state.mjs`).

Current keys:

- Library: `library-hero`, `library-year-sort`, `onboarding`, `palette`,
  `quick-menu`, `keyboard-shortcuts`, `tools-menu`
- Tunedeck: `tunedeck-artist`, `tunedeck-track`, `tunedeck-related`
- Themes: `theme-oscine-dark`, `theme-oscine-light`, `theme-nocturne`,
  `theme-high-contrast`, `theme-editor`, `theme-noctalia`
- Listening: `stage`, `zen`, `stage-visualizer` (Murmuration, WebGL2),
  `stage-visualizer-tune` (Bars, 2D, with the tuning panel open), `track-info`
- Explore: `curate-discover`, `stats`, `podcasts`
- Tools: `tools-writeback`, `tag-editor`, `tools-equalizer`, `tools-cdrip`,
  `tools-writeback-replaygain`, `settings-measure-replaygain`,
  `track-info-rg-source`
- Settings: `settings-agent-access`

Some recipes need things from the machine:

- `onboarding` needs the empty first-launch profile and always runs first in `--all`.
- `podcasts` needs `serve.mjs` running.
- `theme-noctalia` reads the operator's real Noctalia palette, so its colors follow the desktop.
- `settings-agent-access` uses port 47318 if it's free, and the next free port if the operator's own Oscine holds it.

Port 9222 is often a browser's debugger. Pass `--port`.

**Crops.** `crops.mjs` cuts derived images from the masters by pixel
coordinates on the 2× masters (title bar 0–72, tab row 72–144, transport
1480–1640). Each entry records what it's for. It never re-captures, and
identical bytes are left alone. Current crops: `pillar-columns`,
`pillar-stage`, `pillar-theme-picker` (their blooms back the home pillars),
`explore-discover`, `explore-stats`, `track-info`, `tools-menu-detail`,
`agent-access-detail`, and `og`. After re-shooting a master, run `crops.mjs`.

**Serving.** Pages import PNGs from `src/assets/` and run them through
`astro:assets` (`Screenshot.astro`, `TourShot.vue`) for AVIF/WebP at 1280 and
1920, with content-hashed URLs.

### Bloom

`src/data/bloom.ts` turns any screenshot into a 32 px WebP data URI at build
time. Stretched and blurred behind a frame it makes a wash of the shot's own
colors. Server-only; import from `.astro` frontmatter.

### The capture library

`make-library.mjs` builds a fictional, playable library from
`tools/capture/library.json` into `~/oscine-capture` (not in git). The names are
invented and rib streaming tropes (*Residual Royalty, Owned Until Revoked*),
with no real bands, services or trademarks. The audio is synthesized with
ffmpeg, so there's nothing to license. The formats are FLAC, MP3, Opus and Ogg
Vorbis, a couple of albums are 48 kHz/24-bit, and about half carry ReplayGain
tags. One 100-second capture lead has a synced `.lrc`. Covers are Unsplash
License photographs cropped to 1000×1000. Photographer and URL for each are in
`covers/sources.json`. Fake podcast feeds come from `serve.mjs`.

## Video

`record.mjs <flow…>|--all` records the scripted flows in `flows.mjs` as
60 fps video. It uses lockstep rendering (`lib/clock.js` steps the page's
time, animations and audio one frame at a time), not a screencast. Each flow
keeps a lossless FFV1 master in `~/oscine-capture/video/` and writes AV1 WebM,
H.264 MP4 and a poster JPEG to `src/assets/video/`. `hero.mjs` joins flows into
the home hero with crossfades. Re-run it after re-recording any of its flows.
Re-encoding at a new size is `--reencode`, not a re-record. Current clips:
`hero`, `pillar-control`, `pillar-elegance`, `pillar-personalization`,
`stage-visualizer`, `eq-drag`, `library-flythrough`.

## Voice

- Warm and human. "I" (the solo author) only where an author belongs, such as
  the hero byline or a "why" passage. Everywhere else, talk to *you* about
  *your* library.
- Confident, never defensive. No caveat paragraphs about macOS, bit-perfect
  audio or licensing. Opt-in network features get one line.
- Modest in scale, proud in craft. Let screenshots and specifics carry it.
- Concrete over clever: FLAC, ReplayGain, Ctrl+K, `.m3u8`.
- American spelling (color, favorite, catalog, organize). Prose says
  "Oscine"; the wordmark is lowercase.
- Marketing pages don't explain mechanisms; Learn does.
- Tells to avoid: fragment stacks, "not X, but Y" and "X, not Y", triads for
  rhythm, em-dash swerves, "it's not just a…", "whether you're… or…",
  "seamless", "effortless", "elevate", "supercharge", rhetorical-question
  headings, self-deprecating hedges, and jokes at a competitor's expense. Name
  only the real lineage (foobar2000, fooyin).
- Agent access is described plainly and briefly. What an agent reads goes to
  whichever AI service you use, listening history included. Nothing it
  proposes reaches your files until you click Apply. Make no promises about
  prompt injection.
- The only license mention is the footer's one line ("Software code open source, MIT.").

## Tests and scripts

`npm run dev`, `build`, `preview`, and `test` (`node --test
src/data/*.test.ts`). The tests cover the Features tab map and anchor
redirects, Learn shot parsing and alts (every `shot:` key has an alt and a
master or crop), release asset matching, and changelog cleaning.
