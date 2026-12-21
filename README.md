# Cloud Native Lab Guide

A step-by-step tutorial of the [Cloud Native Lab](https://github.com/A1exsandro/cloud-native-lab) platform, with an interactive 3D view of its architecture. Every chapter explains **what** to do and **why**.

**Status:** v0.1.0, live at https://lab.nst.art.br. Next: the first hands-on chapters and the 3D view ([milestone v0.2](https://github.com/A1exsandro/cloud-native-lab-guide/milestone/2)).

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

## CI and Releases

| Workflow                                       | When                                             | What it does                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`ci.yml`](.github/workflows/ci.yml)           | Pull requests and pushes to `develop` and `main` | Format, lint, `astro check` and build (the build fails on a broken internal link), then the image build, [`scripts/smoke-test.sh`](scripts/smoke-test.sh) and a Trivy scan. Nothing is pushed.                                                                                                                     |
| [`release.yml`](.github/workflows/release.yml) | `vX.Y.Z` tags                                    | After approval in the `release` environment: build, smoke test, Trivy, SPDX SBOM, push to `registry.nst.art.br/lab-guide` as `ci-push`, cosign keyless signature and SBOM attestation ([cloud-native-lab ADR-0014](https://github.com/A1exsandro/cloud-native-lab/blob/main/docs/adr/0014-image-supply-chain.md)). |

To release, set the version in `package.json` and `package-lock.json` through a pull request, merge `develop` into `main`, then tag `main`:

```bash
git switch main && git pull --ff-only
git tag -a vX.Y.Z -m "lab-guide X.Y.Z"
git push origin vX.Y.Z
```

The pipeline refuses a tag that does not match `package.json` or a version that already exists in the registry. Verify the signature with the digest from the job summary:

```bash
cosign verify registry.nst.art.br/lab-guide@sha256:<digest> \
  --certificate-identity https://github.com/A1exsandro/cloud-native-lab-guide/.github/workflows/release.yml@refs/tags/vX.Y.Z \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Deployment is manual, through [cloud-native-lab](https://github.com/A1exsandro/cloud-native-lab).

## Project Layout

```text
src/content/docs/   # pages, in Markdown and MDX
src/content.config.ts
astro.config.mjs    # site, sidebar and integrations
docs/adr/           # decisions about this site
docs/writing/       # chapter template and style guide
nginx.conf          # static file server, security headers, caching
scripts/            # smoke test for the container image
.github/            # workflows, issue forms, pull request template
Dockerfile
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md): issue first, small pull requests, and a Definition of Done.

## License

- Code: [MIT](LICENSE).
- Tutorial text and images: [CC BY 4.0](LICENSE-CONTENT). You may copy and adapt them, including commercially, if you give credit and link to the source.
