---
status: proposed
date: 2026-11-30
---

# Browser reaches the API through a same-origin proxy

## Context and Problem Statement

The web app is now an Angular single-page app instead of Next.js (see the C4
spec). [ADR 0006](0006-backend-for-frontend.md) relied on the Next.js server
as a backend for frontend. An Angular app built as static files has no server
of its own, so the browser has to reach the NestJS API somehow. How should it
do that without exposing more than needed?

## Considered Options

- Same-origin proxy: the browser calls `/api` on the address of the web app,
  and a proxy forwards the request to the API
- Browser calls the API on its own address, with CORS enabled in the API
- Keep a backend for frontend with Angular server-side rendering (Node server)

## Decision Outcome

Chosen option: "Same-origin proxy", because the browser sees only one address,
no CORS configuration is needed, and the web app stays a set of static files.

- Locally the Angular dev server forwards `/api` to `http://localhost:3333`
  (`apps/web/proxy.conf.json`).
- In a container (later) a web server such as nginx serves the static files
  and forwards `/api` in the same way.

### Consequences

- Good, because the API keeps answering only same-origin requests, so a wrong
  CORS setting cannot open it to other sites.
- Good, because the code uses relative URLs (`/api/...`) that work the same
  locally and in a container.
- Good, because no Node server is needed for the web app, which keeps the
  container small.
- Bad, because the API endpoints are public through the proxy, so input
  validation and limits in the API matter (already part of C3).
- Bad, because the dev proxy and the web server configuration must stay in
  step; the Playwright tests in C4.5 run against the proxy to catch drift.

## More Information

- Supersedes [ADR 0006](0006-backend-for-frontend.md).
- Server-side rendering was not chosen because the list is not needed for
  search engines yet, and it would bring back a Node server just for that.
