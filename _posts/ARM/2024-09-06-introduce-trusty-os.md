---
layout: post
title: "[ARM] Introducing Trusty OS"
description: "How Trusty organizes trusted applications, memory, and Secure World services."
date: 2024-09-06T19:20:12+09:00
category: "ARM"
source_url: "https://igunix-s.tistory.com/entry/ARM-Introduce-Trusty-OS"
---

### **1. Introduction**

---

In the previous [TrustZone article](/writing/arm-trust-zone/), I briefly introduced Trusty and the roles of trusted applications (TAs) and the Secure OS.

Here I take a closer look at Trusty. Later, I plan to study its source code to understand how a Secure OS is structured and operates.

#### Main Topic

- TEE
- Install Trusty

### **2. Trusty? TEE?**

---

As discussed previously, a TEE is a trusted execution environment. Arm's TrustZone is one architecture for implementing that separation.

Vendors developed Secure World operating systems such as Qualcomm's QSEE, Samsung's Teegris, and Trustonic's Kinibi. These were proprietary systems or limited to particular devices.

These systems serve similar purposes: managing TAs at Secure EL0, running a TEE kernel at Secure EL1, and keeping Secure World memory and resources isolated from the Normal World.

Trusty provides those core TEE functions as an open-source project.

### **3. Trusty Application**

---

#### TrustZone Architecture

![](/assets/posts/introduce-trusty-os/01.png)

ARM v8-A TZ

In the Armv8-A model shown above, applications run at EL0, an OS kernel at EL1, a hypervisor at EL2, and the Secure Monitor at EL3.

The Secure Monitor is commonly built on open-source firmware such as Arm Trusted Firmware. Vendors can add SMC handlers for their own services. An SMC handler processes requests across the boundary between the Normal and Secure Worlds, much as a system-call handler processes requests across a privilege boundary.

The diagram labels the Secure World component *Secure Firmware*. Trusty applications are built and packaged with the platform image, rather than installed by arbitrary users like ordinary mobile apps.

---

#### Trusty Application

A Trusty application (TA) is distributed with binaries, a manifest containing app metadata, and cryptographic signatures. It also interacts with the hardware abstraction layer (HAL) where needed.

A running TA is an isolated, unprivileged process. The TEE manages its memory within a virtual-memory sandbox. The original notes describe these processes as sharing a priority and being scheduled in round-robin order.

![](/assets/posts/introduce-trusty-os/02.png)

Image source: Netking J Blog

Most TAs and drivers are signed binaries. If they are not encrypted, their code can still be analyzed. The original article discusses the MCLF format; the [mclf-ida-loader](https://github.com/ghassani/mclf-ida-loader/tree/master) plugin can help inspect such binaries in IDA.

When loading a TA, the Secure OS uses its header to map code, data, BSS, and stack memory. In older versions, shared libraries were mapped at fixed addresses.

Shared memory is mapped from non-secure memory into a designated address range. The TA can write a response there for a Normal World request, then wait for the next message.

One question I had while writing this was why TA mappings did not appear to use ASLR in the implementation I examined. The explanation I found was that randomizing libraries and other mappings would add memory overhead, while the design assumed TAs would be trusted and free of vulnerabilities. This is an assumption worth examining in vulnerability research.

### **4. Install Trusty**

---

The official [Trusty download and build guide](https://source.android.com/docs/security/features/trusty/download-and-build) covers the setup in detail.

The build uses Google's `repo` tool. The original setup downloads its launcher script with `curl`:


```bash
$ curl http://commondatastorage.googleapis.com/git-repo-downloads/repo > repo
$ chmod a+x repo
$ sudo mv repo /usr/bin
```


You can also run Trusty in QEMU without a physical device. Allow for substantial disk space, compute resources, and build time.

### **5. Reference**

---

> <https://blog.netking.xyz/145>

> <https://source.android.com/docs/security/features/trusty>

> <https://blog.netking.xyz/280>


---

Translated from the original Korean article on [Tistory](https://igunix-s.tistory.com/entry/ARM-Introduce-Trusty-OS).
