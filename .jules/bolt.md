## 2024-04-06 - O(N) Icon Lookup Bottleneck
**Learning:** The custom `IconifyIcon` wrapper iterates through all imported static icon sets for prefix-less icons on EVERY render of an icon. With hundreds of icons rendered on a page, this O(N) lookup (where N is the number of icon sets multiplied by their size) becomes a significant main-thread blocker during render.
**Action:** Always cache/memoize the results of expensive, pure lookup functions that are called frequently during React renders, especially when dealing with large datasets like icon packs.
