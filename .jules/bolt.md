## 2025-04-20 - Memoizing Iconify Lookups
**Learning:** The custom `IconifyIcon` wrapper iterates over a large dictionary of icon sets on every render for prefix-less or unknown prefix icons. Since React components re-render often, this array iteration causes repeated CPU overhead for static UI elements.
**Action:** Always verify if global utility functions called during render (like string formatting or lookup utilities) can be safely memoized using an unbounded `Map` to offload work from the main thread.
