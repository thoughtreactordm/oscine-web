/**
 * flows.mjs — the scripted clips record.mjs knows how to make.
 *
 * Each flow has:
 *   description  one line for --list
 *   at           where the capture lead should be playing from (seconds) when
 *                recording starts; the lead is ~100 s long, so keep
 *                at + duration under that unless the flow changes track
 *   poster       the frame (seconds into the clip) for <flow>.poster.jpg
 *   setup(app)   real-time preparation before the first frame; `app.eval`
 *                runs renderer code with `capture` (lib/oscine.mjs helpers)
 *   script(r)    the clip itself, against the Recorder DSL (lib/recorder.mjs)
 *
 * Every flow starts from the same base: dark Oscine theme, overlays closed,
 * EQ off, Library route, the capture lead playing at `at`.
 */

import { EQ_CURVE } from './lib/oscine.mjs'

export const FLOWS = {
  /**
   * Storyboard 1: fly through a large library, then open an artist. Selecting
   * one artist sorts the list by album, so their albums show as runs under
   * album headings beneath the artist header. Autoplay is near the top of the
   * Artists pane (no scrolling to reach it) and its three covers look nothing
   * alike.
   */
  'library-flythrough': {
    description: 'Library songs list: a fast scroll down and back, then open an artist and their albums',
    at: 12,
    poster: 0,
    async setup(app) {
      await app.eval(`await capture.route('collections'); return true;`)
    },
    async script(r) {
      await r.hold(0.6)
      await r.scroll('auto', { to: 5200, seconds: 2.2, ease: 'inOut' })
      await r.hold(0.35)
      await r.scroll('auto', { to: 0, seconds: 1.1, ease: 'inOut' })
      await r.hold(0.3)
      await r.click({ text: 'Autoplay', within: '[role="listbox"][aria-label="Artists"]' })
      await r.hold(1.4)
      await r.scroll('auto', { to: 520, seconds: 1.6, ease: 'inOut' })
      await r.hold(1)
    }
  },

  /** Storyboard 3: Stage — the cover grows into a visualizer, lyrics alongside. */
  'stage-visualizer': {
    description: 'Now Playing: the cover grows into the Halo visualizer with lyrics alongside',
    at: 12,
    poster: 0,
    async setup(app) {
      await app.eval(`
        await capture.route('now-playing');
        const viz = capture.store('visualizer');
        if (viz.wanted) viz.toggle();
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return true;
      `)
    },
    async script(r) {
      await r.hold(0.8)
      await r.visualizer('halo')
      await r.hold(5)
    }
  },

  /**
   * Home pillar "Control": search the library, fix a genre in the tag editor,
   * then the write-back review with the change waiting. Nothing is written:
   * the clip stops at the review, and the only control that writes files
   * ("Write N tracks") is never pressed. The override is discarded at the start
   * of the next run by ensureCaptureState.
   */
  'pillar-control': {
    description: 'Library search, a genre fixed in the tag editor, then the write-back review',
    at: 12,
    poster: 0,
    async setup(app) {
      await app.eval(`await capture.route('collections'); return true;`)
    },
    async script(r) {
      await r.hold(0.6)
      await r.type({ selector: 'input[aria-label="Search library"]' }, 'premium', { cps: 9 })
      await r.hold(1.2)
      await r.click({ text: 'Silence, Upgraded' }, { button: 'right', after: 0.5 })
      await r.click({ text: 'Edit metadata…' }, { after: 0.8 })
      await r.type({ selector: '#edit-genre' }, 'Ambient; Drone', { clear: true, cps: 12 })
      await r.hold(0.6)
      await r.click('Save', { after: 0.5 })
      await r.eval(`
        await capture.route('tools');
        capture.store('tools').select('tag-writeback');
        await capture.store('tagWriteback').reviewPending();
        return true;
      `)
      await r.hold(3)
    }
  },

  /** Home pillar "Elegance": the cover grows into a visualizer, then Zen. */
  'pillar-elegance': {
    description: 'Now Playing: the cover grows into a visualizer with lyrics, then Zen mode',
    at: 20,
    poster: 0,
    async setup(app) {
      await app.eval(`
        await capture.route('now-playing');
        const viz = capture.store('visualizer');
        if (viz.wanted) viz.toggle();
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return true;
      `)
    },
    async script(r) {
      await r.hold(0.8)
      await r.visualizer('halo')
      await r.hold(2.6)
      await r.eval(`capture.store('zen').active = true; return true;`)
      await r.hold(3.4)
    }
  },

  /**
   * Home pillar "Personalization": recolor the primary token in the theme
   * editor, revert it, then turn on Reactive color and change albums so the
   * accent follows the cover. The override has to go first: an authored
   * primary wins over the reactive accent.
   */
  'pillar-personalization': {
    description: 'Theme editor: recolor the primary, revert, then Reactive color following two covers',
    at: 12,
    poster: 0,
    async setup(app) {
      await app.eval(`
        await capture.unwrap(window.oscine.settings.set({ key: 'theme.reactive', value: false }));
        await capture.unwrap(window.oscine.settings.set({ key: 'theme.overrides', value: {} }));
        await capture.route('settings', { key: 'theme.overrides' });
        capture.store('settingsNav').reveal('theme.overrides');
        await capture.nextFrames(4);
        capture.click('Token overrides');
        await new Promise((resolve) => setTimeout(resolve, 700));
        return true;
      `)
    },
    async script(r) {
      await r.hold(0.7)
      // A trusted click doesn't reach the field inside the dialog, so focus it
      // from script; the first typed character replaces the selected value.
      await r.eval(`
        const field = document.querySelector('input[aria-label="Primary"]');
        field.focus();
        field.select();
        return true;
      `)
      await r.type(null, '#e0457b', { focus: false, cps: 10 })
      await r.hold(1.4)
      await r.click('Revert all (1)', { after: 0.6 })
      await r.click('Close', { after: 0.5 })
      await r.eval(`
        document.querySelector('[role="switch"][aria-label="Reactive color"]')
          ?.scrollIntoView({ block: 'center', behavior: 'instant' });
        return true;
      `)
      await r.hold(0.3)
      await r.play({ album: 'Premium Silence' })
      await r.click({ label: 'Reactive color' }, { after: 1.4 })
      await r.route('collections')
      await r.hold(0.8)
      await r.play({ album: 'Files We Used To Have' }, { after: 1.8 })
    }
  },

  /**
   * Storyboard 6 (first half): drag bands on the EQ curve. The spectrum
   * backdrop is off: in 1.2 its curve-shaped layer drops out while a band is
   * dragged and returns ~0.3 s after release, which reads as the fill flipping
   * colour on video. Turn it back on once the app keeps that layer up.
   */
  'eq-drag': {
    description: 'Tools → Equalizer: drag a peaking band up and across, then another down',
    at: 12,
    poster: 0,
    async setup(app) {
      await app.eval(`
        await capture.route('tools');
        capture.store('tools').select('equalizer');
        await capture.nextFrames(4);
        const eq = capture.store('equalizer');
        await capture.unwrap(window.oscine.settings.set({ key: 'audio.eq.enabled', value: true }));
        eq.enabled = true;
        eq.active = {
          enabled: true,
          preampDb: -3.5,
          bands: ${JSON.stringify(EQ_CURVE)}.map((band, index) => ({
            id: 'capture-band-' + index, enabled: true, ...band
          }))
        };
        await capture.nextFrames(4);
        // The toggle is pane-local state, so it survives a previous flow.
        const spectrum = [...document.querySelectorAll('button[aria-pressed]')]
          .find((button) => button.textContent?.trim() === 'Spectrum');
        if (spectrum?.getAttribute('aria-pressed') === 'true') capture.click('Spectrum');
        await new Promise((resolve) => setTimeout(resolve, 900));
        return true;
      `)
    },
    async script(r) {
      await r.hold(0.8)
      await r.eqDrag(3, { dx: 70, dy: -38, seconds: 1.4 })
      await r.hold(0.6)
      await r.eqDrag(1, { dx: -30, dy: 30, seconds: 1.1 })
      await r.hold(1.2)
    }
  }
}
