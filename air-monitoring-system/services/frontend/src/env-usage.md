# Using Vite environment variables

In Vite, variables from `.env` files are available via `import.meta.env` when prefixed with `VITE_`.

Example usage in TypeScript:

```ts
const apiBase = import.meta.env.VITE_API_BASE_URL as string;
console.log('API base URL:', apiBase);
```

Make sure to create a `.env.local` (not committed) for development values.
