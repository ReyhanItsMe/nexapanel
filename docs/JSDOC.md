# JSDoc Conventions

Every exported component, hook, service, repository and utility carries a JSDoc block. Types are
standard JSDoc — no TypeScript syntax — so the codebase stays `.js`/`.jsx`.

## Component

```jsx
/**
 * Displays a server resource usage indicator.
 *
 * @param {Object} props
 * @param {number} props.value - Current resource usage percentage (0–100).
 * @param {'cpu'|'ram'|'storage'} props.resource - Resource category.
 * @param {string} [props.label] - Optional accessible label.
 * @returns {import('react').ReactElement}
 *
 * @example
 * <ServerResourceBar value={72} resource="cpu" />
 */
```

Components that take no props are documented with the return type only:

```jsx
/**
 * Aggregated server status list with CPU usage per server.
 * @returns {import('react').ReactElement}
 */
```

## Hooks

```js
/**
 * Fetches the server collection once on mount.
 * @returns {{servers: Array, loading: boolean, error: string|null}}
 */
export function useServers(){ … }
```

## Services and repositories

```js
/**
 * @param {string} id
 * @returns {Promise<{success: boolean, data: Object|null, error?: string}>}
 */
async getServer(id){ … }
```

## Shared typedefs

`src/types/jsdoc/typedefs.js` declares `Server`, `Activity` and `ApiResult`. Reference them with an
import expression:

```js
/** @type {import('../types/jsdoc/typedefs').Server[]} */
```

## Validation

ESLint runs with the recommended JavaScript, React and React Hooks rule sets
(`.eslintrc.cjs`). JSDoc blocks are treated as documentation rather than a lint-enforced contract;
`eslint-plugin-jsdoc` is available in `devDependencies` if you want to enable `jsdoc/require-param`
style rules. Intentional relaxations:

- `react/prop-types` is disabled — prop shapes are described in JSDoc instead of runtime validators.
- `react/react-in-jsx-scope` is disabled (React 17+ automatic JSX runtime).
- `no-unused-vars` is set to `warn` so partially used placeholder imports never block a build.

Run `npm run lint` to check the current state (0 errors).
