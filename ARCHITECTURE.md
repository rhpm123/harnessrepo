# Architecture

System Architecture for Harness Engineering - Vibe Coding

## Overview

This project follows the Harness Engineering methodology, emphasizing:
- **Extreme Modularity**: Each file < 1000 lines, single responsibility
- **Progressive Construction**: Build, validate, merge iteratively
- **Knowledge Repository**: Documentation as code
- **Quality Gates**: Every change validated before merge

## Project Structure

```
harness-engineering/
├── ARCHITECTURE.md          # System architecture
├── AGENTS.md                # Agent definitions & responsibilities
├── PRODUCT_SENSE.md         # Product priorities & decisions
├── DESIGN.md                # Design system & guidelines
├── FRONTEND.md              # Frontend specifications
├── PLANS.md                 # Execution plans
├── QUALITY_SCORE.md         # Quality metrics & scoring
├── RELIABILITY.md           # Reliability standards
├── SECURITY.md              # Security guidelines
├── README.md                # Project overview
├── docs/                    # Documentation repository
│   ├── design-docs/         # Design documentation
│   ├── exec-plans/          # Execution plans
│   ├── generated/           # Auto-generated docs
│   ├── product-specs/       # Product specifications
│   └── references/          # Reference materials
├── src/                     # Source code
│   ├── modules/             # Modular components
│   └── ...
├── tests/                   # Test suites
└── config/                  # Configuration files
```

## Core Principles

### 1. Modular Design
- **Single File = Single Concern**: Each file does one thing well
- **< 1000 Lines**: Maximum file size for maintainability
- **Clear Boundaries**: Well-defined interfaces between modules

### 2. Progressive Enhancement
- **Small Steps**: Incremental changes, validated each step
- **Test First**: Write tests before implementation
- **Document First**: Document intent before coding

### 3. Knowledge-Driven
- **Docs as Code**: Documentation is part of the codebase
- **Decisions Recorded**: All architectural decisions documented
- **Context Preserved**: Future developers (including future you) understand the system

## File Organization Strategy

### Small Files Strategy
```
├── core/                  # Core modules
│   ├── auth.ts           # Authentication logic
│   ├── session.ts        # Session management
│   └── user.ts           # User operations
├── features/              # Feature modules
│   ├── onboarding/       # User onboarding flow
│   └── ...
└── utils/                 # Utility functions
```

### Documentation Strategy
```
docs/
├── design-docs/           # Design decisions
│   ├── component-specs/
│   └── system-designs/
├── exec-plans/            # Execution plans
│   ├── active/            # Current WIP plans
│   ├── completed/         # Finished plans
│   └── tech-debt-tracker.md
└── product-specs/         # Product specifications
```

## Validation Workflow

For every change:

1. **Plan** → Create execution plan in `docs/exec-plans/active/`
2. **Document** → Write design docs in `docs/design-docs/`
3. **Implement** → Code in small, focused files
4. **Test** → Write comprehensive tests
5. **Validate** → Run quality checks
6. **Merge** → Merge to main, archive in `exec-plans/completed/`

## Quality Standards

- **Code Quality**: All code must pass linting and type checking
- **Test Coverage**: ≥ 80% for critical paths
- **Documentation**: Every file has header comments
- **Security**: Follow SECURITY.md guidelines

## Next Steps

1. Complete README.md
2. Set up initial config files
3. Create first module skeleton
4. Write foundation tests
