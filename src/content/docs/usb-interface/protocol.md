---
title: Protocol Specification
description: The USB Interface firmware's serial protocol for lighting software developers - finding the interface, the Enttec-compatible messages with their extensions, RDM and the settings message
---

This page is for developers who want their lighting software to drive the USB Interface through its serial port: sending and receiving DMX and RDM with the Enttec DMX USB Pro messages and a few extensions. If you only want to use the interface with existing software, see [Lighting Software](/usb-interface/lighting-software/).

Software that sends sACN or Art-Net can use the [USB network](/usb-interface/usb-network/) instead, which follows those standards and needs nothing from this page.

Multi-byte numbers are little endian unless a section says otherwise. Port A is port 0 and port B is port 1 where a port is a number, except in the few serial messages that count from 1, which say so.

## Finding the interface

| | |
| --- | --- |
| USB VID:PID | `2E8A:1180` |
| Manufacturer string | `DMX Core` |
| Product string | The product name, such as `DMX Core Pico 2` |
| Serial number string | 8 decimal digits, the same digits serial message 10 returns |

Find the interface by its VID and PID, not by its strings.

The USB interfaces are always in this order:

| Interface | Function |
| --- | --- |
| 0-1 | USB serial port (CDC ACM) |
| 2 | Reset interface, as on any Pico SDK device |
| 3 | Used by the [DMX Core USB Interface Utility](/usb-interface/config-utility/) |
| after 3 | Each only when its setting is on, in this order: the second serial port, the USB network adapter, the USB MIDI port (two interfaces each) |

`bcdDevice` changes with the set of interfaces, so the computer reads the new layout after a setting adds or removes one. Don't use it to identify the product.

### The serial port's name

* **Windows:** a COM port. Look it up by VID and PID.
* **Linux:** `/dev/ttyACM…`. Look it up by VID and PID, or use `/dev/serial/by-id/`.
* **macOS:** `/dev/cu.usbmodem` followed by the serial number and one more digit that macOS adds for the USB interface, so serial number `50932171` gives `/dev/cu.usbmodem509321711`. The path is therefore one character longer than the serial number. Match the port by the serial number of its USB device in IOKit, or as a prefix of the path, not by comparing the whole path.

### Serial numbers

The serial number is made from the chip's unique ID. It is the same on every computer, so the interface keeps its COM port number, but it is not guaranteed to be unique: two interfaces can share one, though it is rare. With [a serial port per DMX port](#a-serial-port-per-dmx-port), port B's serial port reports the serial number with its first digit moved on by 5.

## Serial protocol

The serial port is a USB CDC ACM port. The baud rate and the other line settings don't matter.

Every message, in both directions:

| Bytes | |
| --- | --- |
| 1 | `0x7E`, start of message |
| 1 | Label |
| 2 | Data length, least significant byte first |
| n | Data |
| 1 | `0xE7`, end of message |

The messages follow Enttec's *DMX USB Pro API* (v1.44) and DMXking's *USB DMX protocol specification* (v1.2). The interface answers as DMX Core, never as Enttec or DMXking.

### Messages

