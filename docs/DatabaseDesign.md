# Database Design

## 1. Conceptual Data Model (ERD)

### 1.1 ERD Diagram (Conceptual)

![Conceptual ERD](../assets/diagrams/erd.png)

### 1.2 Entities and Attributes (Conceptual)

Below are the entities identified for the onboarding intake domain (Equiem context), including their essential attributes and primary keys.  
**Note:** In the conceptual model, attributes focus on business meaning (no SQL data types and no foreign key fields). Relationships are represented in Section 1.3.

#### User
Represents an internal or customer-side user who manages onboarding data.
- **PK:** `id`
- Essential attributes: `name`, `email`, `role`

#### Site
Represents a customer site (portfolio/site) that groups buildings and is managed by a user.
- **PK:** `id`
- Essential attributes: `name`, `address`

#### Building
Represents a building within a site. It aggregates levels, tenants, residential units, amenities, and onboarding forms.
- **PK:** `id`
- Essential attributes: `name`, `description`, `gross_area`, `b_area`

#### Level
Represents a floor/level inside a building.
- **PK:** `id`
- Essential attributes: `number`, `name`

#### Industry
Represents an industry classification used by tenant companies.
- **PK:** `id`
- Essential attributes: `type`

#### Company
Represents a tenant company associated with a building and optionally tied to a specific level.
- **PK:** `id`
- Essential attributes: `name`, `email`, `employees`

#### Residential
Represents a residential unit (apartment) within a building and optionally tied to a level.
- **PK:** `id`
- Essential attributes: `apartment_number`

#### Amenities
Represents an amenity/space that can be configured (rates, rules, availability) during onboarding.
- **PK:** `id`
- Essential attributes: `type`, `capacity`, `description`

#### Rate
Represents pricing configuration for an amenity.
- **PK:** `id`
- Essential attributes: `hourly_rate`, `halfday_rate`, `fullday_rate`, `cleaning_fee`, `vat_percentage`

#### Extras
Represents optional add-ons associated with an amenity.
- **PK:** `id`
- Essential attributes: `name`, `price`, `required`

#### Configurations
Represents room/furniture configuration options for an amenity.
- **PK:** `id`
- Essential attributes: `room_configuration`, `furniture_setup`, `shared_facilities`

#### Availability
Represents availability and booking constraints for an amenity.
- **PK:** `id`
- Essential attributes: `start_date`, `end_date`, `available_from`, `available_to`, `min_notice_hours`, `max_notice_hours`, `min_length_minutes`, `max_length_minutes`, `preparation_time_minutes`

#### Terms
Represents terms and conditions text for an amenity.
- **PK:** `id`
- Essential attributes: `terms_conditions`

#### Permissions
Represents permission and behavior toggles for an amenity.
- **PK:** `id`
- Essential attributes: `approval_required`, `allow_visitors`, `white_label`, `different_rate`, `additional_recurring_bookings`, `is_dependent`, `own_calendar`

#### Cancellations
Represents cancellation settings/policies for an amenity.
- **PK:** `id`
- Essential attributes: `notice_required_hours`, `policy`

#### Forms (Base Entity)
Represents a generic onboarding form instance linked to a building. The specific form type is defined in `forms_name` and stored in one specialized table (1:1).
- **PK:** `id`
- Essential attributes: `forms_name`

##### Specialized Permit/Safety Forms (1:1 with Forms)
Each specialized entity stores the answers and metadata for a specific form type:
- **WorkingAtHeightForm** (Q1..Q9 boolean + comments/metadata)
- **LoneWorkingForm** (Q1..Q7 boolean + comments/metadata)
- **HotWorksForm** (Q1..Q10 boolean + comments/metadata)
- **FireAlarmIsolationForm** (Q1..Q13 boolean + comments/metadata)
- **ElectricalWorksForm** (Q1..Q8 boolean + comments/metadata)
- **ConfinedSpacesForm** (Q1..Q9 boolean + comments/metadata)
- **PermitsConfigurationQuestionsForm** (Q1..Q13 text + comments/metadata)

