# Testing

## Stack

- **Vitest** — runner and assertions (`globals: true`, `jsdom` environment).
- **React Testing Library** — DOM-level component tests.
- **@testing-library/jest-dom** — matchers, registered in `src/test/setup.js`.

Configuration lives in the `test` block of `vite.config.js`:

```js
test: { globals: true, environment: 'jsdom', setupFiles: ['./src/test/setup.js'] }
```

## Commands

```bash
npm run test        # watch mode
npm run test:run    # single run (CI)
```

## Current suites

| File | Covers |
| --- | --- |
| `src/test/MetricCard.test.jsx` | Metric title/value rendering |
| `src/test/serverService.test.js` | Successful list result, not-found error path |

## Writing a new test

```jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from '../components/atoms/Button.jsx'

describe('Button', () => {
  it('fires onClick', async () => {
    let clicked = false
    render(<Button onClick={() => { clicked = true }}>Simpan</Button>)
    screen.getByRole('button', { name: 'Simpan' }).click()
    expect(clicked).toBe(true)
  })
})
```

Guidelines:

- Prefer role/name queries over test IDs.
- Test routing with `createMemoryRouter` rather than the browser router.
- Clear `localStorage` between theme-persistence tests.
- Service tests are async and rely on the small simulated latency in repositories (150–200 ms);
  keep timeouts at the Vitest default or use fake timers.

## Suggested next tests

Filtering/sorting in `ServerManagementTable`, form validation via `validateServerForm`,
theme persistence in `ThemeProvider`, and the 404 route.
