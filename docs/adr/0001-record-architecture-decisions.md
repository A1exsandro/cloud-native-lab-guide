# ADR-0001 — Record Architecture Decisions

**Status:** Accepted

**Date:** 2026-12-21

---

## 1. Context

This site teaches _why_ each part of the Cloud Native Lab exists. Its own design will also need decisions: how 3D is loaded, how content stays correct, how pages are structured. If those decisions live only in pull request comments or in memory, nobody can tell later whether a rule is deliberate or an accident.

---

## 2. Decision

- Decisions with lasting impact on this site are recorded as **Architecture Decision Records** in `docs/adr/`, numbered `NNNN-short-title.md`, from [the template](template.md).
- An ADR is written **before or in the same pull request** as the change it decides.
- Accepted ADRs are not rewritten. A changed decision gets a new ADR that supersedes or amends the old one, and the old one stays for history.
- Statuses: **Proposed**, **Accepted**, **Amended**, **Superseded**, **Deprecated**.
- Platform decisions stay in the cloud-native-lab ADRs. The decision to build this site is [cloud-native-lab ADR-0015](https://github.com/A1exsandro/cloud-native-lab/blob/main/docs/adr/0015-tutorial-site.md).

---

## 3. Alternatives Considered

- **No records:** fastest now, but the reasons are lost, which is the opposite of what this guide teaches.
- **A wiki or the issue tracker:** separated from the code, not versioned with it, and not reviewed in pull requests.

---

## 4. Consequences

### Positive

- Every rule of the site can be traced to a reason, and readers can see the same practice the guide teaches.

### Negative

- A small amount of writing for each important decision. Small choices that are easy to change do not need an ADR.

---

## 5. References

- Michael Nygard, "Documenting Architecture Decisions": <https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions>
- cloud-native-lab ADR index: <https://github.com/A1exsandro/cloud-native-lab/blob/main/docs/decisions.md>
