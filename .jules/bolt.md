## 2026-04-13 - [Memoize Custom IconifyIcon Component]
**Learning:** The custom `IconifyIcon` component () manually iterates over 11 imported icon sets for prefix-less icons using `getIconData` on every single render. This is extremely expensive given how often icons are rendered in the layout.
**Action:** Implemented a simple in-memory cache dictionary (`iconCache`) outside the component to store positive AND negative lookup results, reducing an (N)$ lookup to (1)$ after the first render.
## 2026-04-13 - [Memoize Custom IconifyIcon Component]
**Learning:** The custom IconifyIcon component manually iterates over 11 imported icon sets for prefix-less icons using getIconData on every single render. This is extremely expensive given how often icons are rendered in the layout.
**Action:** Implemented a simple in-memory cache dictionary (iconCache) outside the component to store positive AND negative lookup results, reducing an O(N) lookup to O(1) after the first render.
