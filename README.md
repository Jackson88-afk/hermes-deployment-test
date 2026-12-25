# SpellingBeast v2.3

SpellingBeast is a bilingual spelling-practice app for children. The browser app lives in `code/`; the Node.js API server, Neon persistence, migrations, and Render configuration are at the repository root.

- Setup and environment requirements: [`code/README.md`](code/README.md)
- Product specification: [`docs/spec_spelling_v2.3.md`](docs/spec_spelling_v2.3.md)
- Run unit tests: `npm ci --include=dev && npm test`
- Render deployment contract: [`render.yaml`](render.yaml)

The legacy GitHub Pages root redirects to `code/?local=1` for browser-local practice; the Node/Render service serves the app at `/` with the configured API.

**Deployment note:** the Render build command runs `npm run migrate` against the configured Neon database. Verify the service's environment points to the intended database before deploying. No remote migration is run by this PR.
