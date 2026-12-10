---
title: Queued
platform: HackSmarter
level: Medium
env: Cloud
date: 2024-10-29
tags: [nmap, lfi, proc-self-environ, enumerate-iam, aws, awscli, sqs, cron, path-traversal, arbitrary-file-write, authorized_keys, ssh, linpeas]
---

Queued is a Medium rated machine from HackSmarter that mixes web and cloud. The website has a local file inclusion bug, and reading `/proc/self/environ` through it leaks an AWS access key and secret key. I use `enumerate-iam` to see what the keys can do, and find I can use aws sqs to send messages to a queue. The LFI also lets me read content of `/etc/crontab`, which shows a running job called `report.sh` that processes messages from that queue. The job builds a file from a filename and contents in each message and doesn't sanitize the filename, so I use aws sqs send-message with `../.ssh/authorized_keys` as the filename and my public key as the contents. That writes my key into gregor's home directory and lets me SSH in as gregor. For root, I ran `Linpeas` which expose the root password, which I use to switch to root.

## Recon

<img width="1222" height="537" alt="image" src="https://github.com/user-attachments/assets/9daa2f05-231f-45fc-a5d8-9af8d9810072" />


## Foothold

## Privilege Escalation
