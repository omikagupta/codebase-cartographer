# Deployment guide

## Public Vercel demo

Repository: omikagupta/codebase-cartographer. Root directory: cartographer-demo. Framework: Other. Build: npm test && npm run build. Output: dist. The static site has no runtime backend, credentials or external network calls. Do not set API tokens.

## Local full stack only

Copy .env.example to .env and set NEO4J_PASSWORD, explicit ALLOWED_REPO_ROOTS and a local API_TOKEN. Run docker compose up --build. Services default to 127.0.0.1 (frontend :5173, backend :8000, Neo4j :7474). Use the original local workspace with trusted local repositories. Keep secrets out of browser bundles and Git. The local app is not approved for shared public access.

The full-stack application requires persistent services, authentication and tenant isolation review, input containment, resource caps, secret filtering and deployment testing before any production backend release. Vercel serves only the independent browser demo.
