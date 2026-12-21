# Cloud Native Lab Guide

A step-by-step tutorial of the [Cloud Native Lab](https://github.com/A1exsandro/cloud-native-lab) platform, with an interactive 3D view of its architecture. Every chapter explains **what** to do and **why**.

**Status:** planning. The site will be published at https://lab.nst.art.br.

## What You Will Build

A single-node Kubernetes platform on AWS (K3s, Terraform, Traefik, cert-manager), with PostgreSQL, Keycloak, MinIO and a private image registry, a signed image supply chain and real applications, at the lowest possible cost.

## Planned Stack

- [Astro](https://astro.build) with [Starlight](https://starlight.astro.build): static pages written in Markdown and MDX.
- React and React Three Fiber for the 3D scenes, loaded only on the pages that use them, with a 2D fallback.
- No backend. The site is served by a non-root nginx container in the cluster it documents.

The decision is recorded in [cloud-native-lab ADR-0015](https://github.com/A1exsandro/cloud-native-lab/blob/main/docs/adr/0015-tutorial-site.md).

## License

- Code: [MIT](LICENSE).
- Tutorial text and images: [CC BY 4.0](LICENSE-CONTENT). You may copy and adapt them, including commercially, if you give credit and link to the source.
