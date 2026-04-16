# Tests

Test suite for Harness Engineering

## Structure

```
tests/
├── modules/              # Module tests
│   └── core/
│       ├── auth/
│       │   ├── login.test.ts
│       │   ├── register.test.ts
│       │   └── logout.test.ts
│       ├── user/
│       │   ├── create.test.ts
│       │   ├── get.test.ts
│       │   ├── update.test.ts
│       │   └── delete.test.ts
│       └── errors/
│           └── errors.test.ts
├── integration/          # Integration tests
│   └── auth-flow.test.ts
├── e2e/                  # End-to-end tests
│   └── login-flow.test.ts
└── setup.ts              # Test setup/teardown
```

## Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- tests/modules/core/auth/login.test.ts
```

## Coverage Target

- **Minimum**: 80%
- **Ideal**: 90%
