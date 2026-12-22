---
title: Stage
description: Now Playing, synced lyrics, thirteen visualizers, and Zen mode.
order: 3
section: App
---

**Now Playing** is the Stage. It's built around the record you're playing: the artwork as large as the window allows, nothing to browse, and a backdrop made from the cover itself, blurred and tinted, so every album sets the color of the room.

<!-- shot: stage -->

## Lyrics

When a track has lyrics, they sit to the right of the artwork. Synced lyrics highlight the line being sung and scroll along with the song, while plain lyrics show as ordinary text. If you scroll away during a synced song, **Jump to current** takes you back to the line that's playing.

Oscine looks for lyrics in three places, in this order:

1. A `.lrc` file next to the track with the same name, so `Harvest Moon.flac` pairs with `Harvest Moon.lrc`.
2. The lyrics stored in the file's own tags, synced or plain.
3. LRCLIB, an open lyrics database, but only when **Allow online lookups** is on in Settings → Network. That's off by default, and while it's off Oscine never contacts LRCLIB.

A small label beside the lyrics tells you which one it used: **from .lrc sidecar**, **from file tags**, or **from LRCLIB**.

Move the pointer to the top-right corner of the Stage and you'll find **Show lyrics** / **Hide lyrics**. To turn them off for good, switch off **Lyrics on the Now Playing view** in Settings → Now Playing. The lyrics column needs some room, so it's left out when the window is very narrow.

## Visualizers

A visualizer takes over the backdrop and moves the record up into the corner, with the lyrics still beside it. To turn one on, use **Show visualizer** in the top-right corner, press **Ctrl+Shift+V**, or switch on **Visualizer on the Now Playing view** in Settings → Now Playing.

<!-- shot: stage-visualizer -->

Visualizers start from the blurred cover rather than cutting to black. Some grow straight out of it, and the others fade in over it. When you pause, the picture holds for a few seconds, then settles back into the cover and stops drawing.

There are thirteen. Five draw with the regular 2D canvas, and eight need WebGL2, which runs on your graphics card.

| Effect | Draws with | What you see |
|---|---|---|
| **Bars** | 2D | Spectrum bars mirrored around a center line, with caps that hang at the peak before they fall. This is the default. |
| **Halo** | 2D | A ring of spectrum around a disc of the cover that pulses on the beat. |
| **Gyre** | 2D | The spectrum as arcs orbiting on concentric rings. |
| **Trace** | WebGL2 | The waveform as a drifting ribbon that leaves afterimages behind it. |
| **Whorl** | WebGL2 | The waveform as a ring whose afterimages spiral outward. |
| **Silk** | 2D | Threads drawn by a pendulum pen, its speed drifting with the music. |
| **Updraft** | WebGL2 | Motes riding a swirling current and trailing smoke. |
| **Drift** | WebGL2 | The cover fed back into itself, zooming, spinning, and churning, with the waveform mixed in as a ring. |
| **Plumage** | WebGL2 | The cover folded through a kaleidoscope and rippled by noise. |
| **Rainfall** | WebGL2 | Ripples across the cover, with a new drop on every beat. |
| **Groove** | WebGL2 | The cover smeared around its center like a record turning under a light. |
| **Murmuration** | WebGL2 | A flock of particles in the cover's colors, wheeling over the backdrop. |
| **Phase** | 2D | A stereo scope that plots the left channel against the right. A mono recording draws a vertical line, and a wide stereo mix spreads out. |

### Switching effects

Move the pointer near the top of the Stage while a visualizer is showing and a small bar appears with previous, next, and a menu of every effect. **Ctrl+Shift+←** and **Ctrl+Shift+→** do the same from the keyboard.

The command palette has **Toggle visualizer**, **Next visualizer**, **Previous visualizer**, and **Visualizer:** followed by an effect name to jump straight to it. Those work from any tab, so you can set up the Stage before you go there.

If you'd like a change with every song, set **Change visualizer on track change** in Settings → Now Playing to **Next effect on each track** or **Random effect on each track**. Random never picks the effect that's already showing. The default is **Keep the current effect**.

### Tuning an effect

The same bar at the top has **Tune this effect**. Each effect has its own sliders: Bars has Height, Cap fall speed, Cap hold, and Reflection, Murmuration has Flock speed, Flock size, Wander, Streak length, and Streak width, and so on. Oscine remembers your tuning for each effect separately, and **Reset** puts one back the way it shipped.

<!-- shot: stage-visualizer-tune -->

### Quality and graphics

**Visualizer quality** in Settings → Now Playing has three choices. **Automatic**, the default, drops to the lower setting when frames start running long. **Low** runs at 30 frames a second, and **High** draws at full resolution and 60 frames a second. The choice belongs to the computer you set it on and isn't part of exported settings. A companion **Visual effects** setting in the same section controls the cover wash and **Waveform ribbon** along the bottom of the Stage.

If Oscine can't get WebGL2 from your system, for example because hardware acceleration isn't available, the eight WebGL2 effects drop out of the list and the five 2D ones stay. If the graphics card resets while a WebGL2 effect is running, the cover comes back and a 2D effect takes over until the card recovers. If that happens twice in one session, the WebGL2 effects stay off until you restart Oscine.

### When it stops drawing

A visualizer only draws while you can see it. It stops when Oscine's window isn't visible and when playback has been paused for a few seconds.

If your system is set to reduce motion, the visualizer stays off and the button tells you why. Turn off reduced motion in your system settings to use it.

### The flash limiter

Every effect runs through a flash limiter, and it's always on. It slows down how quickly the picture can brighten, and if it still counts three flashes within a second, it dims the effect until the flashing stops. It reduces flashing but can't promise there will be none, so if flashing light affects you, keep the visualizer off.

## Stage options & Zen mode

Two extras in **Settings → Now Playing** tailor how the Stage behaves during everyday listening: **Merge the player into the Now Playing view** hides the bottom player bar while you're on the Stage and puts playback controls inside the view itself, and **Show Now Playing when idle** switches to the Stage automatically after you leave Oscine untouched while music is playing.

Zen mode is the Stage on its own. Press **F11** or **Ctrl+Shift+Z**, choose **Toggle Zen mode** in the palette, or tick **Zen mode** in the View menu. You can also put a Zen button in the title bar with **Zen mode button in the title bar** in Settings → Window & Startup.

<!-- shot: zen -->

Oscine switches to Now Playing and goes fullscreen. The title bar, the tabs, and the player bar go away, and the play controls move onto the Stage. They fade out when the pointer leaves the window and come back as soon as it returns, so a screen across the room shows only the music. They stay put while one of them has keyboard focus.

If you want a visualizer in Zen but not the rest of the time, turn on **Always show the visualizer in Zen mode**. Leaving Zen puts the visualizer back the way it was.

To leave, press the same key again, use **Exit Zen mode** in the top-right corner, or leave fullscreen any other way. You land back on the tab you were on before.

The full list of keys is in [Keyboard & shortcuts](/learn/keyboard).
