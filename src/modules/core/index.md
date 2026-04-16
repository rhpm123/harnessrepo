# Core Module

Core module containing fundamental business logic and services.

## Responsibilities

- User authentication
- Session management
- User CRUD operations
- Error handling

## Structure

```
src/modules/core/
├── auth/           # Authentication logic
│   ├── login.ts
│   ├── register.ts
│   └── logout.ts
├── user/           # User operations
│   ├── index.ts
│   ├── get.ts
│   ├── create.ts
│   ├── update.ts
│   └── delete.ts
├── session/        # Session management
│   ├── store.ts
│   ├── validate.ts
│   └── expire.ts
└── errors/         # Error types
    ├── UnauthorizedError.ts
    └── SessionExpiredError.ts
```

## Usage

```typescript
import { authenticate } from './auth/login'
import { createUser } from './user/create'

const result = await authenticate(email, password)
const user = await createUser({ name, email })
```

## Tests

Located in `tests/modules/core/`

---

## Next Steps

1. [ ] Create auth module
2. [ ] Create user module
3. [ ] Create session module
4. [ ] Write unit tests
