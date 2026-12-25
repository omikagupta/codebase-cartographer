# Codebase Cartographer

A codebase-exploration workspace for inspecting dependency relationships, understanding change impact and reviewing source before modifying it.

## Public browser workspace

Redesigned for Omika Gupta’s portfolio with a limestone, olive, charcoal and copper interface. Open a local folder or the bundled sample. Explore source dependencies, search paths and contents, inspect source, trace reverse dependencies, draft a review checklist and match stack traces. Local files never leave the browser; analysis is deterministic and no code executes.

| Public demo | Imported local stack |
| --- | --- |
| cartographer-demo/ — HTML, CSS, JavaScript | frontend/ — Next.js, React, TypeScript |
| Heuristic JS/TS/Python import resolution | backend/ — FastAPI, AST, Tree-sitter, Neo4j |
| No API, accounts or model calls | Local indexing, graph queries and optional models |
| 150 files, 128 KiB/file, 3 MiB total | Requires local services and credentials |

The public demo is not a compiler, full security audit, live AI model or remote scanning service.

## Run the browser workspace

    cd cartographer-demo
    npm test
    npm run build
    python -m http.server 3000 --bind 127.0.0.1 --directory dist

Deploy the cartographer-demo root to Vercel using its configuration. No secrets required. See the [deployment guide](docs/engineering/DEPLOYMENT.md).

## Run the local full stack

Copy .env.example to .env and configure a local Neo4j password and allowed repository roots. Run docker compose up --build. The imported local runtime is not approved for public multi-user access.

## Provenance and contributions

This independent repository is an adaptation of an existing project, imported with permission reported by Omika Gupta. The upstream source snapshot was identified by tree fa0926f8e8bec726fb16db32840813b90b3ea9da. No upstream license file was present; no license is asserted on the original author's behalf. No claim is made to original authorship of the imported local stack.

Adaptation work: independently implemented browser workspace, bounded local file ingestion, dependency analysis and impact trace, responsive visual redesign, tests, deployment boundary, documentation and accessibility revisions. The adaptation was developed with AI assistance.


## Multi-page public workspace

Public routes: `/`, `/map/`, `/review/`, `/report/`, `/guide/`. Optional tab retention keeps selected source in session storage across navigation; disable it or load the sample to clear. Report export contains dependency metadata, not file contents.
