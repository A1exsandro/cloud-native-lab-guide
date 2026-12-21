# Style Guide

How chapters are written. The [chapter template](chapter-template.md) gives the structure; this guide gives the rules. The decisions behind them are [ADR-0002](../adr/0002-3d-islands-with-2d-fallback.md) and [ADR-0003](../adr/0003-content-accuracy.md).

## Reader

The reader knows Linux, Git and a little Docker, and has never run Kubernetes in production. Many readers are not native English speakers.

## Language

- **Plain English, level B1.** Short sentences, one idea each. Common words: "use", not "leverage"; "start", not "instantiate".
- **Talk to the reader:** "you create", not "the user creates" or "one creates". Use "we" only for decisions: "we use K3s because …".
- **Active voice and present tense:** "Traefik routes the request", not "the request is routed".
- **Explain a term the first time** it appears, and link it: "an Ingress (a rule that tells Traefik which Service gets a hostname)".
- **No filler:** avoid "simply", "just", "easy" and "obviously". If it were obvious, the reader would not be here.
- **Names exactly as their projects write them:** Kubernetes, K3s, Traefik, cert-manager, Let's Encrypt, PostgreSQL, Keycloak, MinIO, Terraform, GitHub Actions.

## Structure

There are two page types:

| Type         | Used for                                                         | Sections                                                                                             |
| ------------ | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Concept**  | Explanations without commands (introduction, architecture, cost) | Goal, topic sections with their **why**, Next                                                        |
| **Hands-on** | Building something                                               | Goal, Why, Prerequisites, Steps, Verify, Common errors, Cost, Next ([template](chapter-template.md)) |

Both types set `lab:` and start with a Goal.

- Every hands-on chapter follows the template: **Goal, Why, Prerequisites, Steps, Verify, Common errors, Cost, Next**.
- **Why comes before the steps.** A reader who knows the reason can fix a step that fails; a reader who only copies cannot.
- Headings in **sentence case:** "Create the cluster", not "Create The Cluster".
- Steps are numbered and start with a verb in the imperative: "Install K3s".

## Commands

- **One command per code block**, with a language (`bash`, `yaml`, `text`), so the copy button copies exactly one thing.
- **No prompt characters** (`$`, `#`) in commands. Show output in a separate `text` block after "Expected output:".
- **Every command was run** against the real platform at the chapter's `lab:` release before merging.
- **Long files are linked**, not copied: link the cloud-native-lab file at the tag, for example `https://github.com/A1exsandro/cloud-native-lab/blob/v0.1.0/<path>`. Never link `main`.
- Commands that change or delete something get a `caution` aside that says what they change and how to undo it.

## Placeholders

- Values the reader must replace use angle brackets in lowercase with hyphens: `<your-domain>`, `<aws-region>`, `<admin-ip>`.
- List every placeholder in the chapter's Prerequisites table, with an example.
- Examples use reserved names: `example.com` for domains, `203.0.113.10` (documentation range) for IP addresses.

## Security

- **Never publish** real IP addresses, AWS account IDs, access keys, passwords, tokens, kubeconfigs or Secret values, not even old or revoked ones.
- Secrets in commands come from a file or a prompt, never from the command line:

  ```bash
  read -rs DB_PASSWORD
  ```

- Describe a security gap of the lab only after it is fixed, and say how it was fixed.
- Screenshots: crop or blur anything private before adding them.

## Asides

Use Starlight asides, and not too many: one per section at most.

| Aside     | Use it for                                  |
| --------- | ------------------------------------------- |
| `note`    | Background the reader can skip              |
| `tip`     | A shortcut or a better way                  |
| `caution` | A command that changes or deletes something |
| `danger`  | Data loss or a security risk                |

## Links and images

- Link text says where it goes: "the [K3s install options](…)", never "click [here](…)".
- Internal links are checked on every build; a broken link fails CI.
- Prefer SVG diagrams. Every image has alt text that says what it shows, not "image".

## Cost

- Every hands-on chapter has a Cost section with numbers: what is free, what is not, and how to stay at zero cost.
- The lab runs at zero additional cost; say so when a step is free, and offer a free alternative when one exists.
- Prices come from the provider's official pricing pages, with the region, the date they were checked and a link. Never estimate a price.

## Before the pull request

Run the checks from the [README](../../README.md#run-locally) and fill in the pull request template. A chapter is done when it meets the [Definition of Done](../../CONTRIBUTING.md#definition-of-done).
