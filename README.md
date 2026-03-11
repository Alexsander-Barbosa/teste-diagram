# G02 - [Pandas]


<div align="center">
  <img src="assets/readme/logo-inteli.png" alt="Inteli Logo" width="180" style="vertical-align: middle;">
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="assets/readme/equiem-logo.jpg" alt="Equiem Logo" width="180" style="vertical-align: middle;">
</div>


## About Equiem


Equiem is a SaaS platform that faces a critical bottleneck: the manual collection and validation of complex onboarding data (buildings, users, and rules). Currently, this process is carried out through emails and spreadsheets, which leads to data inconsistencies, launch delays, and high operational friction.


Our project aims to create a structured and automated data intake layer, ensuring data integrity and a faster, more transparent, and efficient onboarding process.


---


## Team


### Members


<table align="center">
<tr>
<td align="center">
  <img src="./assets/readme/alexsander.jpg" width="160"><br>
  <strong>Alexsander Barbosa</strong>
</td>


<td align="center">
  <img src="./assets/readme/anne.png" width="160"><br>
  <strong>Anny Jhulia</strong>
</td>

<td align="center">
  <img src="./assets/readme/eduardo.jpg" width="160"><br>
  <strong>Eduardo Casarini</strong>
</td>


<td align="center">
  <img src="./assets/readme/karol.jpg" width="160"><br>
  <strong>Karol Barbosa</strong>
</td>
</tr>


<tr>
<td align="center">
  <img src="./assets/readme/paulo.png" width="160"><br>
  <strong>Paulo Bueno</strong>
</td>


<td align="center">
  <img src="./assets/readme/felipe.jpg" width="160"><br>
  <strong>Felipe Neves</strong>
</td>


<td align="center">
  <img src="./assets/readme/rui.png" width="160"><br>
  <strong>Rui Faco</strong>
</td>


<td></td>
</tr>
</table>


### Professors


- **Advisor:** Hermano Peixoto de Oliveira Junior  
- **Computing:** Jefferson de Oliveira  
- **Mathematics and Physics:** Henrique Paiva  
- **Business:** Lisane Valdo  
- **Design:** Heloisa Candello  
- **Leadership:** Filipe Gonçalves  
---
## Links


- [General Documentation](./docs/Documentation.md)
- [Project (Lean Inception)](./docs/Project.md)
- [Project Management](./docs/ProjectManagement.md)
- [Configuration Management](./docs/ConfigurationManagement.md)
- [Coding Standards](./docs/Coding_standards.md)
- [Database Design](./docs/DatabaseDesign.md)

---


## Directory Structure


The repository structure was designed to ensure clear separation of responsibilities, proper modularization, and alignment with software engineering best practices.


```
G02/
├── assets/
│   ├── business/
│   ├── diagrams/
│   └── readme/
├── docs/
├── infra/
│   ├── database/
│   │   └── migrations/
│   └── env/
├── scripts/
├── src/
│   ├── backend/
│   │   └── src/
│   │       ├── controllers/
│   │       ├── models/
│   │       ├── repositories/
│   │       ├── routes/
│   │       ├── services/
│   │       └── utils/
│   └── frontend/
│       ├── public/
│       └── src/
│           ├── components/
│           ├── hooks/
│           ├── pages/
│           ├── services/
│           ├── styles/
│           └── utils/
├── tests/
│   ├── backend/
│   ├── frontend/
│   └── integration/
├── .gitignore
└── README.md
```
## Purpose of Each Directory


### 🔹 assets/


Stores static resources and visual materials.


