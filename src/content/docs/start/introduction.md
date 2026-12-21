---
title: Introduction
description: What the Cloud Native Lab is, who this guide is for, what you need, and how the guide is organized.
lab: v0.1.0
sidebar:
  order: 1
---

This guide teaches you how to build the [Cloud Native Lab](https://github.com/A1exsandro/cloud-native-lab): a small Kubernetes platform on AWS that runs real applications. It shows the commands, and it also explains **why** each part exists.

## Goal

After this page, you know what you are going to build, what you need before you start, and how to read the rest of the guide.

## What you will build

One server on AWS runs a single-node Kubernetes cluster with:

- **Traefik**, which receives all web traffic, and **cert-manager**, which gets free TLS certificates from Let's Encrypt.
- **Platform services** that applications need: PostgreSQL (database), Keycloak (login), MinIO (object storage) and a private image registry.
- **Real applications**: a language learning app with a React frontend and a Python API, and a static website.
- **Backups** of the database and the object storage, copied off the server and tested by restoring them.

Everything is created from code: Terraform for AWS, Ansible for the server, and Kubernetes manifests for the workloads. The [architecture overview](/start/architecture/) shows how the parts connect.

## Why this guide exists

Most tutorials show one tool at a time, with a perfect setup. A real platform is different: every choice has a cost, and the choices depend on each other. This guide follows a platform that runs every day, so it also covers what goes wrong and how it was fixed.

Every important decision is an **Architecture Decision Record (ADR)**: a short document with the problem, the options, the choice and its consequences. Chapters summarize the decision in a **Why** section and link the full ADR.

## Who this guide is for

You are comfortable with a Linux terminal, Git and basic Docker, and you want to understand how a complete platform fits together. You do not need Kubernetes experience in production.

## What you need

| Need                     | Why                                                                     |
| ------------------------ | ----------------------------------------------------------------------- |
| An AWS account           | The server runs on Amazon EC2. See [what it costs](/start/cost/) first. |
| A domain name            | Public HTTPS certificates need a name, not an IP address.               |
| A Linux or macOS shell   | All commands are for Bash or Zsh.                                       |
| Git and a GitHub account | The lab is a Git repository; the guide links its files.                 |
| Terraform 1.5 or newer   | Creates the AWS resources.                                              |
| Ansible                  | Configures the server and installs K3s.                                 |
| `kubectl`                | Talks to the Kubernetes cluster.                                        |

Each chapter lists the exact tools and placeholders it needs in its **Prerequisites** section.

## How the guide is organized

The chapters follow the order in which the lab was built:

1. **Start here:** this introduction, the [architecture](/start/architecture/) and the [cost](/start/cost/).
2. **AWS and Terraform:** the network, the firewall and the server.
3. **The server and K3s:** the operating system and the Kubernetes cluster.
4. **Traffic and TLS:** Traefik, HTTPS redirects and certificates.
5. **Platform services:** PostgreSQL, Keycloak, MinIO and the registry.
6. **Applications:** deploying the apps.
7. **Backups:** off-site copies and restore tests.

Later parts follow the lab's roadmap: a signed CI pipeline, GitOps, security and observability.

## Versions

Every chapter shows the lab release it was tested with under its title, for example **cloud-native-lab v0.1.0**. Links to lab files point to that release, so you always see the file the text describes, even after the lab changes.

## License

The text and images are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): you can copy and adapt them if you give credit. The code is under the [MIT license](https://github.com/A1exsandro/cloud-native-lab/blob/v0.1.0/LICENSE).

## Next

See the whole platform in the [architecture overview](/start/architecture/).
