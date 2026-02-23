## 2024-05-23 - Massive Bundle Bloat from Iconify JSON Imports
**Learning:** Directly importing entire `@iconify-json/*` datasets into a React component causes massive bundle bloat (e.g., 9MB -> 1.3MB reduction).
**Action:** Always prefer `@iconify/react`'s on-demand fetching or use a bundler plugin that treeshakes icons properly, rather than importing full JSON datasets manually.
