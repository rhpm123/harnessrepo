# Branch and PR Rules

## Branch naming
- `feature/<short-name>` - new capability
- `fix/<short-name>` - defect fix
- `chore/<short-name>` - maintenance and tooling
- `docs/<short-name>` - documentation-only work

## Required workflow
1. Create or update an execution plan in `docs/exec-plans/active/`
2. Implement in small, focused files
3. Add or update tests in the same branch
4. Update relevant docs in the same branch
5. Open PR with validation evidence

## PR minimum bar
- CI green (`harness-check`)
- Docs updated when behavior changes
- Tests added or existing tests updated
- Risks and rollback noted in PR template

## Merge policy
- Prefer squash merge for feature work
- Keep PR scope narrow enough to review in one sitting
- Do not merge red CI unless explicitly accepted as temporary debt
