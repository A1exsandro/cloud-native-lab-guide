# Cloud Native Lab Guide

A step-by-step tutorial of the [Cloud Native Lab](https://github.com/A1exsandro/cloud-native-lab) platform, with an interactive 3D view of its architecture. Every chapter explains **what** to do and **why**.

**Status:** in development (milestone [v0.1 - MVP](https://github.com/A1exsandro/cloud-native-lab-guide/milestone/1)). The site will be published at https://lab.nst.art.br.

## What You Will Build

A single-node Kubernetes platform on AWS (K3s, Terraform, Traefik, cert-manager), with PostgreSQL, Keycloak, MinIO and a private image registry, a signed image supply chain and real applications, at the lowest possible cost.

## Stack

- [Astro](https://astro.build) with [Starlight](https://starlight.astro.build): static pages written in Markdown and MDX, with navigation and search.
- React and React Three Fiber for the 3D scenes, loaded only on the pages that use them, with a 2D fallback.
- No backend. A non-root nginx container serves the static files, in the cluster the guide documents.

The decision is recorded in [cloud-native-lab ADR-0015](https://github.com/A1exsandro/cloud-native-lab/blob/main/docs/adr/0015-tutorial-site.md). Decisions about the site itself are in [docs/adr](docs/adr/).

## Run Locally

Requires Node.js 22.23.4 or newer (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321
```

Without a matching local Node.js, use the same image as the build:

```bash
docker run --rm -it --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD:/w" -w /w -p 4321:4321 \
  node:22-alpine sh -c "npm ci && npm run dev -- --host"
```

Checks (all must pass before a pull request):

```bash
npm run format:check
npm run lint
npm run check      # TypeScript and Astro diagnostics
npm run build      # static site in dist/
```

## Container Image

```bash
docker build -t lab-guide:local .
docker run --rm -p 8080:80 --user 101 --cap-drop ALL --read-only --tmpfs /tmp lab-guide:local
# http://localhost:8080
```

The image runs as the non-root nginx user (UID 101) with all capabilities dropped and a read-only root filesystem, the same as in the cluster.

## Project Layout

```text
src/content/docs/   # pages, in Markdown and MDX
src/content.config.ts
astro.config.mjs    # site, sidebar and integrations
docs/adr/           # decisions about this site
nginx.conf          # static file server, security headers, caching
Dockerfile
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md): issue first, small pull requests, and a Definition of Done.

## License

- Code: [MIT](LICENSE).
- Tutorial text and images: [CC BY 4.0](LICENSE-CONTENT). You may copy and adapt them, including commercially, if you give credit and link to the source.
