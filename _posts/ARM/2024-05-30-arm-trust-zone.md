---
layout: post
title: "[ARM] ARM TrustZone"
description: "An introduction to TrustZone, its security worlds, and Trusty."
date: 2024-05-30T17:41:06+09:00
category: "ARM"
source_url: "https://igunix-s.tistory.com/entry/ARM-ARM-Trust-Zone"
---

### **1. Introduction**

---

#### TEE (Trusted Execution Environment)

Before looking at TrustZone, it helps to understand the idea of a trusted execution environment (TEE).

A TEE isolates sensitive code and data from the normal operating environment. It controls communication across that boundary so that untrusted applications cannot directly access protected information.

---

#### TrustZone

TrustZone is Arm's architecture for implementing this separation.

It divides execution into the Normal World and Secure World. Software in the Normal World cannot directly inspect the Secure World's protected state.

### **2. TrustZone**

---

#### Normal World vs Secure World

The diagram shows how the two worlds are organized.

![](/assets/posts/arm-trust-zone/01.png)

TrustZone

In the Normal World, an *Open Application* is an ordinary app, and the *Embedded OS* is an operating system such as Android.

Even the normal operating system is outside the Secure World's trust boundary.

The Secure World runs trusted applications (TAs) for sensitive tasks, such as payment or digital-signature operations. A Secure OS manages those applications and protects the Secure World's memory and resources, including during boot.

---

#### Secure Monitor

The Normal World cannot access the Secure World directly. Instead, software can issue an SMC (Secure Monitor Call), somewhat like a system call crossing from user space into the Linux kernel.

An SMC causes an exception that transfers control to the Secure Monitor. The monitor handles the request and can switch execution between worlds.

Ordinary user code (PL0 in older Arm terminology) cannot issue an SMC directly; privileged software, such as the kernel, makes the call.

The Secure Monitor operates at the highest privilege level: Monitor mode in older Arm terminology, or EL3 in AArch64. It dispatches the requested operation and returns the result.

### **3. Trusty**

---

#### Android & Trusty

Google's Trusty is an example of a Secure World OS built for TrustZone.

Historically, vendors built their own Secure World OS or licensed one from another company. Google released Trusty as an open-source TEE OS for the Android ecosystem.

Trusty runs alongside the normal OS while remaining isolated from it. On Arm systems, TrustZone provides this separation; the original article also notes an Intel implementation based on hypervisor technology.

---

#### Communication between worlds

The next diagram outlines Trusty's interaction with the Normal World.

![](/assets/posts/arm-trust-zone/02.png)

Google Trusty

The Normal World communicates with Trusty through the Secure Monitor rather than controlling the Secure World directly. The Linux kernel uses a Trusty driver to send requests supported by the TEE.

---

#### TA (Trusted Application)

A TA package consists of binaries (executables and resources), a manifest containing metadata, and cryptographic signatures. Each TA runs as an isolated process in a virtual-memory sandbox.

![](/assets/posts/arm-trust-zone/03.png)

Trusted Application

### **4. Conclusion**

---

#### Further questions

TrustZone's isolation also makes it harder to observe or debug how TAs and the Secure OS kernel run. This limited visibility raises questions about the mitigations available to each process.

I plan to study these areas through vulnerability research, with the goal of making the TrustZone ecosystem safer and easier to maintain.


---

Translated from the original Korean article on [Tistory](https://igunix-s.tistory.com/entry/ARM-ARM-Trust-Zone).
