---
title: DMX Core USB Interface Utility
description: Install and use the DMX Core USB Interface Utility to check ports, view DMX levels, change settings, update firmware and use RDM
---

The DMX Core USB Interface Utility shows what the interface is doing (ports, DMX levels, RDM), changes its settings, sends test patterns and installs firmware. It runs on **Windows, macOS and Linux**, and updates itself when a new version is published. There is also a version for **iPad**: see [Using the USB Interface with an iPad](/usb-interface/ipad/).

## Monitoring and RDM while your lighting software runs

The utility talks to the interface over a USB connection of its own, separate from the serial port your lighting software uses. So while your software has the interface open and is running a show, the utility can still:

* show each port's status: what it is doing, frames sent and received, and whether the program is still sending,
* show the live DMX levels of every channel, sent or received,
* run RDM: discover fixtures, change their DMX address, label or personality, identify them and read their sensors, without stopping the show.

You don't need to close your lighting software to check what the interface is doing. Test sends are the one thing that waits until the software has closed the interface.

![The utility showing live DMX levels on port A while a program has the serial port open ("COM21: A program has the serial port open")](/assets/usb-interface/monitor-while-program-runs.png)

## Install

### Windows

Download and run [DMXCoreUSBUtility-Setup.exe](https://downloads.dmxcore.com/velopack/usb-utility/win/DMXCoreUSBUtility-Setup.exe) (64-bit Windows). It installs the utility and starts it.

### macOS

Download and open the installer for your Mac (Apple menu > **About This Mac** shows which one you have):

* [Apple silicon (M1 or later)](https://downloads.dmxcore.com/velopack/usb-utility/osx-arm64/DMXCoreUSBUtility-osx-arm64-Setup.pkg)
* [Intel](https://downloads.dmxcore.com/velopack/usb-utility/osx-x64/DMXCoreUSBUtility-osx-x64-Setup.pkg)

### Linux (x86_64)

Paste this into a terminal:

```bash
curl -fsSL https://downloads.dmxcore.com/velopack/usb-utility/linux-x64/install.sh | sh
```

It puts the utility in `~/Applications`, adds it to the applications menu and starts it. Or download the [AppImage](https://downloads.dmxcore.com/velopack/usb-utility/linux-x64/DMXCoreUSBUtility-x86_64.AppImage) yourself and make it executable.

The utility needs libusb, which most desktop distributions include. If it is missing, install it first (for example `sudo apt install libusb-1.0-0`).

The first time the utility sees the interface, Linux does not let it open the device yet. Click **Allow USB access** and enter your password; the utility adds the udev rule Linux needs.

### iPad

Install [DMX Core USB Interface Utility](https://apps.apple.com/app/id6841251143) from the App Store. See [Using the USB Interface with an iPad](/usb-interface/ipad/) for what you need and what is different there.

### Updates

The utility checks for a new version every time it starts. When one is ready, a **Restart to update** button appears at the bottom of the window. **About > Check for updates** checks right away. On an iPad, updates come from the App Store.

## The main window

Plug in the interface; it shows up by itself. With more than one interface plugged in, pick one at the top.

![The main window with a DMX Core Pico 2: port A receiving, port B sending, and port A's DMX levels](/assets/usb-interface/main-window.png)

The top of the window shows the interface's name, serial number, firmware version, and how long it has been running. It also shows how many messages it has had from the computer and, on a DMX Core Pico 2, whether it has one serial port or one per DMX port. The buttons:

* **Settings…** changes what the interface keeps across power cycles. See [Settings](/usb-interface/settings/).
* **Firmware…** shows the installed firmware and installs a new one. See [Installing the Firmware](/usb-interface/installing-firmware/#updating).
* **Identify** blinks the interface's LEDs for 10 seconds.

If the interface reports a problem, it is listed under these buttons.

### Activation

The USB Interface sends DMX only once the board is activated. A board that isn't shows a red banner under the buttons: **This USB Interface is not activated, so it sends no DMX.** Click **Activate** with the computer online. The utility sends the board's ID and firmware version to DMX Core, gets the board's activation back and stores it on the board. When it is done, the window says **Activated: this USB Interface sends DMX now.**

You only do this once per board. The activation is kept through firmware updates and power cycles, and the board works without the utility or an internet connection afterward. DMX input, monitoring and settings work before activation too; output, RDM and test sends don't.

The banner also shows the board's **unique ID**, with a **Copy** link. If activation fails, the banner says why. If it says the board can't be activated, [contact us](https://dmxprosales.com/pages/contact-us) with that ID.

### Port status

Each DMX port has a card:

| Field | Meaning |
| --- | --- |
| Mode | What the port is doing now (Idle, Output, Input) and its direction setting |
| Frames sent | DMX frames sent on the port. This keeps counting after the program stops, because the interface repeats the last frame. |
| From computer | DMX frames the program on the computer has sent to this port, so you can see whether it is still sending |
| Frames received | DMX frames received on the port, and the rate |
| Other packets | Packets with other start codes than DMX levels, such as RDM or text |
| Overruns | Receive errors |
| Last received | How long ago the last frame came in, and how many channels it had |
| Serial port | The serial (COM) port name for this port |
| Program | Whether a program has the serial port open, and its output rate |

Click a port card to show that port in the DMX levels and RDM panes.

### DMX levels

The **DMX levels** pane shows all 512 channels of the selected port, live: what the port is sending, or what it receives.

### Test send

The **Test** tab on the right edge sends test levels on the selected port: one level on a range of channels, red, green or blue on RGB pixels from the first channel, or a moving sine wave. Click **Start test**; closing the pane ends the test. Test sends are off while a program is using the interface, and on a port set to Input.

![Test send on port B: a sine wave on channels 1-512, shown live in the DMX levels](/assets/usb-interface/test-send.png)

## RDM

The **RDM** pane finds and sets up RDM fixtures on the selected port.

1. Select the port and click **RDM**.
2. Click **Discover**. The fixtures found are listed on the left. Discovery mutes the fixtures for a moment and unmutes them when it is done.
3. Pick a fixture to see its details: manufacturer and model, UID, DMX address, personality, sensors, and status messages.

For the selected fixture you can:

* Change its **Label**, **DMX address** and **Personality**, each with **Set**.
* Turn **Identify** on to make it show itself (blink, move or flash), until you turn it off.
* **Refresh** to read everything from it again, or **Read again** for the sensors.

RDM works while lighting software is using the interface. Discovery still mutes the fixtures for a moment, and the software may run its own RDM at the same time.

![The RDM pane on port B with two fixtures found and one selected](/assets/usb-interface/rdm.png)

## Troubleshooting log

The utility keeps a log for support: a text file per day, kept for a week. **About > Open log folder** opens it. It records the devices found, errors, firmware installs, settings changes and update checks, but no DMX levels. Attach it when you ask us for help.