| Label | Direction | What the interface does |
| --- | --- | --- |
| 0x01 | to device | Restarts into the USB boot loader, for a firmware update |
| 0x03 | both | Get parameters: firmware version (see [below](#the-version-in-message-3)), break and mark after break in 10.67 µs units, rate, user configuration |
| 0x04 | to device | Set parameters: break (9-127) and mark after break (1-127) in 10.67 µs units, rate (0-40 frames per second, 0 = fastest), user configuration. They last for the session, which starts from the [settings](#settings). At least 12 µs of mark goes out |
| 0x05 | to host | Received DMX: a status byte (bit 0: frames were dropped because the queue to the host was full; bit 1: receiver overrun), the start code, the channels. Also carries RDM replies |
| 0x06 | to device | Send DMX on port A: the start code and 24-512 channels. Shorter frames are padded to 24 channels |
| 0x07 | to device | Send an RDM packet on port A ([RDM](#rdm)) |
| 0x08 | to device | Receive mode: 0 = send every frame (message 5), 1 = send on change (message 9) |
| 0x09 | to host | Change of state, as in the Enttec API |
| 0x0A | both | Serial number: 4 BCD bytes, least significant first |
| 0x0B | to device | RDM discovery (DISC_UNIQUE_BRANCH) on port A ([RDM](#rdm)) |
| 0x0C | to host | RDM timeout on port A: no usable reply, or a broadcast has been sent. No data |
| 0x4D | both | Manufacturer: ESTA ID `0x0744`, then the name `DMX Core` |
| 0x4E | both | Device: a 2-byte ID, then the name. The DMX Core Pico 2 is `0x0002`, `DMX Core Pico 2` |
| 0x62, 0x63 | both | Port count. The reply is label 0x63 with the number of DMX ports on this serial port |
| 0x64 | to device | Send DMX on port A, the same as 0x06 (DMXking's label for port 1) |
| 0x65 | to device | Send DMX on port B, the same way (DMXking's label for port 2). Ignored on hardware with one port |
| 0x7E | to host | A frame received on an armed port (see 0x80): port (1 = A, 2 = B), a sequence number that counts per port, then the frame from its start code. Any start code |
| 0x80 | both | Receive on one port. Data: port (1 = A, 2 = B), then 1 to arm it or 0 to disarm it. An armed port listens instead of sending, and its frames go to the host as message 0x7E, whatever message 8 says, so both ports can receive at once on one serial port. The reply is 0x80 with the port and its state now: 0 for a port set to Output or one that can't listen, and port 0 for a port the interface doesn't have. Sending on the port, 0x81 and 0xFF disarm it |
| 0x81 | both | Stop receiving on one port. Data: port (1 = A, 2 = B). The port stops forwarding received DMX, and an armed port is disarmed. Message 8 starts port A again. A port that is sending carries on. Answered with an empty 0x81 |
| 0x8E | to host | RDM timeout on port B, as 0x0C is for port A |
| 0x9D | to device | Send an RDM packet on port B, as 0x07 does on port A |
| 0xA5 | to host | An armed port's signal: port, then 1 before its first frame or 0 after 3 seconds without one |
| 0xB0 | both | Read and change the [settings](#reading-and-changing-settings-message-0xb0). DMX Core's own label |
| 0xB6 | to device | RDM discovery on port B, as 0x0B does on port A |
| 0xFE | both | Stop sending on one port. Data: port (1 = A, 2 = B). That port goes idle until its next Send DMX message; the other port and the input carry on. Answered with an empty 0xFE |
| 0xFF | to device | Stop: the driver is off and nothing is forwarded until the next 0x06, 0x64 or 0x08 |

Messages with other labels are ignored, as the Enttec API says for unsupported messages.

The read-only requests (0x03, 0x0A, 0x4D, 0x4E, 0x62, 0x63) can be sent at any time. They don't change what a port is doing.

Labels 0x9D and 0xB6 for RDM on port B are the ones QLC+ uses for the second port of an Enttec DMX USB Pro Mk2. The interface does not need Enttec's API key message first.

### The version in message 3

Message 3 reports firmware version `0x0410` (4.16), and `0x012C` (300) when the RDM setting is off. This number is chosen for what existing software does with it, such as deciding whether to use RDM. It is not the firmware's release version, which the [DMX Core USB Interface Utility](/usb-interface/config-utility/) shows.

### Port direction

With the direction setting on **Auto**, port A follows the Enttec rules for one half-duplex port:

* It starts as an input and forwards what it receives as message 5.
* It becomes an output on a Send DMX message (0x06 or 0x64).
* It goes back to input on message 0x04 or 0x08.

Port B on Auto sends once it has received a 0x65 message. A host reads port B's input with message 0x80, or from port B's own serial port.

The [direction setting](/usb-interface/settings/#port-direction) can fix a port as an input or an output instead.

### Output

A port that is an output sends on its own clock. The interface starts a frame at the output rate (40 per second by default) whatever the host is doing, and a Send DMX message only replaces the frame that is repeated. A frame always goes out whole, as the host last sent it. Without new messages the last frame keeps going out.

So a host can send a frame only when a level changes. To keep to the output rate, send no more than one frame per port per frame period: extra frames replace each other and only the latest goes out.

An output stops, with its driver off, when:

| What | Default |
| --- | --- |
| The host sends 0xFF, or 0xFE for the port | Always |
| The USB host goes away (unplugged, suspended, reset) | Always |
| The program closes the serial port | On. The interface sees this as DTR going from on to off, so it only works for programs that turn DTR on when they open the port |
| No message has come from the host for a set time | Off |

The last two are [settings](/usb-interface/settings/#when-the-program-stops), and so is what stopping means: stop sending (the default), or keep sending with every channel at 0 or at 255. Any complete message counts for the timeout, not only frames.

Received DMX is sent to the host at no more than the [input rate](/usb-interface/settings/#input-rate) setting (40 frames per second by default). A frame that arrives sooner is replaced by any newer one and sent in the next slot. Message 0x7E from an armed port is not limited.

An interface that is not [activated](/usb-interface/installing-firmware/#activating) sends no DMX and no RDM. Input, the read-only requests and settings work. The [DMX Core USB Interface Utility](/usb-interface/config-utility/#activation) says when this is the case.

### RDM

Each port with RDM is an RDM controller for the host (ANSI E1.20), the way an Enttec DMX USB Pro with RDM firmware is: the host builds every packet and checks every reply; the interface sends, listens and hands back what it heard.

| Request | The interface | Reply to the host |
| --- | --- | --- |
| 0x07 with a packet for one device | Sends it and listens for the reply | Message 5: status 0, then the reply packet from its start code. Nothing valid (no reply, bad checksum, framing error): message 0x0C |
| 0x07 with a broadcast | Sends it | Message 0x0C |
| 0x0B | Sends it and listens for the discovery reply, which has no break | Message 5: status 0, then every byte heard, collisions included. Nothing heard: message 0x0C |
| Anything that is not a valid RDM packet, or a port set to Input, or RDM turned off | Nothing | Message 0x0C at once |

* The data of 0x07 and 0x0B is the RDM packet from its start code through its checksum.
* Port B uses 0x9D and 0xB6 the same way, with 0x8E in place of 0x0C.
* One request at a time, over both ports. A request sent while another is under way is dropped, so wait for the reply or the timeout message.
* The request goes out in place of the next DMX frame, and DMX output carries on afterwards. A DMX frame goes out between two RDM exchanges, so DMX keeps its rate however busy RDM is.
* While a request is under way, nothing received on the port is forwarded as DMX.
* The interface's own RDM UID, where software builds one, is the ESTA ID from message 0x4D followed by the serial number from message 0x0A.

### A serial port per DMX port

With the [USB serial ports](/usb-interface/settings/#usb-serial-ports) setting on **One per DMX port**, two-port hardware has two serial ports, and each is a complete one-port interface:

| | First serial port | Second serial port |
| --- | --- | --- |
| DMX port | A | B |
| Port count (0x62, 0x63) | 1 | 1 |
| Device (0x4E) on the DMX Core Pico 2 | `0x0003`, `DMX Core Pico 2 A` | `0x0003`, `DMX Core Pico 2 B` |
| Serial number (0x0A) | The interface's | The interface's with its first digit moved on by 5 |

* Messages 0x06, 0x04, 0x07, 0x08, 0x0B, 0xFF and the rest act on that serial port's own DMX port, with its own session timing and timeout.
* The port B labels (0x65, 0x9D, 0xB6) are accepted on neither.
* Settings belong to the interface, not to a serial port. Message 0xB0 on either serial port reads and changes the same settings, with port index 0 for A and 1 for B on both.

## Settings

A setting is a key, an index and a value of a fixed length. A key's value format never changes: a setting that needs another format gets a new key. The [Settings](/usb-interface/settings/) page describes what each setting does.

| Key | Index | Value | Setting |
| --- | --- | --- | --- |
| 0x01 | Port | 1 byte | Port direction: 0 auto (default), 1 input, 2 output |
| 0x02 | 0 | 2 bytes | Output timeout in 0.1 s units; 0 = off (default) |
| 0x03 | 0 | 1 byte | Stop when the program closes the serial port: 1 on (default), 0 off |
| 0x04 | 0 | 1 byte | Output rate in frames per second, 0-40, 0 = as fast as the frame allows; default 40 |
| 0x05 | 0 | 1 byte | Always send all 512 channels: 1 on, 0 off (default) |
| 0x06 | 0 | 1 byte | RDM: 1 on (default), 0 off |
| 0x07 | 0 | 2 bytes | RDM pause in ms, 0-1000; default 0 |
| 0x08 | 0 | 1 byte | What the outputs do when the program stops: 0 stop sending (default), 1 keep sending all 0, 2 keep sending all 255 |
| 0x09 | 0 | 2 bytes | Break in µs, 92-1355; default 177 |
| 0x0A | 0 | 2 bytes | Mark after break in µs, 12-1355; default 16 |
| 0x0B | 0 | 1 byte | USB serial ports: 0 one for both DMX ports (default), 1 one per DMX port. The interface restarts when it changes. Hardware with one port refuses 1 |
| 0x0C | 0 | 1 byte | Input rate: the most received frames per second sent to the host, 0-100, 0 = every frame; default 40 |
| 0x0D | 0 | 1 byte | USB network: 1 on, 0 off (default). The interface restarts when it changes |
| 0x0E | Port | 2 bytes | The sACN universe the port takes from the USB network, 1-63999; default 1 for port A, 2 for port B |
| 0x0F | Port | 2 bytes | The Art-Net Port-Address the port takes, 0-32767; default 0 for port A, 1 for port B |
| 0x10 | 0 | 1 byte | USB MIDI port: 1 on (default), 0 off. The interface restarts when it changes |

Later firmware may add keys. Skip keys you don't know.

The output rate, break and mark after break settings are where each host session starts. Once a host has sent message 0x04, its timing stays as it set it for the rest of its session.

### Reading and changing settings: message 0xB0

The data of a request is a list of entries:

| Bytes | |
| --- | --- |
| 1 | Key |
| 1 | Index |
| 1 | Length of the value |
| n | Value |

* An entry with length 0 reads that setting. An entry with a value sets it. An empty request reads every setting.
* Sets are all or nothing. If any entry is not allowed (a key the interface doesn't know, a port it doesn't have, the wrong length, a value out of range), nothing changes.
* The reply is message 0xB0 with the addressed settings as they now are, or all of them for an empty request. A setting the interface doesn't have comes back with length 0. After a set, compare the reply with what you sent.
* A request that doesn't parse into whole entries changes nothing and gets an empty reply.
* A change is stored before the reply is sent. Storing can delay one DMX frame by up to 0.4 s, so don't write settings while a show runs.

## The USB MIDI port

The interface also shows up as a USB MIDI port, named after the product. The DMX Core USB Interface Utility for iPad talks to the interface through it, in System Exclusive messages with DMX Core's manufacturer ID, `00 03 12`. The interface is not a MIDI instrument: it sends nothing else on the port and ignores everything else sent to it.

An app that listens to every MIDI port receives those messages while the utility is open. If your app takes MIDI input, ignore System Exclusive messages whose manufacturer ID is `00 03 12`. The [USB MIDI setting](#settings) (key 0x10) takes the port away where it is in the way.
