---
title: Status API
description: Anonymous HTTP endpoints for monitoring systems - device health and the playback state of every cue, timeline and sound
---

The DMX Core 100 answers two read-only HTTP requests for monitoring systems such as
PRTG, Zabbix, Nagios, Uptime Kuma or a building management system. They need no login
and no API key, change nothing on the unit, and are not written to the activity log.

| Request | What it returns |
|---------|-----------------|
| `GET /api/status` | Device health (CPU, memory, storage, temperatures, uptime), what is playing now, the recorder state and the schedules |
| `GET /api/status/playback` | Every cue, timeline and sound with its playback state, and whether DMX output is off |

Use the same address and port as the Web UI: port **80** (HTTP) or **443** (HTTPS) on
the wall unit, **8000** or **8001** on the desktop software. A poll every 30 seconds is
plenty.

```
http://<device-host>/api/status
http://<device-host>/api/status/playback
```

Send the requests without an `Authorization` header. Both return JSON with camelCase
field names. Ignore fields you do not use; new ones may be added.

:::note
These requests show what the unit is doing to anyone who can reach it on the network:
show name, item codes and schedule names. Keep the unit on a trusted LAN or VPN. To
**control** the unit from another system, use the
[Integration API](/dmx-core-100/integrations/integration-api), which needs a key.
:::

## Device status

`GET /api/status`

```json
{
  "hostName": "dmxcore-lobby",
  "deviceNickname": "Lobby",
  "appVersion": "2026.1215.1",
  "sysCpuUsage": 12.5,
  "appCpuUsage": 8.1,
  "sysMemoryUsageMB": 900,
  "sysMemoryTotalMB": 4000,
  "appMemoryUsageMB": 700,
  "storageUsageMB": 1000,
  "storageTotalMB": 28000,
  "cpuTemperatureC": 59.4,
  "boardTemperatureC": 47.0,
  "audioAvailable": true,
  "networkSpeedMbit": 1000,
  "playerDurationS": 180.0,
  "playerPositionS": 42.5,
  "playerName": "Party Boat",
  "playerCode": "PARTYBOAT",
  "playerActive": true,
  "lightActive": true,
  "soundActive": true,
  "appUpTimeH": 2.5,
  "sysUpTimeH": 10.0,
  "showName": "Paradise Unknown",
  "recorder": "INACTIVE",
  "schedules": [
    {
      "scheduleId": 8,
      "name": "Evening",
      "code": "EVENING",
      "enabled": true,
      "description": "Every day at 18:00",
      "nextStart": "2026-12-15T18:00:00"
    }
  ]
}
```

| Field | Meaning |
|-------|---------|
| `hostName`, `deviceNickname` | The unit's host name, and its nickname when one is set (left out otherwise) |
| `appVersion` | Software version |
| `sysCpuUsage`, `appCpuUsage` | CPU usage in percent, of the whole system and of the DMX Core application |
| `sysMemoryUsageMB`, `sysMemoryTotalMB`, `appMemoryUsageMB` | Memory in use and installed, and the application's share |
| `storageUsageMB`, `storageTotalMB` | Storage in use and in total |
| `cpuTemperatureC`, `boardTemperatureC` | Temperatures in °C; left out when the platform has no reading (typical on the desktop software) |
| `networkSpeedMbit` | Link speed; left out when unknown |
| `audioAvailable` | Whether the unit has working audio output |
| `playerName`, `playerCode` | The item playing now (the last one started), or `null` when nothing is playing |
| `playerDurationS`, `playerPositionS` | Its length and position in seconds; left out when unknown |
| `playerActive` | A cue, timeline or sound is playing |
| `lightActive` | Light is being output: something is playing, or fixtures are controlled directly |
| `soundActive` | Sound is being output |
| `appUpTimeH`, `sysUpTimeH` | Hours since the application and the system started |
| `showName` | The show name set on the unit |
| `recorder` | `INACTIVE`, `ACTIVE` (entered, waiting), `PREVIEW`, `PREVIEWWITHDATA`, `RECORDING`, `SAVING`, `TRIGGERFINISHED` or `UNKNOWN` |
| `schedules` | Every [schedule](/dmx-core-100/scheduling-automation/schedules): whether it is enabled and its next start, in the unit's display time zone (`null` when it will not run again) |

## Playback status

`GET /api/status/playback` answers "is everything that should be running, running?"
in one request. Every cue, timeline and sound is listed with its ID, its code and a
status:

```json
{
  "outputMute": false,
  "cues": [
    { "id": 1, "code": "CUE1", "status": "STOPPED" },
    { "id": 2, "code": "CUE2", "status": "PLAYING" }
  ],
  "timelines": [
    { "id": 3, "code": "PARTYBOAT", "status": "PLAYING" },
    { "id": 1, "code": "THUNDER", "status": "ARMED" }
  ],
  "sounds": [
    { "id": 6, "code": "PARTYBOAT", "status": "PLAYINGTIMELINE" },
    { "id": 12, "code": "SOUND1", "status": "STOPPED" }
  ]
}
```

Add `?active=true` to leave out everything that is stopped:

```
GET /api/status/playback?active=true
```

```json
{
  "outputMute": false,
  "cues": [],
  "timelines": [ { "id": 3, "code": "PARTYBOAT", "status": "PLAYING" } ],
  "sounds": [ { "id": 6, "code": "PARTYBOAT", "status": "PLAYINGTIMELINE" } ]
}
```

- Without `?active=true`, stopped items are listed too, so a monitor can tell a stopped
  item from one that was deleted or renamed.
- Items are identified by their **code**, which stays the same when an item is
  renamed, and by their ID. Names are not included, to keep the response small.
- Items marked admin-only are left out.
- `outputMute` is `true` while DMX output is turned off with
  [Output Off](/dmx-core-100/basics/blackout-and-stop#output-off). Playback keeps running
  underneath, so the statuses still show what would be on the outputs. On a pair of
  units used as a backup for each other, this tells which one is sending.

### Status values

| Status | Cues and sounds | Timelines |
|--------|-----------------|-----------|
| `PLAYING` | Started on its own: a button, a schedule, a trigger or the API | Running |
| `PLAYINGTIMELINE` | Running only because a timeline plays it | - |
| `PAUSED` | - | Paused by a user, or paused after timecode was lost with **Auto Resume Off** |
| `ARMED` | - | Starts or resumes by itself when timecode arrives |
| `STOPPED` | Not running | Not running |

- A cue or sound that is started on its own while a timeline plays it as well is
  `PLAYING`.
- A paused cue or sound counts as playing.
- A cue's own audio is reported on the cue, not on its sound.
- A timeline is `ARMED` when it [follows timecode](/dmx-core-100/playback/timecode-chase)
  and will start or resume without anyone pressing Play: it is waiting for the show
  with **Auto Start On**, it paused after timecode was lost and **Auto Resume** is
  **On**, or Play was pressed before timecode reached the timeline. A timeline that was
  stopped or paused by a user, stopped by **Auto Stop: On, stop**, or is waiting at a
  [Hold](/dmx-core-100/playback/hold-milestones) is not `ARMED`.
- Accept status values you do not know; more may be added.