- **business/**: business-related materials (e.g., SWOT, Canvas, user journeys).
- **diagrams/**: technical diagrams (UML, flows, architecture).
- **readme/**: images used in the README (logos and team photos).


---


### 🔹 docs/


Contains all formal project documentation, including sprint deliverables and technical documents.


Files include:


- `Project.md`
- `ProjectManagement.md`
- `ConfigurationManagement.md`
- `Coding_standards.md`
- `DatabaseDesign.md`
- `Documentation.md`


This separation keeps strategic documentation isolated from source code.


---


### 🔹 infra/


Centralizes infrastructure and environment configuration files.


- `database/migrations/`: database versioning and evolution scripts.
- `docker/`: containerization files.
- `env/`: environment configuration files and variables.


This keeps execution and deployment concerns separated from application logic.


---


### 🔹 scripts/


Contains helper scripts for task automation and system maintenance.


---


### 🔹 src/


Contains the system's source code, organized by layer.


#### Backend (`src/backend/src/`)


- `controllers/`: responsible for handling requests.
- `models/`: definition of entities and data structures.
- `repositories/`: data access and persistence.
- `routes/`: API route definitions.
- `services/`: business logic.
- `utils/`: reusable helper functions.


#### Frontend (`src/frontend/src/`)


- `components/`: reusable interface components.
- `hooks/`: custom hooks.
- `pages/`: application pages.
- `services/`: communication with the backend.
- `styles/`: styling files.
- `utils/`: helper functions.


This separation enables modularity and easier maintenance.


---


### 🔹 tests/


Contains automated tests organized by area:


- `backend/`: backend unit tests.
- `frontend/`: frontend tests.
- `integration/`: integration tests across layers.


This structure supports scalable test coverage.
## Naming Conventions


To ensure organization, consistency, and maintainability in the repository, the project adopts defined naming standards for files, folders, and version control.


### 🔹 Folders


Folders use the **kebab-case** pattern, with lowercase letters and hyphen separation when necessary.


Examples:
- `project-structure`
- `integration-tests`


This pattern improves readability and avoids compatibility issues across operating systems.


---


### 🔹 Documents


Main documentation files use the **PascalCase** pattern, where each word starts with a capital letter.


Examples:
- `ProjectManagement.md`
- `DatabaseDesign.md`
- `ConfigurationManagement.md`


This pattern distinguishes formal documents from the source code structure.


---


### 🔹 Code


- **Classes and components:** use `PascalCase`
- **Functions and variables:** use `camelCase`


Examples:
- `UserController`
- `validateInput`
- `projectName`


This standardization improves readability and maintains consistency with widely adopted best practices.


---


### 🔹 Branches


Branches follow a descriptive pattern to improve traceability:


- `feature/...` → new features
- `fix/...` → bug fixes
- `docs/...` → documentation changes


Examples:
- `feature/project-structure`
- `docs/update-readme`
- `fix/date-validation`


---


### 🔹 Commits


Commit messages follow the **Conventional Commits** pattern, using prefixes that indicate the type of change:


- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation
- `refactor:` improvement without behavior change
- `test:` tests
- `chore:` maintenance tasks


This pattern improves project history readability and version control organization.


---


## Organizational Rationale


The repository structure was defined based on fundamental software engineering principles, aiming at organization, scalability, and maintainability.


### 🔹 Separation of Responsibilities


The division between `src`, `docs`, `infra`, `assets`, and `tests` ensures that each project area has a well-defined purpose.  
This separation reduces coupling and improves repository navigation.


- `src/` contains exclusively application code.
- `docs/` isolates documentation from source code.
- `infra/` separates configuration and execution concerns.
- `tests/` organizes the validation strategy.
- `assets/` stores visual resources and supporting materials.


This approach follows the **Separation of Concerns (SoC)** principle.


---


### 🔹 Code Modularization


Within `src/`, the system is divided into backend and frontend, enabling independent evolution of layers.


In the backend, the separation between:
- controllers
- services
- repositories
- models


follows a layered organization, supporting:
- code reuse
- testability
- easier maintenance


In the frontend, the division into:
- components
- pages
- hooks
- services


supports componentization and structured interface development.


---


### 🔹 Scalability


The structure was designed to support project growth throughout the sprints.


- New modules can be added without impacting other areas.
- The separation between tests and source code supports test coverage expansion.
- Layered organization reduces the impact of future changes.


---


### 🔹 Maintainability


By keeping infrastructure (`infra`) isolated from business logic (`src`), the risk of improper coupling between application rules and environment configuration is reduced.


This facilitates:
- Deployment
- Containerization
- Database migrations
- Future technological evolution


---
### 🔹 Alignment with Industry Practices


The adopted organization follows common standards used in modern full-stack projects, bringing the academic project closer to professional reality.


This structure contributes to:
- Better version control
- Clearer code reviews
- Easier onboarding of new team members
- Sustainable system evolution


---


Together, this organization ensures that the project can grow in a structured manner while maintaining clarity, consistency, and quality throughout its development.


## Environment Setup


To run this project locally, follow the detailed instructions that will be provided in this section once the technology stack has been defined.


---


## Release History


- **0.1.0 (Sprint 1):** Initial project structure and base documentation.
- **0.2.0 (Sprint 2):** Directory structure organization and repository standardization.


---


## License


Equiem Solution by INTELI, Alexsander Barbosa, Anny Jhulia, Eduardo Alonso Casarini, Karol Rocha Barbosa, Paulo Henrique Bueno Fernandes, Rui Faco and Felipe Neves is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0).


[Creative Commons BY 4.0](https://creativecommons.org/licenses/by/4.0/?ref=chooser-v1)

