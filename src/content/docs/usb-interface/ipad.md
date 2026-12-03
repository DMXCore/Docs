---
title: Using the USB Interface with an iPad
description: Set up and check the DMX Core USB Interface from an iPad with the DMX Core USB Interface Utility, and send DMX from lighting apps over the USB network
---

The DMX Core USB Interface works with an iPad over a USB-C cable. The iPad powers it, so there is no power supply to bring. There are two parts to it:

* The **DMX Core USB Interface Utility** for iPad shows what the interface is doing, sends test levels, finds and sets up RDM fixtures, changes settings, activates the interface and updates its firmware. On the home screen it is called **DMX Core USB**.
* **Lighting apps** on the iPad send DMX to the interface with sACN or Art-Net, over the interface's [USB network](/usb-interface/usb-network/). An iPad gives apps no access to USB serial ports, so this is the only way an app there can send DMX to it.

You can use the utility on its own, as a DMX tester and RDM tool, without any lighting app.

## What you need

* A DMX Core Pico 2 with **USB Interface firmware 1.0.33 or later**.
* An iPad with a USB-C port, and a USB-C cable that carries data (some charging cables don't).
* The utility: install [**DMX Core USB Interface Utility**](https://apps.apple.com/app/id6841251143) from the App Store.

## The utility

Plug the interface into the iPad and open the utility. The interface shows up by itself, with the same window as on a computer: the port cards on the left, and the **DMX levels**, **RDM** and **USB network** panes beside them. See [DMX Core USB Interface Utility](/usb-interface/config-utility/) for what each part does.

A few things are different on an iPad:

* **No serial ports.** What the computer version shows about the serial port and the program using it is left out, and so are the settings that only matter for a program on a serial port (the timeout and what to send when the program stops, and the input rate). The header says instead whether a lighting app is sending over the network.
* **Activation** works the same: tap **Activate** with the iPad online. See [Activation](/usb-interface/config-utility/#activation).
* **The log** for support is in the Files app: **On My iPad > DMX Core USB > Logs**.
* **Updates** to the utility come from the App Store.

## Sending DMX from a lighting app

Lighting apps reach the interface over its USB network, with sACN or Art-Net. The USB network is a setting, off by default.

1. With the interface plugged in, the utility shows a blue banner: **USB network is off.** Tap **Turn on**. The interface restarts and is back in a few seconds; there is nothing to unplug.
2. Open the **USB network** pane. It shows the interface's **Device** address and the address the iPad got, both starting with `169.254`.
3. In your lighting app, add an sACN or Art-Net output on the universe of the port you want (by default, port A is sACN universe 1 or Art-Net Port-Address 0; port B is sACN universe 2 or Art-Net Port-Address 1). If the app lets you enter a destination address, enter the **Device** address.
4. Start sending. The port card's **Network** row and the **USB network** pane show who is sending and at what rate.

If you only use the utility as a tester and RDM tool, tap **Don't show again** on the banner instead. **About > Remind me when USB network is off** brings it back.

The universes, who drives a port when several things send, and the **Received** list that shows universes no port is set to, are the same as on a computer: see [USB Network](/usb-interface/usb-network/).

### If nothing arrives

* **Send to the Device address** (unicast) when the app allows it. An iPad that is also on Wi-Fi sends sACN multicast and Art-Net broadcast on the network it chooses, which is usually Wi-Fi, so they may never reach the interface. If the app can't send to an address, turn Wi-Fi off while you use the interface.
* **Check the universe** in the **Received** list. Art-Net counts from 0 and sACN from 1, so "Universe 1" in an app is often Art-Net Port-Address 0.
* **Check that the pane says the license includes the USB network.** An interface activated before firmware 1.0.24 needs **Activate** once more.

Tested with Luminair on iPadOS, with Art-Net and with sACN.

### RDM from a lighting app

With firmware 1.0.34 or later, an Art-Net app can also find the RDM fixtures on the interface's ports and set them up: see [RDM over Art-Net](/usb-interface/usb-network/#rdm-over-art-net). In Luminair, enter the interface's **Device** address as the Art-Net node (unicast on, broadcast off), turn on RDM for the universe, and tap **RDM** under the node.

An app looks for RDM fixtures with a broadcast, and an iPad on Wi-Fi sends broadcasts there instead of to the interface. If the app finds no fixtures, turn Wi-Fi off on the iPad while you use RDM, so its network traffic goes to the interface.

The utility's own **RDM** pane works either way and needs no USB network.

## Updating the firmware from the iPad

Tap **Firmware…**, pick the version and tap **Install**. The interface restarts as a USB drive named **RPI-RP2**, and iPadOS shows its file dialog: choose that drive and tap **Open**. The utility copies the firmware onto it, and the interface restarts with the new firmware and shows up again.

iPadOS doesn't let an app find an attached drive by itself, which is why it asks you to point at it.

## The MIDI port

From firmware 1.0.33 the interface also shows up as a **USB MIDI port**. An iPad gives apps no other way to talk to a USB device, so the utility there uses that port to reach the interface. The interface is not a MIDI instrument: it sends no notes and ignores anything else sent to the port.

The port also appears on a computer, in programs that list MIDI ports. If it is in the way there, turn it off in the utility on the computer: **Settings… > Advanced > Show the interface as a MIDI port**. With it off, the utility on an iPad no longer finds the interface, until you turn it on again from a computer.

## iPhone

The utility is for iPad. It is not available for iPhone.

## Getting help

See [Troubleshooting](/usb-interface/troubleshooting/) and the [FAQ](/usb-interface/faq/) first. If that doesn't solve it, [contact us](https://dmxprosales.com/pages/contact-us), and attach the log from the Files app (**On My iPad > DMX Core USB > Logs**) if you can.