---

### 1.3 Relationships, Cardinality, Participation (Mandatory/Optional)

> Notation:
> - Mandatory: entity must participate in the relationship.
> - Optional: entity may participate.

- **User (1) → (0..*) Site** *(Site participation: mandatory; User participation: optional)*  
  A user may manage zero or many sites; each site must be associated with exactly one user.

- **Site (1) → (1..*) Building** *(Building participation: mandatory; Site participation: mandatory)*  
  A site has one or more buildings; each building must belong to exactly one site.

- **Building (1) → (1..*) Level** *(Level participation: mandatory; Building participation: mandatory)*  
  A building contains one or more levels; each level belongs to exactly one building.

- **Building (1) → (0..*) Forms** *(Forms participation: mandatory; Building participation: optional)*  
  A building can have multiple onboarding forms; each form belongs to exactly one building.

- **Forms (1) → (0..1) SpecializedForm (per specialized table)** *(mandatory specialization rule at business level)*  
  For each specialized form table, a Forms record maps to **zero or one** record of that specific type.  
  **Business rule:** each Forms record must correspond to **exactly one** specialized form type overall, determined by `forms_name`.  
  This “exactly one among many specialized tables” rule is enforced by application validation (and can be reinforced with DB validation/triggers if desired).

- **Building (1) → (0..*) Amenities / Company / Residential** *(child participation: mandatory; Building participation: optional)*  
  A building can have many amenities, tenant companies, and residential units; each belongs to exactly one building.

- **Level (1) → (0..*) Amenities / Company / Residential** *(child participation: optional; Level participation: optional)*  
  Amenities/companies/residential units may optionally be linked to a specific level (e.g., building-wide entities may have no level).

- **Amenities (1) → (1..1) Rate / Availability / Terms / Permissions / Cancellations** *(mandatory target model)*  
  Each amenity must have exactly one configuration record for each configuration domain.

- **Amenities (1) → (0..*) Extras / Configurations** *(optional)*  
  An amenity can have multiple extras and configuration options.

- **Industry (1) → (0..*) Company** *(Company participation: optional; Industry participation: optional)*  
  An industry can classify many companies; a company may optionally have one industry classification.

---

### 1.4 Business Rules and Constraints

1. **Unique user email:** `User.email` must be unique.
2. **Roles as enumeration:** `User.role` should be constrained (e.g., `admin`, `client`).
3. **Site ownership:** each `Site` must reference exactly one `User` (no orphan sites).
4. **Amenity configuration completeness:** each `Amenity` must have `Rate`, `Availability`, `Terms`, `Permissions`, and `Cancellations` (mandatory target model).
5. **Non-negative numeric constraints:** `capacity`, rates, fees, and `employees` must be ≥ 0.
6. **VAT range:** `vat_percentage` must be between 0 and 100.
7. **Availability consistency:** `available_from < available_to`; `start_date <= end_date`.
8. **Availability ranges:** `max_notice_hours >= min_notice_hours`; `max_length_minutes >= min_length_minutes`.
9. **Form specialization rule:** each `Forms` record must map to exactly one specialized form type based on `forms_name`.
10. **Auditability (forms):** specialized form records track `created_at` and `updated_at`.

---

## 2. Logical Data Model

### 2.1 Logical Schema Diagram

![Logical Schema](../assets/diagrams/logical_schema.png)

### 2.2 Table Definitions (PK/FK and Data Types)

> Notes:
> - UUIDs are used as PKs for uniformity and scalability.
> - Foreign keys include referential actions aligned with business impact.
> - ON UPDATE is assumed as RESTRICT/NO ACTION because UUID PKs are treated as immutable identifiers.
> - This section is aligned with the DBML logical model used to generate the logical diagram.

#### USER
- `id uuid PK`
- `name varchar`
- `email varchar UNIQUE`
- `role varchar`

