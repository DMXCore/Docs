---
title: xLights Sequence Import (FSEQ)
description: Import FSEQ sequence files from xLights and Falcon Player as cues, with the universes taken from the show's xLights controller setup or chosen by hand
---

[xLights](https://xlights.org/) renders a show into an FSEQ sequence file
(`.fseq`), the format [Falcon Player](https://github.com/FalconChristmas/fpp)
plays. The DMX Core 100 imports these files as
[cues](/dmx-core-100/playback/cues), so a sequence made in xLights plays back
like any native recording, with its original frame timing and every universe
of a frame sent together.

No plugin is needed. Version 1 and version 2 files are read, uncompressed or
compressed (zstd and zlib), including the per-controller files xLights writes
with **FPP Connect**.

## What You Need

- The sequence: the `.fseq` file from your xLights show folder.
- Recommended: `xlights_networks.xml` from the same show folder. This is the
  controller setup xLights saves, and it tells the import which universe each
  channel belongs to.

An FSEQ file holds channel values only. It does not say which universes they
go to; in xLights that lives in the controller setup. With
`xlights_networks.xml` next to the sequence the import uses your setup as it
is. Without it, you choose a start universe and the channels are laid out one
universe after the other.

## Importing a Sequence

1. Go to **Utilities > File Explorer** and upload the `.fseq` file to the
   **Transfer** folder. Upload `xlights_networks.xml` to the same folder if
   you have it.
2. Press **Action** next to the sequence and choose **Import as cue**.
3. Check the cue name and the universes, then press **Import**.

The dialog shows what the file holds (channels, frames, frame rate, length,
the xLights version that wrote it and the audio file it was made for) and,
under it, what the import will give: how many channels land on which
universes. That line updates as you change the settings, and nothing is
imported until you press **Import**.

![Import Sequence as Cue dialog with the cue name, start universe, channels per universe, and universes that stay dark](/assets/web/xlights-fseq-import.png)

The cue appears in the [Cues](/dmx-core-100/playback/cues) list, named after
the file. The sequence is removed from the Transfer folder after a successful
import, like the other import actions. `xlights_networks.xml` stays, so the
next sequence of the same show imports the same way.

Sequences are imported from the Web UI only; the touchscreen File Explorer
does not offer the action.

## Choosing the Universes

### As set up in xLights

With `xlights_networks.xml` in the folder this option is selected for you.
The dialog lists every output of the setup with its channels:

- **E1.31 (sACN) and Art-Net outputs** keep the universe they have in
  xLights. Art-Net universe 0 becomes universe 1, as everywhere on the
  DMX Core 100.
- **Outputs without a universe** (DDP, serial and other pixel controllers)
  are given universes: type the first universe for the output and it takes as
  many as it needs. The dialog fills these in to start with, one output after
  the other. Leave a field empty to leave that output out of the cue.
- **Channels per universe** applies to the outputs you place: 510 keeps RGB
  pixels whole, 512 fills each universe.
- **Controllers that are inactive in xLights** are left out. Tick **Include
  controllers that are inactive in xLights** to bring them in.

If the setup and the sequence do not belong together (a networks file from
another show, or from before the layout changed), the dialog says so: the
channel counts do not match.

### One universe after the other

Type the **Start universe** and choose 510 or 512 **Channels per universe**.
Channel 1 of the sequence becomes channel 1 of the start universe, and so on.
A per-controller sequence starts at its own first channel, so it does not
import with empty universes in front.

### Universes that stay dark

**Leave out universes that stay dark for the whole sequence** is on by
default. A universe that is 0 in every frame is dropped from the cue, which
keeps the cue small and the output load down. Turn it off to keep them.

## After the Import

- The cue is a normal cue: trim it, loop it, put it on a
  [timeline](/dmx-core-100/playback/timelines) with its sound, or move its
  universes later with **Remap Slot Ids** on the cue.
- Where the universes are sent is the
  [output configuration](/dmx-core-100/configuration/output-config) of the
  DMX Core 100. The controller addresses in `xlights_networks.xml` are not
  used.
- Audio is not part of an FSEQ file. Upload the song as a
  [sound](/dmx-core-100/playback/sounds) and start both from a timeline. The
  cue's description names the audio file the sequence was made for.

## Technical Notes

- Channel values are copied as they are; nothing is rescaled or re-timed.
  A sequence rendered at 25 ms plays at 40 Hz, one at 50 ms at 20 Hz.
- Each sequence frame is stored as one synchronized sACN frame, so all
  universes of a frame change together during playback.
- A large pixel show is a large cue. The dialog shows the estimated size
  before the import, and warns when the sequence has more universes than the
  unit is rated to play (see
  [Specifications](/dmx-core-100/main/specifications)) or than the license
  sends.
