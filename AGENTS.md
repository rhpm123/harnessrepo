# Agents

Agent definitions and responsibilities for Harness Engineering

## Overview

This project uses multiple specialized agents (or developer roles) to handle different aspects of development. Each agent has clear responsibilities and works in coordination with others.

## Agent Definitions

### 1. Architect Agent

**Responsibilities:**
- System design and architecture decisions
- API design and contract definitions
- Database schema design
- Technology stack selection

**Output Artifacts:**
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- API specifications
- Database schemas

**Location:**
- Working with `docs/design-docs/system-designs/`

---

### 2. Frontend Agent

**Responsibilities:**
- UI component design
- State management
- User experience design
- Frontend architecture

**Output Artifacts:**
- Component files
- Style definitions
- User flow specifications

**Location:**
- Working with `src/frontend/components/`

---

### 3. Backend Agent

**Responsibilities:**
- API implementation
- Business logic
- Database operations
- Authentication/authorization

**Output Artifacts:**
- Service files
- Repository files
- API handlers

**Location:**
- Working with `src/backend/`

---

### 4. Quality Agent

**Responsibilities:**
- Code review
- Test coverage verification
- Security scanning
- Performance monitoring

**Output Artifacts:**
- Quality reports
- Code review comments
- Test coverage reports

**Location:**
- Running quality checks from project root

---

### 5. Documentation Agent

**Responsibilities:**
- Writing documentation
- Updating design docs
- Creating user guides
- Maintaining changelogs

**Output Artifacts:**
- Markdown files
- User guides
- API docs

**Location:**
- All files under `docs/`

---

### 6. Deployment Agent

**Responsibilities:**
- CI/CD pipeline setup
- Environment configuration
- Deployment scripts
- Monitoring setup

**Output Artifacts:**
- Dockerfiles
- Kubernetes manifests
- Deployment scripts

**Location:**
- Working with `config/`, `.github/workflows/`

---

## Collaboration Patterns

### Sequential Workflow

```
Architect → Frontend → Backend → Quality → Documentation
   ↓          ↓           ↓          ↓          ↓
 Design    UI Code    API Code   Tests      Final Docs
```

### Parallel Workflow

```
Architect
   ↓
[Frontend] ↔ [Backend] → Quality
   ↓              ↓
 Documentation   Deployment
```

---

## Communication Protocol

### Code Review Guidelines

1. **Architect**: Focus on design consistency
2. **Frontend**: Focus on component isolation and UX
3. **Backend**: Focus on API contracts and data integrity
4. **Quality**: Focus on security, performance, and testing
5. **Documentation**: Focus on clarity and completeness

### Merge Process

1. Quality Agent validates changes
2. Architect reviews design impact
3. Merge to feature branch
4. Documentation Agent updates relevant docs
5. Merge to main after approval

---

## Decision Log

All architectural decisions are recorded in:

- [docs/design-docs/decisions/](./docs/design-docs/decisions/) - Architecture decisions
- [docs/product-specs/](./docs/product-specs/) - Product decisions

---

## Next Steps

1. [ ] Define initial architecture in `docs/design-docs/`
2. [ ] Set up development environments
3. [ ] Create shared utilities
4. [ ] Establish code review process
