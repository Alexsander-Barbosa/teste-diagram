<Table>
  <tr>
    <td><a href="https://www.inteli.edu.br/"><img src="../assets/readme/logo-inteli.png" alt="Inteli" border="0"></a></td>
    <td><a href="https://www.equiem.com/"><img src="../assets/readme/equiem-logo.jpg" alt="Equiem" border="0"></a></td>
  </tr>
</table>

# Project Name: Compass
# Group Name: Polaris

## Team Members
| <img src="[PHOTO_PATH]" width="100px"><br>**Alexsander Barbosa** | <img src="[PHOTO_PATH]" width="100px"><br>**Anny Jhulia** | <img src="[PHOTO_PATH]" width="100px"><br>**Eduardo Alonso Casarini** |
| :---: | :---: | :---: |
| <img src="[PHOTO_PATH]" width="100px"><br>**Karol Rocha Barbosa** | <img src="[PHOTO_PATH]" width="100px"><br>**Paulo Henrique Bueno** | <img src="[PHOTO_PATH]" width="100px"><br>**Rui Faco** |


---

# Table of Contents
- [1. Introduction](#1-introduction)
- [2. Sprint 2 Analysis](#2-sprint-1-analysis)
  - [2.1 Strengths](#21-strengths)
  - [2.2 Weaknesses](#22-weaknesses)
  - [2.3 Improvement Actions for Sprint 3](#23-improvement-actions-for-sprint-2)
  - [2.4 Continuous Improvement Traceability](#24-continuous-improvement-traceability)
- [3. Risk Analysis and Tracking](#3-risk-analysis-and-tracking)
  - [3.1 Risk Register](#31-risk-register)
  - [3.2 Risk Tracking Mechanism](#32-risk-tracking-mechanism)
  - [3.3 Mitigation Action Tracking](#33-mitigation-action-tracking)
- [4. Sprint 3 Planning](#4-sprint-2-planning)
  - [4.1 Sprint Goal](#41-sprint-goal)
  - [4.2 Capacity Planning](#42-capacity-planning)
  - [4.3 Sprint 3 Backlog (T-shirt sizing)](#43-sprint-2-backlog-t-shirt-sizing)
  - [4.4 Definition of Ready (DoR)](#44-definition-of-ready-dor)
  - [4.5 Definition of Done (DoD)](#45-definition-of-done-dod)
  - [4.6 Prioritization Strategy](#46-prioritization-strategy)
- [5. Group Development Process Management](#5-group-development-process-management)
  - [5.1 Dailies Policy](#51-dailies-policy)
  - [5.2 GitHub Usage Policy](#52-github-usage-policy)
  - [5.3 Commit Policy (Conventional Commits)](#53-commit-policy-conventional-commits)
  - [5.4 Team Workflow (End-to-End)](#54-team-workflow-end-to-end)
- [6. PMO Alignment](#6-pmo-alignment)

---

# 1. Introduction

This document describes the evolutionary project management practices adopted by the team, focusing on:
- Sprint 2 analysis (strengths, weaknesses, and measurable improvement actions);
- Sprint 3 planning (task breakdown and prioritization using T-shirt sizing);
- Group development process management (working policies for ceremonies, GitHub, and commits);
- Risk analysis and tracking mechanism used throughout the module.

Project context: Equiem – self-service onboarding intake MVP to streamline customer data submission and improve onboarding efficiency.

---

# 2. Sprint 2 Analysis

## 2.1 Strengths

| Strength | Evidence | Impact | Preservation Action | Responsible |
|---|---|---|---|---|
| 100% of P0 tasks delivered within sprint deadline | All tasks labeled as P0 in Sprint 2 were moved to “Done” before Sprint Review (see GitLab Sprint 2 Board) | Sprint Goal fully achieved with no critical scope carryover | Maintain strict prioritization discipline (P0 tasks must be feasible within sprint capacity) and validate scope during Sprint Planning | Scrum Master |

## 2.2 Weaknesses

| Weakness | Evidence (observable / verifiable) | Impact on Sprint 2 | Root Cause | Improvement Action (Sprint 3) |
|---|---|---|---|---|
| Delay in updating task status on the Scrum board | Temporary inconsistencies observed between actual completed work and board status during the sprint | Reduced visibility of real-time progress and task dependencies | Lack of an enforced daily update routine | During every daily meeting, verify that the Scrum board reflects the previous day’s completed work and require task owners to update status before closing |
| PR review concentrated near sprint deadline | Some pull requests were merged close to the final validation phase | Reduced buffer time for end-to-end validation and documentation consolidation | Reviewer assignment was not defined at PR creation | Establish a PR review SLA (24h), assign a reviewer when the PR is opened, and escalate via Slack mention after 24h if no feedback is provided |

## 2.3 Improvement Actions for Sprint 3

| Action (Sprint 2 → Sprint 3) | Status (Planned / In progress / Implemented) | Expected Result | Measurement / Evidence |
|---|---|---|---|
| Verify and update the Scrum board status during every daily meeting | Planned | Ensure real-time alignment between actual progress and board status | 100% of dailies include board verification; no inconsistencies identified during Sprint 3 review |
| Assign clear responsibility for moving tasks on the board (task owner updates status daily) | Planned | Increase accountability and reduce status delays | All tasks updated within 24h of progress change |
| Define a quick end-of-day check routine for task status updates | Planned | Reduce tracking issues and improve transparency | Random board audits show full alignment between completed work and task status |

## 2.4 Continuous Improvement Traceability

### 2.4.1 Recurring Themes – Evolution by Sprint

| Theme | Sprint 1 Situation | Sprint 2 Situation | Current Status | Evidence |
|---|---|---|---|---|
| Task punctuality | Minor deadline pressure near sprint closure | All P0 tasks completed before Sprint Review | Improved | GitLab Sprint 2 Board |
| Scrum board accuracy | Status inconsistencies reported | Daily board verification introduced | Improved | Daily meeting routine |
| Communication (dailies) | Informal sync model | Structured 3-question daily format adopted | Improved | Slack daily logs |
| Workload balance | Uneven distribution in some tasks | Explicit task ownership defined in backlog | Improved | SB2 backlog table |

---

### 2.4.2 Improvement Actions – Effectiveness Tracking

| Improvement Action | Sprint Implemented | Effectiveness | Evidence |
|---|---|---|---|
| Structured daily communication | Sprint 2 | High | Increased clarity of task ownership and progress tracking |
| Reinforced prioritization of P0 tasks | Sprint 2 | High | No critical scope carryover |
| PR SLA formalization | Sprint 3 | Pending validation | To be measured in next retrospective |
---

# 3. Risk Analysis and Tracking

## 3.1 Risk Register

| ID | Risk | Category | Probability | Impact | Mitigation | Contingency | Owner | Status | Trend |
|---|---|---|---|---|---|---|---|---|---|
| R1 | Scrum board not updated in real time | Process | M | M | Verify board status during every daily | Manual reconciliation during Sprint Review | Felipe | Mitigating | ↓ |
| R2 | Task delivery delay | Process | M | H | Clear task breakdown during Sprint Planning + daily monitoring | Reprioritize backlog items | Felipe | Mitigating | ↓ |
| R3 | PR backlog delays integration | Process | M | M | Define PR SLA (≤ 24h) + reviewer rotation | Pair review session | Felipe | Mitigating | → |
| R4 | Incorrect branch usage (GitFlow violation) | Compliance | M | M | Enforce branch naming convention + PR checklist | Hotfix branch + corrective merge | Felipe | Open | → |
| R5 | Frontend/Backend integration inconsistency | Technical | M | H | Early integration validation during Week 2 | Hotfix branch and rollback procedure | Rui | Mitigating | ↓ |

## 3.2 Risk Tracking Mechanism

- **When risks are reviewed**
  - Sprint Planning: confirm top risks and mitigation strategies
  - Mid-sprint check: update status and trend
  - Sprint Retrospective: evaluate mitigation effectiveness and register new risks

- **Where risk tracking is recorded**
  - Tool: GitLab Issue Board
  - Link: https://git.inteli.edu.br/graduacao/2026-1a/t17/g02/-/boards

- **Rules**
  - Each risk must have an assigned owner.
  - Each risk must include at least one mitigation and one contingency action.
  - Trends are updated at the end of each sprint (↑ increasing, → stable, ↓ decreasing).

## 3.3 Mitigation Action Tracking

| Risk ID | Mitigation Action | Sprint Planned | Status | Evidence / Link |
|---|---|---|---|---|
| R1 | Add board verification to daily routine | Sprint 2 | Done | Sprint 2 meeting notes |
| R2 | Improve task breakdown during planning | Sprint 2 | Done | Sprint 2 backlog |
| R3 | Define PR SLA (≤ 24h) | Sprint 2 | In progress | Pull Request policy section |

---

# 4. Sprint 2 Planning

## 4.1 Sprint Goal

Prepare the system for a production-ready environment by structuring its cloud deployment architecture, consolidating the database implementation, and defining a complete test strategy covering functional, non-functional, and usability requirements.

## 4.2 Capacity Planning

### 4.2.1 Sprint Duration and Effective Working Days

- Sprint duration: 2 weeks  
- Effective in-faculty working days: 7  
  - Week 1: Thursday and Friday (2 days)  
  - Week 2: Monday to Friday (5 days)  
- Team members: 7  

During in-faculty sessions, the team worked in fixed 2-hour development blocks (16h–18h).  
Additionally, members continued working asynchronously outside of faculty hours (evenings and remote collaboration), which increased the effective execution time beyond the scheduled sessions.

Due to the hybrid nature of execution (on-campus + remote), the team adopted a **relative estimation model (T-shirt sizing)** rather than strict hour-based forecasting.

This approach ensures flexibility while maintaining alignment between sprint scope and realistic execution capacity.

## 4.3 Sprint 2 Backlog (T-shirt sizing)

| Task ID | Title | Description | Type | Priority (P0/P1/P2) | T-shirt Size | Dependencies | Acceptance Criteria (AC) | Owner |
|----------|--------|-------------|--------|---------------------|--------------|--------------|---------------------------|--------|
| SB2-01 | UML Deployment Diagram + NFR Justification | Create UML Deployment Diagram including cloud nodes, backend, frontend, database, protocols (HTTP/HTTPS) and write textual justification linking decisions to performance and security NFRs. Insert into Projeto.md (docs folder). | Documentation | P0 | M | None | Diagram includes infrastructure nodes, components, and protocols; NFR impact clearly explained (performance and security); content added to Projeto.md; diagram readable and consistent. | Paulo |
| SB2-02 | Database Schema + Seeding Scripts | Implement 01_create_database.sql and 02_initial_data.sql without ORM. Include tables, PKs, FKs and minimal initial data required for the feature. | Development | P0 | M | None | Both scripts execute without errors; tables, PKs and FKs correctly defined; seeding respects constraints; files stored in src/database and versioned. | Felipe |
| SB2-03 | Data Dictionary + DB Configuration Guide | Create structured Data Dictionary and database deployment/configuration instructions inside src/database/README.md. | Documentation | P0 | S | SB2-02 | All tables documented with types, constraints and relationships; configuration steps allow another member to run DB successfully; README is clear and structured. | Eduardo |
| SB2-04 | Backend Base Setup (Node.js + TypeScript) | Configure backend project structure, TypeScript setup, Gitflow branches and database connection. | Development | P0 | M | None | Backend compiles; folder structure documented in Projeto.md; Gitflow branches (main, develop, feature) created and used; DB connection works. | Karol |
| SB2-05 | Angular Frontend Base Setup | Configure Angular + TypeScript frontend with basic structure and service layer for API consumption. | Development | P0 | M | None | Frontend builds successfully; project runs locally; folder structure documented in Projeto.md. | Rui |
| SB2-06 | Minimal Backend Feature (Single CRUD Endpoint) | Implement one minimal backend feature (single entity CRUD or core endpoint) integrated with database. | Development | P0 | M | SB2-02, SB2-04 | Endpoint performs Create and Read at minimum; connected to DB; tested via HTTP client; handles invalid input with proper error response. | Anny |
| SB2-07 | Minimal Frontend Feature Integration | Implement frontend interface consuming the backend endpoint (basic form + list view). | Development | P0 | M | SB2-05, SB2-06 | Frontend successfully sends request and displays returned data; handles error scenario; no console errors during execution. | Alexsander |
| SB2-08 | Backend Unit Tests (with Strategy Included) | Implement backend unit tests for the minimal feature and document testing strategy directly in Projeto.md. | Development | P0 | M | SB2-06 | Unit tests cover positive and negative scenarios; tests execute successfully; strategy and coverage discussion included in Projeto.md. | Paulo |
| SB2-09 | Functional Test Planning (FR) | Refine and document functional test plan aligned with implemented feature, including execution steps and expected results. | Documentation | P0 | M | SB2-06, SB2-07 | Each test includes purpose, execution steps, positive and negative scenarios; coverage justified; documented in Projeto.md. | Felipe |
| SB2-10 | NFR Test Planning | Refine and document feasible NFR tests (performance/security) aligned with deployment decisions. | Documentation | P1 | S | SB2-01 | Includes purpose, scenario, execution instructions; realistic to execute; documented in Projeto.md. | Eduardo |
| SB2-11 | Coding Standards + Gitflow Documentation | Finalize GuiaPadroesDesenvolvimento.md including coding standards, design patterns used, and Gitflow explanation. | Documentation | P1 | M | SB2-04 | Document clearly structured; includes naming conventions, formatting rules, chosen design patterns, and Gitflow structure; stored in docs folder. | Karol |
| SB2-12 | Integration Validation (Frontend + Backend + DB) | Perform end-to-end integration test and document proof of execution in Projeto.md. | Development | P0 | M | SB2-06, SB2-07 | System runs end-to-end; screenshots included; no critical runtime errors; execution steps documented. | Rui |
| SB2-13 | Environment Validation Across 7 Members | Validate that database, backend and frontend run on all 7 machines; resolve inconsistencies. | Validation | P0 | M | SB2-12 | All members confirm successful execution; issues fixed; confirmation recorded in Projeto.md. | Anny |
| SB2-14 | Usability Test Script + Execution (5 External Users) | Create usability test script (professor template) and execute tests with at least 5 external users. Summarize results in Projeto.md. | Documentation | P0 | M | SB2-07 | Script follows required structure; 5 participants described; results summarized with observations; included in Projeto.md. | Alexsander |
| SB2-15 | Execution Video Recording | Record required split-screen video showing running application and VSCode console. Reference in Projeto.md. | Documentation | P0 | S | SB2-12 | Video clearly shows system execution and console; accessible link provided; referenced in Projeto.md. | Paulo |
---

### Priority Legend

- **P0 — Critical**  
  Mandatory for achieving the Sprint Goal and delivering the minimum viable outcome. Must be completed within the sprint.

- **P1 — Important**  
  Necessary for full compliance and quality assurance, but does not block core functionality.

- **P2 — Nice to Have**  
  Represents improvements or refinements that enhance the solution but are not required for minimum sprint acceptance.

## 4.4 Definition of Ready (DoR)

A task from SB2-01 to SB2-15 is considered **Ready** when ALL the following conditions are met:

1. The task is clearly described in the Sprint 2 Backlog with defined scope and assigned owner.
2. Acceptance Criteria are specific, measurable, and verifiable.
3. Dependencies (if any) are identified and either completed or planned earlier in the sprint.
4. The expected deliverable location is defined (e.g., `Projeto.md`, `docs/`, `src/database/`).
5. The task aligns with the Sprint 2 constraint of implementing only one minimal feature.
6. The required technical assumptions (technology stack, DBMS, integration scope) are confirmed.
7. The task fits within the assigned T-shirt size and sprint capacity.
8. The responsible member confirms understanding of the scope and Acceptance Criteria.

If any of these conditions are not satisfied, the task cannot move to development.

## 4.5 Definition of Done (DoD)

A task from SB2-01 to SB2-15 is considered **Done** only when ALL the following conditions are met:

1. All defined Acceptance Criteria are fully satisfied.
2. The deliverable is committed to the correct repository location following the team’s Gitflow policy.
3. The system runs without critical runtime errors.
4. If development-related:
   - Code compiles and executes correctly.
   - Database scripts execute without errors (if applicable).
   - The minimal feature works end-to-end (frontend + backend + database, when applicable).
   - Backend unit tests (if applicable) execute successfully.
5. If documentation-related:
   - Content is inserted in the correct file/section.
   - The documentation is clear, structured, and aligned with evaluation criteria.
6. Integration between frontend, backend, and database is validated when required.
7. Required validation evidence (test results, usability results, environment validation, or video reference) is documented.
8. The task has been reviewed by at least one team member before being marked as Done.

A task cannot be marked as Done if it:
- Only partially meets Acceptance Criteria,
- Has unresolved runtime or integration issues,
- Lacks required documentation,
- Or cannot be executed locally as required.

## 4.6 Prioritization Strategy

We prioritize Sprint 2 tasks using:

- **P0 (Must-have):** blocks MVP flow or core demo scenario
- **P1 (Should-have):** improves usability/quality but MVP can run without it
- **P2 (Nice-to-have):** only if capacity allows, does not block sprint goal

Sequencing logic:
Week 1 → SB2-01 a SB2-06
Week 2 → SB2-07 a SB2-15

---

# 5. Group Development Process Management

## 5.1 Dailies Policy

- Frequency: daily / 3x week
- Duration: max 15 minutes
- Async channel: Slack
- Format:
  1) What I did since last daily
  2) What I will do next
  3) Blockers (and who can help)
- Blocker rule: any blocker must be registered in the board within the same day.
- If absent: member must post async update in Slack.

## 5.2 GitHub Usage Policy

- All work must be done in branches (no direct commits to `main` or `develop`).
- Every change must go through Pull Request.
- PR must link the task ID (Trello/Spreadsheet) in the description.
- PR must have:
  - title following convention
  - checklist completed
  - at least 1 reviewer approval

## 5.3 Commit Policy (Conventional Commits)

Commit message format:

`type(scope): short description`

Accepted types:
- feat, fix, docs, chore, refactor, test, style

Examples:
- `feat(forms): add dynamic sections based on modules`
- `fix(validation): prevent invalid email format`
- `docs: update ProjectManagement with Sprint 1 analysis`

Prohibited:
- vague messages (e.g., “updates”, “changes”)
- emojis

## 5.4 Team Workflow (End-to-End)

1) Create task in Gitlab with AC + DoR fields  
2) Size task (XS/S/M/L) and prioritize (P0/P1/P2)  
3) Create branch from `develop` (see ConfigurationManagement.md)  
4) Implement and commit using Conventional Commits  
5) Open PR to `develop` with task link and checklist  
6) Review and address comments  
7) Merge to `develop` and delete branch  
8) Sprint closing: prepare release (if applicable)  

---

# 6. PMO Alignment

| PMO Criterion | How We Ensure Compliance | Evidence |
|---|---|---|
| Sprint analysis (strengths/weaknesses) | Structured Sprint 2 analysis including impact, root cause identification and measurable improvement actions | Section 2 tables (Strengths, Weaknesses and Improvement Actions) |
| Continuous improvement traceability | Evolution tracking across sprints using recurring themes and effectiveness monitoring of implemented actions | Section 2.4 (Recurring Themes and Effectiveness Tracking tables) |
| Risk management | Formal risk register with probability, impact, mitigation, contingency, owner and trend + defined review checkpoints | Section 3 (Risk Register and Tracking Mechanism) |
| Planning & prioritization | Explicit Sprint Goal, prioritized backlog (P0/P1), dependency mapping, T-shirt sizing and formal DoR/DoD definitions | Section 4 (Sprint Goal, Backlog, DoR and DoD) |
| Process policies | Defined operational policies for dailies, PR workflow, Git usage and Conventional Commits | Section 5 (Process Management Policies) |
| Documentation quality | Logical structure, clear sectioning, table-based analysis and centralized storage in `/docs` folder | This document stored in `/docs` and versioned in GitLab |