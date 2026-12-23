+++
title = 'VLAN 트렁크로 스위치 두 대 연결하기'
date = '2026-12-23T15:00:00+09:00'
draft = true
description = '스위치 사이 링크 하나로 VLAN 10과 20을 함께 넘기고, 802.1Q 태그가 실제로 붙는지 패킷으로 확인합니다.'
categories = ['Switching']
tags = ['VLAN', 'GNS3']

[params]
goal = '같은 VLAN의 PC끼리 다른 스위치를 거쳐 통신하게 만들기'
tools = ['GNS3', 'Cisco IOSvL2 스위치 2대', 'VPCS 4대', 'Wireshark']
duration = '약 30분'
cover = 'topology.png'
+++

> [!NOTE]
> 테마 기능을 보여 주는 예시 글입니다. 화면은 실제 캡처가 아니라 예시로 그린 것입니다.

## 토폴로지

SW1과 SW2를 `Gi0/0`으로 연결하고, 스위치마다 VLAN 10과 VLAN 20에 PC를 한 대씩 둡니다.

![스위치 두 대와 PC 네 대로 만든 토폴로지](topology.png)

| 장비 | 포트 | VLAN | IP 주소 |
|---|---|---|---|
| PC1 | SW1 Gi0/1 | 10 | 192.168.10.11/24 |
| PC2 | SW1 Gi0/2 | 20 | 192.168.20.11/24 |
| PC3 | SW2 Gi0/1 | 10 | 192.168.10.12/24 |
| PC4 | SW2 Gi0/2 | 20 | 192.168.20.12/24 |

## 설정

두 스위치에 같은 설정을 넣습니다.

### VLAN과 액세스 포트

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
```

### 트렁크 포트

```cisco {title="SW1, SW2"}
interface GigabitEthernet0/0
 switchport trunk encapsulation dot1q
 switchport trunk allowed vlan 10,20
 switchport mode trunk
```

> [!WARNING]
> `encapsulation dot1q`를 먼저 넣지 않으면 `switchport mode trunk`가 거부될 수 있습니다.

## 확인

### 트렁크 상태

{{< shot src="show-trunk.png" caption="SW1의 `show interfaces trunk` 결과" >}}
59.5,30 | **Status**가 `trunking`이면 트렁크가 올라온 상태입니다.
22,46.5 | 허용한 VLAN이 10과 20뿐인지 봅니다.
22,79 | 여기에 빠진 VLAN이 있으면 스패닝 트리 상태를 확인합니다.
{{< /shot >}}

### 통신과 태그

PC1에서 같은 VLAN에 있는 PC3으로 ping을 보냅니다.

![PC1에서 PC3으로 보낸 ping이 모두 성공](ping.png)

동시에 스위치 사이 링크를 캡처하면 태그가 보입니다.

![트렁크 링크에서 캡처한 ICMP 패킷. 802.1Q 헤더의 VLAN ID가 10입니다](dot1q.png)

## 정리

액세스 포트로 들어온 프레임은 트렁크를 지날 때만 VLAN 태그가 붙습니다. VLAN 10과 20 사이의 통신은 라우팅이 필요하므로 다음 랩에서 다룹니다.
