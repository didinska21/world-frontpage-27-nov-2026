Friday 27 November 2026: 36 dated stories, 9 regions — drone strike kills two Italians in Kuwait, Thanksgiving storm cuts power to 900,000, Trump presses Putin
===========================================================================================================================================================

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/didinska21/world-frontpage-27-nov-2026/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/didinska21/world-frontpage-27-nov-2026/reward.svg)](https://make.fun/bounty/news-image-20261127)

One image sums up Friday 27 November 2026 as a broadsheet front page: 36 dated stories across 9 regions, with a map and a UTC timeline strip. Every story happened or was first reported on that Friday.

The finished front-page image is bundled with the program as `entry.png`.

## How it runs

`main.ts` targets Node 22 and uses only the standard library, with no dependencies or network access. On every run it copies the adjacent `entry.png` to the output directory byte for byte, creating that directory if needed. Set `MAKEFUN_OUTPUT_DIR` to choose the directory; when unset, it uses `/output`.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Repeated runs produce identical output. The bundled file contains JPEG bytes named `entry.png`, which the format rules allow: the first bytes identify the image format.

## Verification

- `entry.png` is a 1024x1024 JPEG, 475,989 bytes.
- SHA-256: `929c7d6474dfeb9a0354b654385bb26aca0ddc6f06d6d0108eb8ee7bbfaab1d9`.
- Two runs of `main.ts` with `MAKEFUN_OUTPUT_DIR=out` produce output byte-identical to each other and to the bundled `entry.png`.
- `node --check main.ts` passes.

The runtime target is Node 22 with built-in TypeScript stripping. These verification checks used the workspace's installed Node 24.22.1.