#### SITE
- `id uuid PK`
- `name varchar`
- `address varchar`
- `user_id uuid NOT NULL FK -> user(id) ON DELETE RESTRICT`

#### BUILDING
- `id uuid PK`
- `site_id uuid NOT NULL FK -> site(id) ON DELETE CASCADE`
- `name varchar`
- `description text`
- `gross_area numeric CHECK (gross_area >= 0)`
- `b_area numeric CHECK (b_area >= 0)`
- `created_at timestamp`

#### LEVEL
- `id uuid PK`
- `building_id uuid NOT NULL FK -> building(id) ON DELETE CASCADE`
- `number integer`
- `name varchar`  
  > Optional improvement: unique `(building_id, number)` to avoid duplicate floor numbers within the same building.

#### INDUSTRY
- `id uuid PK`
- `type varchar`

#### COMPANY
- `id uuid PK`
- `name varchar`
- `email varchar`
- `industry_id uuid FK -> industry(id) ON DELETE SET NULL`
- `building_id uuid NOT NULL FK -> building(id) ON DELETE CASCADE`
- `level_id uuid FK -> level(id) ON DELETE SET NULL`
- `employees integer CHECK (employees >= 0)`

#### RESIDENTIAL
- `id uuid PK`
- `building_id uuid NOT NULL FK -> building(id) ON DELETE CASCADE`
- `level_id uuid FK -> level(id) ON DELETE SET NULL`
- `apartment_number varchar`

#### AMENITIES
- `id uuid PK`
- `building_id uuid NOT NULL FK -> building(id) ON DELETE CASCADE`
- `level_id uuid FK -> level(id) ON DELETE SET NULL`
- `type varchar`
- `capacity integer CHECK (capacity >= 0)`
- `description text`

#### RATE (1:1 with AMENITIES)
- `id uuid PK`
- `amenity_id uuid NOT NULL UNIQUE FK -> amenities(id) ON DELETE CASCADE`
- `hourly_rate numeric CHECK (hourly_rate >= 0)`
- `halfday_rate numeric CHECK (halfday_rate >= 0)`
- `fullday_rate numeric CHECK (fullday_rate >= 0)`
- `cleaning_fee numeric CHECK (cleaning_fee >= 0)`
- `vat_percentage numeric CHECK (vat_percentage >= 0 AND vat_percentage <= 100)`

#### EXTRAS (1:N with AMENITIES)
- `id uuid PK`
- `amenity_id uuid NOT NULL FK -> amenities(id) ON DELETE CASCADE`
- `name varchar`
- `price numeric CHECK (price >= 0)`
- `required boolean`

#### CONFIGURATIONS (1:N with AMENITIES)
- `id uuid PK`
- `amenity_id uuid NOT NULL FK -> amenities(id) ON DELETE CASCADE`
- `room_configuration varchar`
- `furniture_setup varchar`
- `shared_facilities boolean`

#### AVAILABILITY (1:1 with AMENITIES)
- `id uuid PK`
- `amenity_id uuid NOT NULL UNIQUE FK -> amenities(id) ON DELETE CASCADE`
- `start_date date`
- `end_date date`
- `preparation_time_minutes integer CHECK (preparation_time_minutes >= 0)`
- `min_notice_hours integer CHECK (min_notice_hours >= 0)`
- `max_notice_hours integer CHECK (max_notice_hours >= 0 AND max_notice_hours >= min_notice_hours)`
- `available_from time`
- `available_to time`
- `min_length_minutes integer CHECK (min_length_minutes >= 0)`
- `max_length_minutes integer CHECK (max_length_minutes >= 0 AND max_length_minutes >= min_length_minutes)`

#### TERMS (1:1 with AMENITIES)
- `id uuid PK`
- `amenity_id uuid NOT NULL UNIQUE FK -> amenities(id) ON DELETE CASCADE`
- `terms_conditions text`

