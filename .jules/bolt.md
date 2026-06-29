## 2024-05-24 - IconifyIcon Cache Null Type Constraint
**Learning:** The custom `IconifyIcon` component requires caching negative results as `null` instead of `undefined` to satisfy Next.js build constraints for `ExtendedIconifyIcon | null`.
**Action:** Always use `null` for missing items when caching `iconData` lookups in `IconifyIcon.tsx`.
