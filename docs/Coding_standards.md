# Coding Standards
Stack: TypeScript + Node.js + TypeORM + React (Next.js)

This document establishes mandatory rules to keep the code consistent, readable, and professional.
All rules must be verifiable during code review.

## Purpose

These standards exist to:
- Ensure readability
- Reduce onboarding time
- Minimize bugs
- Improve maintainability
- Enable predictable code reviews

---

## 1. Naming Conventions

**Why it matters:** Consistent naming reduces cognitive load, allowing developers to understand what a variable or function does without reading its implementation.

### 1.1 Variables

1. Variables must use **camelCase**.

**Correct:**
```ts
const totalPrice = 100;
```

**Incorrect:** 
```ts
const totalprice = 100;
```

2. **Boolean variables must start with: is, has, can, should.**

**Correct:**
```ts
const isAdmin = true;
const hasAccess = false;
```

**Incorrect:**

```ts
const Admin = true;
const Access = false;
```

3. Variable names must be descriptive and avoid abbreviations.

Example:

```ts
// Correct
const userRegistrationDate = new Date();

// Incorrect
const urd = new Date();
```

### 1.2 Functions

1. Functions must use **camelCase**.

**Correct:**

```ts
function calculateTotal(items: Item[]): number { ... }
```

**Incorrect:**

```ts
function CalculateTotal(items) { ... }
```
### 1.3 Classes

Classes must use **PascalCase**.

**Correct:**

```ts
class OrderService {}
class UserRepository {}
```
**Incorrect:**

```ts
class orderService {}
class userrepository {}
```

**This also applies to:**
- Interfaces
- Types
- React Components
- TypeORM Entities

### 1.4 Files

For **React Components**, use ```PascalCase.tsx```

- Example: ```UserCard.tsx```


For **Hooks**, use: ```useXxx.ts```

- Example: ```useAuth.ts```


For **Services / Utils**, use ```camelCase.ts```

- Example: ```orderService.ts```


For **Next.js Routes**, use ```Folders in kebab-case:```

- Example: ```app/user-settings/page.tsx```


For **TypeORM Entities**, use ```PascalCase.ts```

- Example: 
```User.ts```

## Code formatting

**Why it matters:** Automated and strict formatting prevents arguments during code reviews over style choices and maintains a unified codebase.

Prettier must be configured and enforced across the project.

### Identation:
2 spaces (no tabs).

### Line Length
Maximum line length: 100 characters.

### Quotes
Use single quotes ```'```.

**Correct:**

```ts
const role = 'admin';
```

**Incorrect:**

```ts
const role = "admin";
```
### Braces placement

Braces must always be used, even for single-line conditionals.

```ts
// Always use braces
if (condition) {
  doSomething();
}
```



### Semicolons

Semicolons are mandatory

## Comments and Documentation

1. When to Comment

- Focus on intent and rationale (the "why") rather than implementation details (the "what").

**Correct:**

```ts
// Prevent duplicate processing because gateway may resend webhook
if (alreadyProcessed) return;
```

**Incorrect:**
```ts
// check if already processed
if (alreadyProcessed) return;
```

2. JSDoc

- Public methods within service layers must include a descriptive summary.

**Correct:**
```ts
/**
 * Creates a new order and returns its ID.
 * Throws if cart is empty.
 */
async function createOrder(input: CreateOrderInput): Promise<string> { ... }
```

**Incorrect:**
```ts
async function createOrder(input: CreateOrderInput): Promise<string> { ... }
```

## File Organization

### Import Order:
1. Node built-ins
2. Third-party packages
3. Internal modules

**Correct:**
```ts
import path from 'path';
import { z } from 'zod';
import { OrderService } from '@/services/orderService';
```

### File Structure Order
1. Imports
2. Constants
3. Types/Interfaces
4. Main implementation
5. Exports

## TypeScript Best Practices

**Why it matters:** Strict typing catches errors at compile-time rather than runtime, which is critical for a data-heavy application like Compass.

### Strict Mode

"strict": true in tsconfig.json is mandatory.

### Avoid ```Any```

Never use `any` without explicit justification.

**Correct:**

```ts
function parse(input: unknown): string {
  if (typeof input !== 'string') throw new Error('Expected string');
  return input;
}
```
**Incorrect:**
```ts
function parse(input: any) {
  return input;
}
```

### Null and Undefined Handling

Always handle null and undefined values explicitly

**Correct:**

```ts
if (!user) {
  throw new Error('User not found');
}
```

**Incorrect:**

```ts
return user!.email;
```

The use of the non-null assertion operator (!) should be avoided.

### Error Handling

Error suppression (swallowing errors) is strictly prohibited. All caught exceptions must be appropriately handled, logged, or re-thrown.

**Correct:**

```ts
try {
  await repo.save(entity);
} catch (error) {
  throw new Error('Failed to save entity');
}
```
**Incorrect:**

```ts
try {
  await repo.save(entity);
} catch {}
```

## Back-end Rules (Node + TypeORM)

### Entities
1. Only data and simple validations
2. No complex business rules inside the entities

### Migrations
Every schema change must include a migration

Name format:
```YYYYMMDDHHMM-description.ts```

Example:
```202602241430-add-user-table.ts```

### Input Validation

All HTTP inputs must be validated. Never trust `req.body` directly.

## Frontend Rules (React + Next.js)

### Props Must Be Typed

```ts
type UserCardProps = { name: string };

export function UserCard({ name }: UserCardProps) {
  return <div>{name}</div>;
}
```
### Hooks

Should start with "use". Do not create side effects outside of useEffect or event handlers.

### State Management

Avoid duplicated state.

Always derive data when possible.

Avoid heavy logic inside components.

## Version Control

### Branch Naming

**Correct:**

```
feature/<short-description>
fix/<short-description>
chore/<short-description>
docs/<short-description>
```

**Example:**

```
feature/user-login
fix/order-null-total
```

### Commit Messages (Conventional Commits)

**Required format:**
````
<type>(optional-scope): <summary>
````

Allowed types:
- feat
- fix
- docs
- test
- refactor
- chore

**Correct:**
````
feat(auth): add login endpoint
fix(order): handle empty cart
docs: update coding standards
````
**Incorrect:**
```
update
fix stuff
changes
```
