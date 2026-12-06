---
layout: project
title: GKIris
description: A static analysis framework for Android GKI interfaces and their supporting evidence.
area: Android Kernel · Static Analysis
year: 2026
status: Public project
order: 1
repo_url: https://github.com/Igunis/GKIris
technologies:
  - Python
  - Android GKI
  - Linux Kernel
  - Static Analysis
---

GKIris is a static analyzer for Android ARM64 kernel interfaces. It finds system calls and driver operations exposed to user space, then connects each candidate to the evidence needed to understand how that interface is built and registered.

## What it analyzes

- Native ARM64 and AArch32 compatibility system calls
- File, character device, anonymous FD, and block device operations
- procfs, sysfs, debugfs, configfs, and sysctl entries
- Socket and Netlink families, protocols, and handlers
- Public endpoint names, `ioctl` branches, and UAPI command definitions

## Evidence-first analysis

The framework keeps configuration, registration, endpoint, build, and binary evidence as separate states. This avoids treating a callback found in source code as proof that it was compiled, linked, registered, or reachable from a device.

GKIris can connect source candidates to Kconfig, Kbuild, compilation databases, modules, ELF, BTF, and `System.map` evidence. When the available artifacts are insufficient, it reports the state as unknown instead of assuming that the interface is absent.

## Scope

GKIris inventories interface evidence. It does not claim that an interface contains a vulnerability or that an Android process can reach it at runtime. Those conclusions require additional device and security context.

[View the source and documentation on GitHub](https://github.com/Igunis/GKIris).
