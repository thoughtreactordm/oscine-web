---
title: ReplayGain
description: Even out volume across your library, measure the tracks that have no gain values, and see where each value came from.
order: 11
section: App
---

ReplayGain evens out loudness, so a quiet folk record and a loud rock record play at about the same level and you don't have to keep adjusting the volume. Oscine uses the ReplayGain values your files already carry, and it can measure the tracks that don't have any.

## Levelling during playback

Choose how Oscine levels volume under **Volume levelling** in Settings → Audio:

- **Off** plays every file at its recorded level.
- **Per track**, the default, levels every track to the same loudness.
- **Per album** keeps the differences within an album, so a quiet intro stays quiet next to the loud single that follows it. A track without an album gain falls back to its track gain.

Two more rows sit under **Advanced** in the same section. **Levelling pre-amp** adds up to 15 dB in either direction on top of the ReplayGain adjustment. Oscine still pulls the gain back when it would push a track's peak past full scale. **Untagged track gain** is applied to tracks with no ReplayGain at all. Oscine doesn't know the peak for those tracks, so a positive value there can clip.

## Measuring

Oscine measures loudness the ReplayGain 2.0 way: EBU R128 loudness, levelled to −18 LUFS, along with each track's peak. It decodes the tracks in the background while you keep listening and saves the results in its own library. **Your files aren't changed.**

There are four ways to start:

- **After a scan.** If the scan finds tracks with no ReplayGain, Oscine tells you how many and offers to **Measure** them.
- **Settings → Audio.** **Measure ReplayGain** at the top of the section counts tracks that are tagged, measured, and missing, and its button measures the missing ones. Progress and **Cancel** are there too. If you cancel or quit partway through, **Resume** picks up where it stopped.
- **The command palette.** **Measure missing ReplayGain** does the same as the Settings button.
- **Right-click.** Select some tracks, or right-click an album, and choose **Measure ReplayGain**. This measures every track you picked, including ones that already have values, and replaces what Oscine had stored for them. It's the one to use when a file's own ReplayGain looks wrong.

<!-- shot-pending: settings-measure-replaygain (S-10: Settings → Audio with the Measure ReplayGain block mid-run, progress and Cancel showing) -->

Measuring needs **Analyze untagged tracks** in Settings → Audio, which is on by default. Turning it off stops new measurements from starting. It doesn't throw away any that are already done.

An album gets an album gain once every track on it has a gain, whether from its tags or from measuring. Until then, **Per album** uses the track gains.

## Where a value came from

**Track Info** and the Track tab of the [Tunedeck](/learn/tunedeck) both show the gain being applied right now, with a **Source** row:

- **from file**: the values are in the file's own tags.
- **measured — not in file**: Oscine measured it, and the file doesn't have it.
- **measured — staged**: Oscine measured it, and it's waiting in Tag write-back.

<!-- shot-pending: track-info-rg-source (S-10: Track Info with the ReplayGain Source row reading "measured — not in file") -->

## Staging measured values for your files

Measured values are used for playback the moment they exist. To set them aside for writing into your files, open **Tag write-back** from the Tools menu and choose **Stage measured ReplayGain**.

Staging takes whole albums or nothing. If any track on an album hasn't been measured, failed to measure, or the album gain isn't finished, the whole album is skipped and the notice tells you why. An album with the new gain on only some of its tracks would play at mixed levels in **Per album** mode, and staging whole albums prevents that.

A track whose file already has its own track gain keeps it. For those tracks, Oscine only stages an album gain, and only when the file has none or its album gain is more than 0.1 dB away from the measured one.

Writing ReplayGain into files is on hold in this release while the Windows side is tested. Staged values are kept, and the review tells you they'll join it once the hold lifts. Playback uses measured gain either way. Everything else about the review, the backup, and the rollback is in [Tools: editing tags](/learn/tools).

<!-- gate: W25. When the ReplayGain write path is unheld: staged gain joins the review and ticked values are written. Add the split-album warning ("This selection splits an album": only some tracks would get the new album gain, so the album plays at mixed levels in album mode), the Differs badge (file already has an album gain more than 0.1 dB from the measured one; its album gain and peak start unticked), and "An album was left partial" after a write. Leave Opus out until its R128 writes are confirmed. -->

## Why you can't type a gain

Track gain, track peak, album gain, and album peak show up in the tag editor under **Read-only**. A gain only means something when it was measured from the audio, against the same reference as the rest of the album. A typed number would make one track louder or quieter for reasons nobody could see later, and it would put a value in your files that doesn't describe the music. Measuring is the only way a gain gets in.
