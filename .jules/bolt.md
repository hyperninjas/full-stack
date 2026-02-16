## 2024-03-22 - [Static Icon Imports Anti-Pattern]
**Learning:** Statically importing entire icon sets (e.g. `import { icons as materialIcons } from "@iconify-json/material-symbols"`) bundles MEGABYTES of unused JSON data into the client bundle, causing massive performance degradation.
**Action:** Always verify icon usage in Next.js/React apps. Prefer `@iconify/react` with string-based icon names (e.g. "mdi:home") which fetches icons on demand, or use a bundler plugin to tree-shake.
