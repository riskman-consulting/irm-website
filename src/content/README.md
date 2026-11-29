# `src/content`: page copy and data

Text, lists and image references for each page, kept separate from components, so content can change without touching UI code (and can later move to a CMS).

```
content/
├── home.ts
├── irm-engage.ts
├── riskman-grc.ts
└── ...           # one file per page, added as each design snip is built
```

## Rules

- Plain typed data only: no React components, no secrets, no imports from `@/client` or `@/server`.
