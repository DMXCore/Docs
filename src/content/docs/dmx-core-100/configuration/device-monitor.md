---
title: Device Monitor
description: Discover and monitor the devices in your lighting network
---

The Device Monitor discovers hardware on your network and keeps an eye on it - so you find out about a failing pixel controller or an unplugged interface before the audience does.

:::tip[Web UI]
The Device Monitor is available under **Utilities > Device Monitor**. (Earlier releases called this page *Device Status*.)
:::

:::note[Full license]
The Device Monitor is part of the Full license (and of demo mode). It is not in the [Basic license](/dmx-core-100/desktop-software#basic-license): a Basic unit has no Device Monitor page, scans for nothing and monitors nothing. Devices that were being monitored are kept and are watched again after a move to Full.
:::

![Device Monitor with discovered Advatek, DMXking, and Stream Deck devices](/assets/web/device-monitor.png)

## Discovering Devices

Click **Scan** to search the network. Discovered devices are listed with their identity read straight from the hardware:

- **Advatek PixLite** pixel controllers - model, firmware, and IP; see the [Advatek Lighting integration](/dmx-core-100/integrations/advatek-lighting) for the deeper features (per-port Create Output, electrical monitoring, drift detection)
- **DMXking** interfaces (eDMX, LeDMX, …) - model, serial, supported universes, and firmware
- **Stream Deck** devices connected over USB
- **RDM devices** reachable over Art-Net
- **Other DMX Core units** on the network - name, model, software version, and IP; see [Other DMX Core Units](#other-dmx-core-units)

Click **Monitor** on a discovered device to add it to the monitored list. Devices that can't be discovered automatically can be added with **Add Manual Monitor**.

Discovered devices are tracked by MAC address, so a device that moves to a new IP address (a DHCP lease change, say) is picked up at its new address on the next **Scan**. The address of a network device can also be changed by hand in its **Edit** dialog.

For an Advatek controller, the monitor editor includes **Expose web UI via tunnel**: when the portal tunnel to this Core is open, that controller's own web UI becomes reachable through it. See [Cloud Tunnel](/dmx-core-100/integrations/cloud-tunnel#expose-another-devices-web-ui-via-tunnel). Requires the same remote-access subscription as the Core tunnel.

## Monitoring

Monitored devices are checked periodically. The list shows each device's **status** and **last seen** time, and status snapshots are sent when a device connects and at startup. Events (connected, disconnected, configuration drift, out-of-range readings) flow into the system for alerting and history.

If the device is registered to the [DMX Core portal](/dmx-core-100/remote-management), its monitored peripherals are reported there too - including email alerts when a device or peripheral enters a problem state.

For real-time inspection of the DMX data itself, see the [Output Monitor](/dmx-core-100/configuration/output-monitor).

## Other DMX Core Units

One DMX Core can watch the others on the same network, hardware units and desktop software alike. They appear under **DMX Core** in the scan list, with a button that opens that unit's own Web UI.

Click **Monitor** on a unit to watch it. The check asks the unit's application for its status, so **Connected** means the DMX Core software on it is running, not only that the hardware answers on the network. A unit that stops answering goes to **Disconnected** after three missed checks, raises a configuration issue here, and is reported to the portal like any other monitored device.

The unit's **Status** page shows what it reports about itself:

- name, model, software version, and unit ID
- its Linked Units role (Main Unit, or Satellite Unit of which Main Unit)
- the show name, what is playing, the recorder state, and whether its output is off
- how long it has been running, temperatures, CPU, memory, and storage

Turn on **Monitor firmware version** to be told when the unit's software version changes, for example when one unit of a pair was updated and the other was not.

Good to know:

- A unit is tracked by its own ID, so it stays the same device when its name or IP address changes. A unit with two network connections is listed once.
- A unit on another subnet is not found by the scan. Add it with **Add Manual Monitor**, device type **DMX Core unit**, and its address; add the web port when it is not 80 or 8000 (`192.168.1.50:8011`).
- A unit running software from before this feature shows as Connected with the note "Update this unit to see its details".
- The unit being watched needs nothing: no setting, no sign-in, and no particular license. Only the unit doing the watching needs the Device Monitor.
- A Satellite Unit does not run the Device Monitor itself, but it can be watched.

### On the portal

When the watching unit is registered to the [DMX Core portal](/dmx-core-100/remote-management), a monitored unit is reported there like any other monitored device. When the monitored unit is registered in the same account as well:

- On the watching unit's **Monitoring** tab, the row's name is a link to the monitored unit's own page.
- The monitored unit's page has **On its network**: what each unit that monitors it reports, for example "Booth sees it as running". When a unit shows as offline on the portal, this tells a unit that has stopped from one that has only lost its internet connection.

A unit that was added by address is reported, but not linked.

### Limits

For a monitored unit, the **Status** page has a **Limits** table below Unit Status. Tick a row to get an alarm when that value stays past its limit:

| Value | Alarm when | Default |
|---|---|---|
| CPU temperature | above the limit | 80 °C for 1 minute |
| Module temperature | above the limit | 70 °C for 1 minute |
| CPU usage | above the limit | 90% for 5 minutes |
| Memory used | above the limit | 90% for 5 minutes |
| Free storage | below the limit | 1 GB for 1 minute |

Both numbers can be changed when ticking the row and later with **edit**.

- The time is how long the value has to stay past the limit. A short spike is not an alarm: while the time is running the row still says **OK** and the line below it says what is building up. One reading back inside the limit ends the alarm and starts the count over.
- Free storage is in GB, not a percentage, so the same limit works for a small module and a large disk.
- The CPU usage a unit reports is its average over the last minute.
- Only the values a unit reports are listed. Desktop software reports no temperatures.
- An alarm shows as **Out of range** on the row and on the device in the monitored list, and is reported to the portal like any other monitored value.

### Satellite Units of this unit

On a Main Unit, its own [Satellite Units](/dmx-core-100/integrations/linked-units) get a little more:

- In the scan list a connected Satellite Unit is marked **Satellite Unit of this unit**. One on another subnet is listed too, from its connection to this unit, so it does not have to be added by address.
- Its **Status** page has the row **Link to this unit**: Connected or Not connected. This is separate from the device status. A Satellite Unit that lost its link but is still running stays **Connected** with the link shown as Not connected.
- It is checked the moment its link comes or goes, so a Satellite Unit that stops shows as **Disconnected** within seconds, not after three missed checks.

Both units need software from 12/01/2026 or later for this.
