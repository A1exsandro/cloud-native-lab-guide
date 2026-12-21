# Contributing

Suggestions, corrections and questions are welcome as issues. For a pull request, open an issue first so the change can be discussed.

## Workflow

1. **Issue first.** Every change starts as an issue on the [project board](https://github.com/users/A1exsandro/projects/6), with a goal, a task list and acceptance criteria.
2. **Branch from `develop`** as `feature/<issue>-<short-description>`, for example `feature/12-k3s-chapter`.
3. **Commit** with [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `ci:`, `chore:`. A new or changed chapter is `docs:`.
4. **Pull request to `develop`**, filled in from the template. Keep it small: one issue, one topic.
5. **Release:** `develop` is merged to `main` through a pull request, then `main` is tagged `vX.Y.Z` ([Semantic Versioning](https://semver.org/)).

`main` accepts changes only through pull requests, with merge commits. Force-push and branch deletion are blocked, and release tags cannot be moved or deleted.

## Definition of Done

A change is done when:

- [ ] It solves the linked issue and meets its acceptance criteria.
- [ ] A page follows its page type (concept or hands-on) and the style guide, and sets `lab:`.
- [ ] `npm run format:check`, `npm run lint`, `npm run check` and `npm run build` pass.
- [ ] Commands in the text were run against the real platform, and their file links point to a release tag of [cloud-native-lab](https://github.com/A1exsandro/cloud-native-lab).
- [ ] No real IP addresses, account IDs, credentials or other private infrastructure details.
- [ ] The page works without WebGL and with JavaScript disabled, except for the 3D scene itself.
- [ ] A decision with lasting impact has an ADR.

## Writing a Chapter

1. Copy the [chapter template](docs/writing/chapter-template.md) into `src/content/docs/<group>/<slug>.md`.
2. Follow the [style guide](docs/writing/style-guide.md): plain English, the reason before the steps, one command per block, placeholders, no private details.
3. Set `lab:` to the cloud-native-lab release you tested with. The build rejects any other format.

## Decisions

Decisions about this site are recorded as ADRs in [docs/adr/](docs/adr/). Decisions about the platform belong in the [cloud-native-lab ADRs](https://github.com/A1exsandro/cloud-native-lab/tree/main/docs/adr); this site was decided in its ADR-0015.

Rules that every change must follow:

- [ADR-0002](docs/adr/0002-3d-islands-with-2d-fallback.md): 3D is an enhancement on top of a 2D diagram that works without JavaScript and WebGL.
- [ADR-0003](docs/adr/0003-content-accuracy.md): chapters are pinned to a cloud-native-lab release, and the architecture lives in one data file.

## Security

- Never commit secrets or `.env` files. The site has no backend and needs no secrets.
- To report a security issue, do not describe it in a public issue: open an issue asking for a private contact, without details.

## License

By contributing, you agree that code is licensed under [MIT](LICENSE) and text and images under [CC BY 4.0](LICENSE-CONTENT).
