# ADR-0003 — Content Accuracy: Pinned Sources and One Architecture File

**Status:** Accepted

**Date:** 2026-12-21

---

## 1. Context

A tutorial is only useful if its commands work. The guide describes [cloud-native-lab](https://github.com/A1exsandro/cloud-native-lab), which keeps changing: files move, versions are bumped, and new phases change existing components. Each change can make a chapter wrong without anyone noticing.

Two kinds of content can drift:

- **Commands and file references** in chapters.
- **The architecture** shown in the 3D scene and the 2D diagram (components, namespaces, traffic path).

The guide also shows real infrastructure, so it must not reveal private details (IP addresses, account IDs, credentials).

---

## 2. Decision

### 2.1 Chapters are pinned to a lab release

- Every chapter declares the cloud-native-lab **release it was tested with**, in its front matter: `lab: v0.1.0`. The site shows it at the top of the page.
- Links to lab files use that **tag**, never `main`: `https://github.com/A1exsandro/cloud-native-lab/blob/v0.1.0/...`. A tag never changes, so the link always shows the file the chapter describes.
- A chapter can only describe what is in a **published lab release**. If the content is only on `main`, the lab is released first.
- Commands are **run against the real platform** before a chapter is merged (Definition of Done), and their expected output is shown.

### 2.2 One architecture file

- `src/data/architecture.json` is the **only description of the architecture** on the site. The 2D diagram, the 3D scene and any component table read it.
- It contains names, kinds, namespaces, connections and the chapter that builds each part. **No IP addresses, account IDs, hostnames of private services or credentials.**
- It is validated against a schema during the build, so a typo fails CI instead of breaking a page.
- It is written by hand from the lab's manifests and records the lab release it matches.

### 2.3 Updates follow lab releases

- When cloud-native-lab publishes a release, an issue in this repository lists the chapters and architecture entries it affects. Each affected chapter is checked and moved to the new `lab:` version, or keeps the old one on purpose.
- Internal links are checked on every build (already enforced by `starlight-links-validator`). External links are checked by a scheduled weekly job, because external sites can be slow or down, which would make pull request checks fail for reasons outside the change.

---

## 3. Alternatives Considered

### 3.1 Link to `main` in the lab

Links always show the newest file, which sounds good, but the text was written for an older version: the reader sees a file that no longer matches the explanation. Rejected.

### 3.2 Copy the lab files into this repository at build time (Git submodule or script)

Code blocks would always match a real file. But the guide would need to fetch another repository during the build, and the explanation around each block would still need a human review after every change. Kept as a possible improvement for long files, not as the rule.

### 3.3 Generate the architecture data from the cluster or the manifests

Always correct in theory. In practice it needs cluster access or a manifest parser, and the output would include details the guide must not publish. A hand-written file with a schema is simpler and safer for one maintainer. Rejected for now.

### 3.4 No version information

Least work, and readers cannot tell whether a chapter is current. Rejected.

---

## 4. Consequences

### Positive

- Readers know exactly which lab version a chapter matches, and every link shows that version.
- One data file means the 2D and 3D views can never disagree.
- The rule "no private details" is checked in one place.

### Negative

- Writing a chapter can require a lab release first, so lab releases become more frequent. Today the latest lab release is v0.1.0; chapters about CI need v0.2.0.
- The architecture file is updated by hand, and a reviewer must compare it with the lab when it changes.
- A weekly external link job can open noise when a site is down for a day.

---

## 5. References

- cloud-native-lab-guide#4 (this decision), #3 (chapter template), #5 (3D home page).
- cloud-native-lab releases: <https://github.com/A1exsandro/cloud-native-lab/releases>
