import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * The workflow is a guard, not a deliverable.
 *
 * `pnpm run verify` (typecheck + lint + test + build) passed locally, but the CI
 * workflow only ran `format:check` and `build` — so the 623 unit tests and the
 * linter gated nothing on a pull request. These assertions keep the workflow
 * from losing a gate again.
 */
// `import.meta.url` is an http URL under the happy-dom environment, so the
// workflow is resolved from the project root (vitest's cwd) instead.
const workflow = readFileSync(resolve(process.cwd(), '.github/workflows/ci.yml'), 'utf8')

describe('CI workflow gates', () => {
  it('runs the unit test suite', () => {
    expect(workflow).toMatch(/pnpm run test\b/)
  })

  it('runs the linter', () => {
    expect(workflow).toMatch(/pnpm run lint\b/)
  })

  it('still installs from the committed lockfile only', () => {
    expect(workflow).toMatch(/pnpm install --frozen-lockfile/)
  })

  it('still builds the production bundle', () => {
    expect(workflow).toMatch(/pnpm run build\b/)
  })
})
