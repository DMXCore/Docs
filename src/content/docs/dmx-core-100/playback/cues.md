---
title: Cues
description: Record and play back DMX lighting shows
---

Cues are recorded DMX sequences (shows) that can be played back on demand, on a schedule, or triggered externally. They capture the exact DMX data from your lighting software so it can be replayed at any time.

:::tip[No cues yet?]
To get example cues without recording anything, use **Create Demo Data** under **Backup & Restore**. See [Demo Data](/dmx-core-100/configuration/backup-and-restore#demo-data).
:::

## Viewing and Playing Cues

On the **touchscreen**, navigate to **Main Menu > Cues** to see the list. Tap a cue to instantly start playback. Long-hold a cue to access its settings.

![Cues list](/assets/device/cues-list.png)

The top bar expands to show playback controls - tap the arrow to toggle it. Controls include Fade Out, Stop, and the list-wide **Default Settings** for Loop, Fade In, and Fade Out (the same defaults as on the Web UI Cues list).

![Cues list with playback controls expanded](/assets/device/cues-list-controls.png)

In the **Web UI**, go to **Lighting > Cues**. The list shows duration and size, with play buttons and per-cue download. Click a cue name to open its detail page.

![Cues list in the Web UI](/assets/web/cues-list.png)

### Default Settings

**Fade In (seconds)**, **Fade Out (seconds)**, and **Loop** are not per-cue fields. They live on the Cues list as **Default Settings** (Web UI: **Lighting > Cues**; touchscreen: the cue list top bar). New playback uses these defaults. **Loop** of `0` means loop forever.

![Cues list Default Settings - Loop, Fade In, and Fade Out](/assets/web/cue-defaults.png)

:::note[Interface differences]
- **Touchscreen**: Tap to play, long-hold for settings.
- **Web UI**: Click the play icon to play, the cue name to edit. The Web UI also provides a progress bar with pause, resume, and scrub controls during playback.
:::

## Cue Settings

Long-hold a cue on the touchscreen, or open it in the Web UI, to edit its settings:

![Cue details in the Web UI, including Priority Override](/assets/web/cue-editor.png)

![Cue settings - fields](/assets/device/cue-settings.png)

![Cue settings - actions](/assets/device/cue-settings-actions.png)

- **Code** - A unique identifier used in API trigger events and external control
- **Name / Description** - Display name and notes
- **Bounce Playback** - Play forward then backward for seamless looping
- **In-point / Out-point** - Trim playback to a portion of the recording
- **Loop start / Loop end** - Repeat only part of the recording, with an intro before it and an outro after it (see [Loop Points](#loop-points))
- **Dimmer** - Overall brightness level for the cue output
- **Only Admin** - Hide the cue from non-admin users
- **Favorite** - Show the cue in [Favorites](/dmx-core-100/scheduling-automation/favorites)

### Attached Sound

A cue can have a **sound** attached so audio and lighting always start together. The attachment has its own loop count, **Restart Sound at Loop** option, volume adjustment, and a **Sound Offset** (milliseconds, 0–10000) to delay the sound relative to the lighting. The editor does not accept a negative offset. There is no separate Audio Delay setting - for metronome compensation see [Output Latency](/dmx-core-100/lighting/tempo#output-latency).

### Layers and Priority

- **Playback Layer** - cues on the same layer replace each other; cues on different layers play together (default 0)
- **Priority Override** - an optional sACN priority (1–200) replacing the recorded **100**

See [Layers & Priority](/dmx-core-100/playback/layers-and-priority) for how concurrent playback combines.

### Fade Mask

:::tip[Web UI only]
The **Cue Fade Masks** editor (under **Lighting Setup**) selects which DMX channels participate in fades. Channels excluded from the mask switch instantly instead of fading - useful for non-dimmable functions like gobos or color wheels.
:::

### Channel Rules

[Channel Rules](/dmx-core-100/playback/channel-rules) adjust the output without modifying the cue files: cap or scale channels that were recorded too bright, copy channels to fixtures added after the show was recorded (multipatch), or repeat a few channels over a pixel tape. Rules apply to every source on the output, not only cues.

## Intensity

:::tip[Web UI only]
A dynamic cue's detail page shows its **intensity** over time under the buttons: how bright the look is at each moment, from all slots or from one slot you pick in the list. The playhead follows playback, and the parts outside the in-point and out-point are dimmed.
:::

- **Zoom** with the magnifier buttons or **Ctrl+wheel** over the intensity; **Shift+wheel** or the scroll bar moves along a zoomed view, and **Fit** shows the whole cue again.
- The intensity holds every slot at its last value. Many consoles do not resend a slot that has not changed, so a slot that was set once and left alone still counts for the whole time it is lit.
- Drag the yellow **in-point** and **out-point** markers to trim the cue; the fields follow, and **Save** stores them.
- **Test In** plays the cue once from the in-point, and **Test Out** plays the two seconds before the out-point. Both use the points on the page, saved or not, and store nothing; an empty point means the start or the end of the recording. When less than two seconds lie between the points, **Test Out** plays from the in-point. A cue's attached sound plays along with the same points.
- Each test starts over, also when the cue is paused or already playing. Messages about tests, Trim and saving appear at the bottom of the page.

### Trim to Content

**Trim** under the intensity sets the in-point and out-point so the cue skips the black at its start and end. It only fills in the fields: **Save** stores them, and the recording itself is not changed.

- **Black** (the button, and the default) skips the frames where every slot is at zero.
- **Black and still** (from the arrow next to the button) also skips the parts at the ends where the look does not move, keeping the still frame right next to the movement. Use it for a recording that was started early or stopped late on a held look.
- The note at the bottom of the page says where the cue now plays, or that it is all black or has nothing to trim. If the loop points would lie outside the new part, it says so: move or clear them before you save.
- To undo it, clear the in-point and out-point and save.

On the touchscreen, **Trim black start/end** in the cue settings does the same as **Black** and saves the points at once. It does not change the recording, and when the loop points would lie outside the trimmed part it changes nothing.

## Loop Points

:::tip[Web UI only]
Loop points are set on a dynamic cue's detail page. The touchscreen shows them in the cue settings (**Not set** when there are none) but does not change them.
:::

With loop points, a cue that plays more than once plays the part before the loop start once (the **intro**), then repeats only the part between the **loop start** and the **loop end**, then plays the rest (the **outro**). A show with a slow build-up can loop just its main part, or a recording with still frames at both ends can loop without the jump at the join.

- They take effect when the cue plays with a **Loop** count of 2 or more, or 0 (forever). With a loop count of 1 the cue plays straight through, as before.
- They are file positions, like the in-point and out-point, and must lie between the two. The loop must be at least half a second long. Set both or neither.
- **Bounce Playback** ignores loop points, so the page hides them while bounce is on.
- Playback started anywhere uses them: the Web UI, the touchscreen, triggers, schedules, playback faders and [timelines](/dmx-core-100/playback/timelines#the-editor).
- An attached sound with **Restart Sound at Loop** goes back to the loop start with the cue, not to the beginning.
- Quantizing the timing on the touchscreen rewrites the recording, so it clears the loop points.

### Setting the Loop

1. Click **Add Loop** under the intensity. A first loop appears on the middle third of what plays, shaded between two blue brackets.
2. Drag the brackets, or type the times in **Loop start** and **Loop end**. The intensity helps: put both points where the look is the same.
3. Click **Test Seam** to hear and see the join: the cue plays from two seconds before the loop end and jumps back, with the points on the page even before you save them. It repeats until you stop it.
4. **Save** stores the points. **Clear Loop** removes them.

**Finish** (shown while the cue plays) stops the repeating: the pass under way plays to the loop end, then the outro plays and the cue ends. A Stop or Fade Out acts at once, as always.

### Finding Loops

**Find Loops** searches the cue, between the in-point and the out-point, for places where it can loop without a visible jump: where the look at the loop end, and the frames around it, match the loop start. The search runs on the unit in the background, takes a few seconds for a typical show and longer for a long one, and waits while a recording is running. **Cancel** stops it.

The suggestions come longest first, each with a rating:

| Rating | Meaning |
|--------|---------|
| **Seamless** | No visible difference at the jump |
| **Good** | A few channels change a little, for example *12 of 18,840 channels change at the jump, most in slot 14* |
| **Visible jump** | Listed only when nothing better was found |

Hover over a suggestion to see it outlined on the intensity, and click **Use** to fill in the loop points. When the look never comes around again, the page says so instead of offering poor matches.

With loop points set, **Find End for Start** keeps the loop start and searches only for matching loop ends, and **Find Start for End** does the opposite: useful when you know where the loop should begin.

## Playback Controls

During playback, the **Web UI** shows a progress bar with **pause/resume**, **scrub** (drag to any position), and **stop**. On the **touchscreen**, the home screen shows the currently playing cue with a stop button.

## Duplicating Cues

In the **Web UI**, duplicate a cue to create a copy with the same DMX data but a new name and code - useful for variations with different dimmer, in/out points, or layer settings. Fade and loop still come from the list **Default Settings**.

## Compressed Storage

:::tip[Web UI only]
Open a dynamic cue and use **Compress** to store its recording compressed on disk (zstd, typically 3–5x smaller for real show content). Playback reads the compressed file directly - in/out points, looping, bounce and every other setting work as before - and the cue page shows **Size on disk (compressed)** next to the content size. **Decompress** restores the plain file.
:::

![Compress cue confirmation](/assets/web/cue-compress-dialog.png)

Before you compress, note:

- **Older software cannot play compressed cues.** If the device is switched to a release without compressed-cue support, or a backup holding a compressed cue is restored on such a device, that cue stays unplayable until it is decompressed on a release that supports it.
- **Downloads and backups contain the compressed file** (`.cap.zst`). Wireshark opens it directly; other tools need `zstd`.
- Playback uses slightly more CPU.
- The previous file is kept as an archive for a few days before its space is reclaimed, so free space does not drop right away. Decompressing needs free space for the full content size.
- The cue stops if it is playing.

Both actions need the **Process Cues** permission.

## Technical Details

Cues are stored as Wireshark PCAP files internally (`.cap`, or `.cap.zst` when [stored compressed](#compressed-storage): a standard zstd file with a seek table, so `zstd -d` yields the plain PCAP and Wireshark reads it as it is) and can be either ArtNet or sACN. They are automatically converted during playback if the output protocol differs from the format used during recording.

The `code` field is used in API trigger events and external control protocols. Codes must be unique and cannot be empty. Non-admin users can rename and delete cues they created within 24 hours of creation.
