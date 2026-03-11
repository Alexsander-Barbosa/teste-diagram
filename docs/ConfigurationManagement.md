<Table>
  <tr>
    <td><a href="https://www.inteli.edu.br/"><img src="../assets/readme/logo-inteli.png" alt="Inteli" border="0"></a></td>
    <td><a href="https://www.equiem.com/"><img src="../assets/readme/equiem-logo.jpg" alt="Equiem" border="0"></a></td>
  </tr>
</table>

# Project Name: Compass
# Group Name: Polaris

## Team Members
| <img src="[PHOTO_PATH]" width="100px"><br>**Alexsander Barbosa**| <img src="[PHOTO_PATH]" width="100px"><br>**Anny Jhulia** | <img src="[PHOTO_PATH]" width="100px"><br>**Eduardo Alonso Casarini** |
| :---: | :---: | :---: |
| <img src="[PHOTO_PATH]" width="100px"><br>**Karol Rocha Barbosa** | <img src="[PHOTO_PATH]" width="100px"><br>**Paulo Henrique Bueno** | <img src="[PHOTO_PATH]" width="100px"><br>**Rui Faco** |

---

# Table of Contents
- [1. Introduction](#1-introduction)
- [2. Branching Strategy (GitFlow)](#2-branching-strategy-gitflow)
  - [2.1 Branch Types](#21-branch-types)
  - [2.2 Branch Naming Convention](#22-branch-naming-convention)
  - [2.3 Branch Lifecycle Rules](#23-branch-lifecycle-rules)
- [3. Pull Request Policy](#3-pull-request-policy)
  - [3.1 PR Checklist](#31-pr-checklist)
  - [3.2 Review SLA](#32-review-sla)
- [4. Commit Policy (Conventional Commits)](#4-commit-policy-conventional-commits)
- [5. Repository Configuration Rules](#5-repository-configuration-rules)
  - [5.1 Protected Branches](#51-protected-branches)
  - [5.2 Merge Rules](#52-merge-rules)
- [6. Sensitive Files & Environment Variables](#6-sensitive-files--environment-variables)
  - [6.1 .gitignore and Secrets](#61-gitignore-and-secrets)
  - [6.2 .env.example](#62-envexample)
- [7. Release and Hotfix Procedure](#7-release-and-hotfix-procedure)
- [8. Practical Examples](#8-practical-examples)

---

# 1. Introduction

This document defines the configuration management practices for the project.  
Its purpose is to ensure consistency, traceability, and quality in the team’s codebase through clear rules for branching (GitFlow), Pull Requests, commits, and handling sensitive configuration.

---

# 2. Branching Strategy (GitFlow)

We adopt GitFlow with the following main branches:

- `main`: stable, production-ready state (sprint-deliverable baseline)
- `develop`: integration branch for ongoing work
- short-lived branches for work items (`feature/*`, `bugfix/*`, `docs/*`, `chore/*`)
- `release/*` and `hotfix/*` when applicable

## 2.1 Branch Types

- **main**: only receives merges from `release/*` or `develop` (end of sprint, if applicable)
- **develop**: receives merges from feature/bugfix/docs/chore branches via PR
- **feature/***: new functionality
- **bugfix/***: non-urgent bug fixes
- **hotfix/***: urgent fix created from `main`
- **release/***: stabilization before merging to `main`
- **docs/***: documentation-only changes (optional but recommended)
- **chore/***: maintenance/config tasks

## 2.2 Branch Naming Convention

All branches must use **kebab-case**:

`<type>/<short-description>`

Examples:
- `feature/dynamic-sections`
- `bugfix/validation-email-format`
- `docs/update-project-management`
- `chore/add-env-example`
- `release/v0.2.0`
- `hotfix/fix-export-null-field`

## 2.3 Branch Lifecycle Rules

### Feature / Bugfix / Docs / Chore flow

1) Create branch from `develop`  
2) Commit using Conventional Commits  
3) Open PR into `develop`  
4) At least 1 reviewer approval  
5) Merge and delete branch

### Release flow (if used)

1) Create `release/<version>` from `develop`  
2) Run final checks and fix small issues  
3) Merge `release/<version>` → `main`  
4) Tag version (optional)  
5) Merge `main` → `develop` (or merge release back)  

### Hotfix flow (if used)

1) Create `hotfix/<description>` from `main`  
2) Fix issue  
3) PR into `main`  
4) Merge `main` → `develop`

---

# 3. Pull Request Policy

- PR is mandatory for any merge into `develop` or `main`.
- PR description must include:
  - Task ID (GitLab Issues Board)
  - Summary of changes
  - Evidence of tests (manual or automated)
- Minimum reviewers: **1**
- All open discussions must be resolved before merge.

## 3.1 PR Checklist

- [ ] Task ID included (e.g., T12)
- [ ] Acceptance Criteria met
- [ ] Tests executed (manual or automated) — evidence added
- [ ] No secrets committed (.env, tokens, keys)
- [ ] Documentation updated (if applicable)
- [ ] Ready to merge into `develop`

## 3.2 Review SLA

- Target review time: **≤ 24 hours**
- Escalation channel: Slack #dev-review
- If no response within 24h, Scrum Master tags reviewer + next fallback reviewer.

---

# 4. Commit Policy (Conventional Commits)

Format:

`type(scope): message`

Types:
- `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `style`

Rules:
- No vague messages (“updates”, “changes”)
- No emojis
- Commits should be small and frequent

Examples:
- `feat(intake): add module selector fallback`
- `fix(export): handle empty rows safely`
- `docs: add risk tracking mechanism`

---

# 5. Repository Configuration Rules

## 5.1 Protected Branches

- Direct pushes to `main` are forbidden.
- Direct pushes to `develop` are forbidden. *(Recommended if repository protection is enabled)*

> If branch protection is not enabled, the team must still follow this rule operationally.

## 5.2 Merge Rules

- Merge method: **Squash and Merge**
- Rationale: keeps history clean, enforces one logical commit per task, 
  and improves traceability between Task ID and repository history.
- PR must be up-to-date with target branch before merge.
- After merge, the source branch must be deleted.

---

# 6. Sensitive Files & Environment Variables

## 6.1 .gitignore and Secrets

- `.env` files must never be committed.
- Any token/key must be stored only locally and shared via secure channels (never in Git history).
- If a secret is leaked:
  1) immediately rotate the secret
  2) remove from history if needed
  3) document incident internally

## 6.2 .env.example

The repository must include `.env.example` containing all required environment variables **without real values**.

Example:
- `HUBSPOT_API_KEY= # optional, read-only`
- `JWT_SECRET= # local secret`
- `DATABASE_URL= # local/dev`

---

# 7. Release and Hotfix Procedure

- End of sprint:
  - stabilize `develop`
  - optionally create a `release/<version>`
  - merge into `main` for the sprint baseline

- Hotfix:
  - only for critical issues discovered after merging into `main`
  - must be merged back into `develop`

## 7.1 Versioning Policy (Semantic Versioning)

We follow Semantic Versioning (SemVer):

MAJOR.MINOR.PATCH

- MAJOR: incompatible architectural changes
- MINOR: new features added without breaking changes
- PATCH: bug fixes and minor adjustments

Rules:
- Every release branch must define a version.
- Every merge into `main` must be tagged with the corresponding version.
- Tags follow the format: vX.Y.Z (e.g., v0.2.0)

## 7.2 When to Use Release Branches

- A `release/*` branch MUST be created when:
  - The sprint includes structural or architectural changes
  - Multiple features are integrated simultaneously
  - A formal baseline delivery is required

- Direct `develop → main` merge is allowed ONLY when:
  - The sprint delivers a single, isolated feature
  - No additional stabilization phase is required

  ## 7.3 Merge-Back Rule

After every merge into `main` (release or hotfix):

- `main` MUST be merged back into `develop`
- This ensures branch consistency and avoids divergence
- No new feature branches may be created from outdated `develop`

---

# 8. Practical Examples

## Example 1 — New feature
- Create: `feature/dynamic-forms`
- Commit: `feat(forms): render sections based on modules`
- PR → `develop` with Task ID + checklist

## Example 2 — Documentation update
- Create: `docs/update-configuration-management`
- Commit: `docs: add PR checklist and review SLA`
- PR → `develop`

## Example 3 — Critical fix
- Create: `hotfix/fix-export-null-field` from `main`
- Commit: `fix(export): handle null fields`
- PR → `main`
- Merge back to `develop`