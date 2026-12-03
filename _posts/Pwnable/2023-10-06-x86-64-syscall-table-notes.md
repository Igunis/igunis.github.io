---
layout: post
title: "[Pwnable] x86-64 Syscall Table Notes"
description: "A quick reference for the x86-64 Linux syscall registers and common calls used in pwnable exercises."
date: 2023-10-06T14:51:06+09:00
category: "Pwnable"
source_url: "https://igunix-s.tistory.com/entry/Pwnable-Syscalltable-%EC%A0%95%EB%A6%AC"
---

The x86-64 `syscall` instruction enters the Linux kernel to request a system call. Put the syscall number in `rax`; the first three arguments go in `rdi`, `rsi`, and `rdx`. Calls with more arguments use additional registers. The [Chromium OS Linux syscall table](https://chromium.googlesource.com/chromiumos/docs/+/master/constants/syscalls.md) lists the numbers and argument registers for each architecture.

Here are the calls I use most often when studying pwnable challenges:

| Number | Syscall | `rax` | `rdi` | `rsi` | `rdx` |
| --- | --- | --- | --- | --- | --- |
| 0 | `read` | `0x00` | `unsigned int fd` | `char *buf` | `size_t count` |
| 1 | `write` | `0x01` | `unsigned int fd` | `const char *buf` | `size_t count` |
| 2 | `open` | `0x02` | `const char *filename` | `int flags` | `umode_t mode` |
| 15 | `rt_sigreturn` | `0x0f` | — | — | — |
| 59 | `execve` | `0x3b` | `const char *filename` | `const char *const *argv` | `const char *const *envp` |

### `read` — input

- `rax = 0x0`
- `rdi`: file descriptor, usually `0` for standard input.
- `rsi`: address of the destination buffer.
- `rdx`: maximum number of bytes to read.

### `write` — output

- `rax = 0x1`
- `rdi`: file descriptor, usually `1` for standard output.
- `rsi`: address of the data to write.
- `rdx`: number of bytes to write.

### `open` — open a file

- `rax = 0x2`
- `rdi`: address of the file path.
- `rsi`: flags, such as read-only or read-write access.
- `rdx`: mode used when creating a file.

### `rt_sigreturn` — return from a signal handler

- `rax = 0x0f`
- This call restores the saved register state from a signal frame. It also appears in signal-return-oriented programming (SROP).

### `execve` — execute a program

- `rax = 0x3b`
- `rdi`: address of the program path.
- `rsi`: address of the argument vector.
- `rdx`: address of the environment vector.

Knowing `read`, `write`, and `execve` is a useful starting point for binary exploitation. I will use these calls again when working with return-oriented programming (ROP).

---

Translated from the original Korean article on [Tistory](https://igunix-s.tistory.com/entry/Pwnable-Syscalltable-%EC%A0%95%EB%A6%AC).
