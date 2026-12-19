---
title: Playback & audio
description: Gapless playback, crossfade, audio output devices, the play queue, and Track Info.
order: 2.5
section: App
---

Oscine plays local audio files directly from your folders — **FLAC**, **MP3**, **Ogg Vorbis**, **Opus**, **AAC (`.m4a`)**, and **WAV** — without transcoding them or copying them elsewhere.

## Gapless and crossfade

Playback is **gapless** by default. Oscine decodes the next track ahead of time so live albums and continuous mixes join on the exact sample boundary.

If you'd rather blend one track into the next, set a **Crossfade** duration in **Settings → Audio**, or adjust it directly from the **Playback settings** button on the transport bar. Zero means gapless — a boundary is either gapless or crossfaded, never both. Individual playlists can also override the global crossfade duration right from the playlist header.

## Output device

Pick where audio is sent under **Settings → Audio → Output device**. Switching devices takes effect immediately. The choice stays on the computer you set it on and isn't included in exported settings.

## Volume, levelling, and EQ

Adjust volume from the transport bar, by scrolling over the volume control, or with **Ctrl+↑** / **Ctrl+↓** (5% steps).

- **Volume levelling** (ReplayGain) evens out loudness across tracks or albums using values your files carry or measurements Oscine takes in the background. You can switch between off, per track, and per album — and adjust the levelling pre-amp — from either **Settings → Audio** or the transport's **Playback settings** button. See [ReplayGain](/learn/replaygain).
- **Equalizer** shapes the sound with up to twelve parametric bands and per-album, per-artist, or per-playlist presets. See [Tools: equalizer](/learn/equalizer).

## Track Info and decode path

Right-click any track and choose **Track info** (or check the **Track** tab in the Tunedeck) to inspect its codec, bitrate, sample rate, bit depth, ReplayGain values, and **Decode path** — whether the track was decoded whole into memory for a sample-accurate join or streamed.

<!-- shot: track-info -->

For very large libraries or unusually long tracks, **Settings → Audio → Advanced** exposes **Decode cap per track**, **Total decode budget**, and **Decode-ahead depth** (setting decode-ahead to zero disables prefetch and gapless joins).

## Transport and queue behavior

**Settings → Playback** controls how everyday playback behaves:

- **Previous button**: by default, one press restarts the current track and a second press near the start skips back.
- **Repeat** and **Shuffle**: your choices are restored when Oscine reopens.
- **Keep the play queue between sessions**: off by default. Turn it on to reload the queue you were playing when Oscine last closed, paused where you left off.

For how manual queue items layer above session tracks, see [Curate](/learn/curate).
