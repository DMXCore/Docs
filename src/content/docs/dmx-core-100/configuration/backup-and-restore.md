---
title: Backup & Restore
description: Back up and restore your configuration and content
---

The DMX Core 100 provides several ways to back up your data (cues, presets, schedules, settings, and more) and restore it - either on the same device or a different one.

## Backup Methods

### Local Backup

In the **Web UI**, go to **Backup & Restore**:

- **Backup to Local** - write a backup file on the device
- **Download Backup** - download a backup file to your computer
- **Backup to Cloud** - upload to the DMX Core cloud (api.dmxcore.com)

**Create Backup** is only the title of the confirm dialog, not a button.

On the **touchscreen**, go to **Utilities > Local Backup** (admin mode required). You will be asked **Full Backup** Yes/No, then **Select backup destination (size: …)** with **USB Flash Drive (Part N)**, **Micro SD Card**, **Refresh**, or **No external devices detected**.

### Cloud Backup

Back up your data to the DMX Core cloud. Cloud backups can be restored on any DMX Core 100 device.

In the **Web UI**, use **Backup to Cloud**. On the **touchscreen**, go to **Utilities > Cloud Backup**.

![Backup & Restore page](/assets/web/backup-restore.png)

### USB Backup

You can also back up to a USB memory stick:

1. Insert a FAT32 or exFAT formatted USB drive
2. On the touchscreen, go to **Utilities > Local Backup**
3. Choose the USB destination when prompted

## Restoring

### From a Local Backup

1. In the Web UI, go to **Backup & Restore** and click **Restore backup**
2. The **List of backups** page has a **Local / Cloud / Custom Cloud** dropdown
3. Under **Local**, use the file input (**Drag and drop a file here, or click to select a file**) then **Upload**
4. Click the restore icon on the uploaded file. **Select item to restore** offers **Full Backup (FULLDEVICE)** - confirm to replace everything

On a wall-mounted appliance the service restarts. On Windows, macOS, or Linux desktop, the application **closes** - start it again from the usual shortcut.

### From Cloud Backup

1. In the Web UI, go to **Backup & Restore** and click **Restore backup**
2. Switch the dropdown to **Cloud** (this device) or **Custom Cloud**
3. **Custom Cloud** asks for a **Custom Device Serial** - the serial of the unit the backup was created on
4. Choose the backup and restore

### From USB

1. Insert the USB drive with the backup file
2. On the touchscreen, go to **Utilities > File Explorer**
3. Open the backup ZIP and choose **Restore as full backup (replace everything on this device)**

## Sharing a Configuration

A configuration file is for handing a setup to someone else, or copying it to another unit. It holds what is programmed on the unit and nothing about the unit itself:

- **In the file:** fixtures, zones, presets, cues, sounds, timelines, schedules, triggers, outputs, panels, custom menus and images.
- **Not in the file:** system settings, network settings, the license, users and PINs, API keys, Satellite Unit links, plugins, the audit log and logs.

On the **Backup & Restore** page, under **Share Configuration**:

- **Export Configuration** downloads the file (`.dmxconfig`).
- **Import Configuration** loads one. It replaces everything programmed on the unit with what is in the file and restarts the unit (on a computer, the app closes and you start it again). The unit's own settings, license, users and PINs stay as they are.

A full backup can be imported the same way, to take only its programming. A file made with a newer software version than the unit runs is refused: update the unit first.

Ready-made demo setups to load this way, for inspiration or as a starting point, are in the [demos on GitHub](https://github.com/DMXCore/DmxCore100-Demos).

Use a backup, not a configuration file, to protect a unit: only a full backup restores the unit's settings and users.

## S-Play Import

The DMX Core 100 can import backup files from Enttec S-Play devices, making migration straightforward.

## Demo Data

The system includes a demo data feature that creates ready-made sample content - cues, presets, sounds, effects and [color palettes](/dmx-core-100/lighting/color-palettes) - with no external hardware required. This is useful for testing and learning the system before setting up your own data.

In the **Web UI**, go to **Backup & Restore** and click **Create Demo Data**. Filter by type, select the items you want, and click **Create Selected**. Under **Color Palette**, selecting a palette group brings its palettes along, and a palette whose name already exists is reused.

## What's Included in a Backup

A full backup includes:

- All cues, presets, sounds, and timelines
- Schedules and input triggers
- Fixture configuration and zones
- Custom menu configuration
- User accounts and roles
- System settings

:::note
A full restore copies `host-config.json`, which includes **Override Host Name**, **Custom NTP Server**, and **Enable Internet Passthrough**. OS-level IP/DHCP settings are not in that file and stay with the unit. See [Move Data Between DMX Core 100 Units](/dmx-core-100/common-tasks/move-data-between-dmx-core-100-units).
:::

For moving data between units, see [Move Data Between DMX Core 100 Units](/dmx-core-100/common-tasks/move-data-between-dmx-core-100-units).

## Factory Reset

To wipe the device back to empty first-start defaults without restoring a backup, use **Factory Reset** on **Utilities > System**. Local backup files are kept so you can restore afterward. Network settings and the device license are also kept. Factory reset does **not** unregister a hardware appliance from the [portal](/dmx-core-100/remote-management) - the unit's identity stays with the hardware - but it does delete user accounts, roles, and API keys.

See [Factory Reset](/dmx-core-100/configuration/utilities#factory-reset).
