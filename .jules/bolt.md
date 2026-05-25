
## 2024-05-25 - Iconify Object Lookup Memoization
**Learning:** In the client application, the `IconifyIcon` wrapper component dynamically searches through massive JSON objects (`@iconify-json/*`) inside `getIconData()` for every rendered icon if caching is not implemented. Because the app uses icons heavily in layouts and UI components, omitting an upfront string-to-data cache causes repeated $O(N)$ lookup costs over thousands of keys that synchronously block the main thread.
**Action:** Always verify that high-frequency UI components, especially those decoding layout icons from massive dictionaries, memoize their lookup results using an $O(1)$ structure (like a `Map`) to prevent severe cascading render delays.