#### PERMISSIONS (1:1 with AMENITIES)
- `id uuid PK`
- `amenity_id uuid NOT NULL UNIQUE FK -> amenities(id) ON DELETE CASCADE`
- `approval_required boolean`
- `allow_visitors boolean`
- `white_label boolean`
- `different_rate boolean`
- `additional_recurring_bookings boolean`
- `is_dependent boolean`
- `own_calendar boolean`

#### CANCELLATIONS (1:1 with AMENITIES)
- `id uuid PK`
- `amenity_id uuid NOT NULL UNIQUE FK -> amenities(id) ON DELETE CASCADE`
- `notice_required_hours integer CHECK (notice_required_hours >= 0)`
- `policy text`

#### FORMS (base)
- `id uuid PK`
- `building_id uuid NOT NULL FK -> building(id) ON DELETE CASCADE`
- `forms_name varchar`

#### SPECIALIZED FORMS (pattern)
Each specialized form table enforces a **1:1** relation with `FORMS`:
- `id uuid PK`
- `forms_id uuid NOT NULL UNIQUE FK -> forms(id) ON DELETE CASCADE`
- `q1..qN` (boolean or text, depending on the form)
- `comments text`
- `created_at timestamp`
- `updated_at timestamp`

Specialized tables:
- `WorkingAtHeightForm` (q1..q9 boolean)
- `LoneWorkingForm` (q1..q7 boolean)
- `HotWorksForm` (q1..q10 boolean)
- `FireAlarmIsolationForm` (q1..q13 boolean)
- `ElectricalWorksForm` (q1..q8 boolean)
- `ConfinedSpacesForm` (q1..q9 boolean)
- `PermitsConfigurationQuestionsForm` (q1..q13 text)

---

### 2.3 Normalization (3NF) Decisions

- **1NF:** All attributes are atomic (no multi-valued columns).
- **2NF:** Single-column UUID PKs ensure all non-key attributes depend on the whole key.
- **3NF:** No transitive dependencies:
  - Amenity configuration domains (Rate, Availability, Terms, Permissions, Cancellations) are separated to avoid redundancy and null-heavy tables.
  - `Industry` is separated from `Company` to avoid repeating industry strings across many companies.
  - Forms are modeled with a base `Forms` table plus specialized tables to avoid a single huge table with many nullable columns.

---

### 2.4 Referential Integrity and Delete/Update Rules (Rationale)

- **ON DELETE CASCADE** (dependent data):
  - `Building` depends on `Site`
  - `Level`, `Amenities`, `Forms` depend on `Building`
  - Amenity sub-config tables depend on `Amenities`
  - Specialized form tables depend on `Forms`

- **ON DELETE SET NULL** (optional relationships with historical value):
  - `Company.level_id`, `Residential.level_id`, `Amenities.level_id`
  - `Company.industry_id`

- **ON DELETE RESTRICT** (ownership/traceability):
  - `Site.user_id`

- **ON UPDATE RESTRICT / NO ACTION:**
  - Primary keys are UUIDs and treated as immutable identifiers.

---

### 2.5 Traceability (Conceptual → Logical)

- Each conceptual entity maps to a table of the same name (e.g., `User`, `Site`, `Building`).
- Each conceptual relationship is implemented using foreign keys:
  - `Site.user_id` implements User→Site
  - `Building.site_id` implements Site→Building
  - `Level.building_id` implements Building→Level
  - `Amenities.building_id/level_id` implements Building/Level→Amenities
- 1:1 relationships are enforced using UNIQUE foreign keys:
  - `Rate.amenity_id`, `Availability.amenity_id`, `Terms.amenity_id`, `Permissions.amenity_id`, `Cancellations.amenity_id`
- Forms specialization:
  - `Forms` is the base table and each specialized table contains a UNIQUE FK `forms_id` to enforce 1:1 per form instance.
  - The rule “exactly one specialized table per form” is guaranteed by application validation (and can be reinforced with DB validation/triggers if desired).