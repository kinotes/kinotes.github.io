+++
title = 'Connecting two switches with a VLAN trunk'
date = '2026-12-23T15:00:00+09:00'
draft = true
description = 'Carry VLANs 10 and 20 over one link between switches, then check the 802.1Q tag in a packet capture.'
categories = ['Switching']
tags = ['VLAN', 'GNS3']

[params]
goal = 'Let PCs in the same VLAN reach each other across two switches'
tools = ['GNS3', '2 Cisco IOSvL2 switches', '4 VPCS nodes', 'Wireshark']
duration = 'About 30 minutes'
cover = 'topology.png'
+++

> [!NOTE]
> This is a sample post that shows the theme's features. The screens are drawn examples, not real captures.

## Topology

SW1 and SW2 connect on `Gi0/0`. Each switch has one PC in VLAN 10 and one in VLAN 20.

![Two switches and four PCs](topology.png)

## Configuration

Apply the same configuration to both switches.

```cisco {title="SW1, SW2"}
vlan 10,20
!
interface GigabitEthernet0/1
 switchport mode access
 switchport access vlan 10
!
interface GigabitEthernet0/2
 switchport mode access
 switchport access vlan 20
!
interface GigabitEthernet0/0
 switchport trunk encapsulation dot1q
 switchport trunk allowed vlan 10,20
 switchport mode trunk
```

## Verification

{{< shot src="show-trunk.png" caption="Output of `show interfaces trunk` on SW1" >}}
59.5,30 | **Status** reads `trunking` when the trunk is up.
22,46.5 | Only VLANs 10 and 20 should be allowed.
22,79 | If a VLAN is missing here, check its spanning tree state.
{{< /shot >}}

![PC1 reaches PC3 in the same VLAN](ping.png)

![ICMP captured on the trunk link. The 802.1Q header carries VLAN ID 10](dot1q.png)

## Wrap-up

Frames from an access port carry a VLAN tag only while they cross the trunk. Traffic between VLANs 10 and 20 needs routing, which is the next lab.
