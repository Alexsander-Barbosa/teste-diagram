# 1. Domain Class Diagram

&emsp;The domain model presented below represents the conceptual structure of the onboarding and data governance system. It focuses on real-world entities and business rules involved in the onboarding intake process, collaborative data submission, validation workflow, and distributed processing pipeline, abstracting implementation-specific details.

<div align="center">
<sub>FIGURE 01 - Domain Class Diagram</sub><br>
  <img src="../assets/diagrams/diagram_class.png" width="100%" alt="Domain Class Diagram"><br>
  <sup>Source: Material produced by the authors, 2026.</sup>
</div>

---

## 1.1 Modeling Decisions

&emsp;The modeling process followed domain-oriented analysis principles, ensuring that the diagram represents conceptual business entities rather than technical artifacts such as database tables, storage mechanisms, or API contracts.

### Standardized Identifiers (IDs)

&emsp;Core domain entities — including `Customer`, `User`, `OnboardingProject`, `Submission`, `BulkUpload`, and `ProcessingJob` — include an `- id : Int` attribute.  

&emsp;This attribute represents a unique business identifier within the domain context, independent of any specific implementation strategy.

---

### Business-Centric Abstraction

&emsp;To ensure that the model represents real-world concepts, technical terminology and infrastructure-related language were intentionally avoided. Instead, the diagram models domain concepts such as:

- `OnboardingProject`
- `IntakeSection`
- `Submission`
- `BulkUpload`
- `ProcessingJob`
- `ValidationIssue`
- `ExportPackage`

&emsp;These entities reflect the actual onboarding, governance, and distributed processing workflow experienced by system users.

---

### Behavioral Encapsulation

&emsp;In accordance with Object-Oriented principles:

- All attributes are defined as **Private (-)** to preserve integrity and prevent uncontrolled modification.
- Business responsibilities are exposed through **Public (+)** operations, such as:
  - `validate()`
  - `generateExport()`
  - `reviewSubmission()`
  - `startProcessing()`

&emsp;These operations describe the responsibilities of each entity within the domain, without prescribing technical implementation details.

---

### Relationship Rigor

&emsp;The diagram clearly differentiates between UML relationship types to reflect structural and behavioral dependencies within the domain.

#### Inheritance

&emsp;Inheritance is used to represent role specialization and behavioral differentiation:

- `User` is specialized into `CustomerAdmin`, `CustomerContributor`, and `OnboardingSpecialist`.
- `Submission` is specialized into `FormSubmission` and `FileSubmission`.

&emsp;This structure clarifies role-based responsibilities and preserves separation of concerns at the domain level.

---

#### Composition

&emsp;Composition is applied where lifecycle dependency exists between entities:

- An `OnboardingProject` is owned by a `Customer`.
- An `OnboardingProject` defines `IntakeSections`.
- A `FileSubmission` may contain a `BulkUpload`.
- A `BulkUpload` is associated with exactly one `ProcessingJob`.

&emsp;These relationships represent structural dependencies within the business domain rather than technical containment.

---

#### Multiplicity

&emsp;Explicit multiplicities were defined to reflect real business constraints:

- A `Customer` may own multiple `OnboardingProjects`.
- An `OnboardingProject` must define one or more `Modules` and `IntakeSections`.
- An `IntakeSection` may collect multiple `Submissions`.
- A `Submission` may produce multiple `ValidationIssues` and `ReviewComments`.

&emsp;These constraints ensure that structural domain rules are clearly represented in the model.

---

## 1.2 Alignment with Project Requirements

&emsp;The model is aligned with the functional requirements of the onboarding and distributed processing system:

- Module-based configuration is represented through the relationship between `OnboardingProject` and `Module`, enabling dynamic onboarding flows.
- Collaborative section completion is structured through `SectionAssignment`, allowing responsibilities to be assigned to specific users.
- Quality control and review processes are modeled through `ValidationIssue` and `ReviewComment`, reflecting formal verification procedures.
- Asynchronous distributed processing is represented by `BulkUpload` and `ProcessingJob`, modeling the separation between submission and background execution.
- Traceability and auditability are ensured through `ActivityLogEntry`, linking domain actions to specific users.

&emsp;The presented model consolidates the conceptual architecture of the onboarding and data governance process. It establishes a coherent structural foundation while maintaining independence from technological implementation decisions, ensuring semantic clarity, structural consistency, and alignment with the system’s objectives.