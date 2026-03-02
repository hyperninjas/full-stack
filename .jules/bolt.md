## 2024-03-02 - Iconify Bundle Bloat
**Learning:** Found that `@iconify-json/*` datasets are being fully imported into `client/src/components/base/IconifyIcon.tsx` and used via `getIconData`. Since these are large JSON files and imported statically, this prevents tree-shaking and bloats the bundle with thousands of unused icons. This is contrary to best practices for Iconify.
**Action:** The user prompt states: "To prevent bundle bloat in client, use @iconify/react with icon strings for on-demand fetching instead of statically importing @iconify-json datasets." I should modify `IconifyIcon.tsx` to just pass the `icon` string directly to the `@iconify/react` `Icon` component, which fetches on demand, instead of statically loading the JSON.

## 2024-03-02 - Next.js Build Requirements
**Learning:** Found that `next build` fails in `client` because the `src/api/generated` directory is missing. This requires running `pnpm --filter client openapi` to generate API files before building.
**Action:** Always ensure the API generated files exist before running build commands in `client`.
