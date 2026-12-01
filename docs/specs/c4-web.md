# C4 Web

Status: draft, 2026-11-12

## Goal

Show the municipalities from the C3 API in an Angular web app: a list with
search, canton filter, sorting by name or electricity price and pages, in
German and English, accessible, and tested with Vitest, MSW, Playwright and
axe. The layout already leaves room for the weighting and match score of C5.

## Scope

- Angular replaces the Next.js app in `apps/web`. Standalone components,
  signals and `httpResource`. RxJS is only used where Angular itself needs
  it (C7 decides where RxJS is used on purpose).
- The browser reaches the API under the same origin, path `/api`. Locally the
  Angular dev server proxies `/api` to `http://localhost:3333`. In a container
  (later, see "Out of scope") a web server does the same. No CORS.
  New ADR 0011 "Browser reaches the API through a same-origin proxy"
  supersedes ADR 0006. The CORS line in the C3 spec is updated.
- New API endpoint `GET /api/cantons` (step C3.2b, details below).
- One page at `/` with the list (details below). The state of the list is in
  the URL, so links can be shared and the back button works.
- German and English with `@angular/localize`: two builds, served under
  `/de/` and `/en/`. The language switch opens the same list (same query
  parameters) in the other language. Canton names are the official BFS names
  in both languages.
- Design from the chosen Claude Design draft (variant A, "round, bright"),
  rebuilt by hand, not copied:
  - Colours as CSS custom properties (design tokens), see "Design tokens".
  - Fonts Bricolage Grotesque (headings) and Figtree (text, numbers),
    self-hosted from npm packages (`@fontsource-variable/...`), never loaded
    from Google servers.
  - Illustrations (mountains, lake, train) as inline SVG for the empty and
    error states and the footer.
  - Short fade-in animations; none when the user prefers reduced motion.
- Accessibility: WCAG 2.2 AA (details under "Rules").
- Tests:
  - Unit and component tests with Vitest and Angular Testing Library
    (`nx test web`), API calls mocked with MSW.
  - Browser tests with Playwright against the dev server with the API mocked
    by MSW, including an axe check of each state (`nx e2e web-e2e`, in CI).
- CI checks `web` like the other projects (lint, typecheck, test, build) and
  runs the Playwright tests.
- Architecture diagram (LikeC4): the web container is Angular and reaches the
  API through the proxy.

## Endpoint `GET /api/cantons` (C3.2b)

No query parameters; unknown parameters return 400 like the municipalities
endpoint.

```json
[
  { "abbreviation": "AG", "name": "Aargau" },
  { "abbreviation": "AI", "name": "Appenzell Innerrhoden" }
]
```

- All 26 cantons from the table `canton`, sorted by name with
  `COLLATE "de-CH-x-icu"` (same as the municipality names).
- Tests like C3.2: unit test for the mapping, e2e test with Testcontainers.

## The list page

### URL query parameters

| Parameter | Values                              | Default     |
| --------- | ----------------------------------- | ----------- |
| `q`       | search text, at most 100 characters | none        |
| `canton`  | canton abbreviation, e.g. `ZH`      | all cantons |
| `sort`    | `name`, `price`                     | `name`      |
| `order`   | `asc`, `desc`                       | `asc`       |
| `page`    | 1 or more                           | 1           |

The page sends `limit=50` and `offset=(page - 1) * 50` to the API.

### Rules

- Search starts 300 ms after the last keystroke. Leading and trailing spaces
  are ignored; an empty field means no search.
- Changing the search, the canton or the sort goes back to page 1.
- Invalid values in the URL (e.g. `page=abc`, `sort=foo`) fall back to the
  default, without an error message. A page after the last page shows the
  last page.
- Default values are not written into the URL (`/` instead of
  `/?sort=name&order=asc&page=1`).
- Clicking a sortable column header sorts by it ascending; clicking it again
  switches the direction.
- The price is shown with two decimals in Rp./kWh (`27.84`). With several
  grid operators it gets the hint "Ø, mehrere Netzbetreiber" /
  "Ø, several grid operators". Without a price the cell says
  "keine Angabe" / "not available".
- The result line shows the number of matches and the tariff year, e.g.
  "2110 Gemeinden · Strompreise 2027"; with a filter "12 von 2110 Gemeinden".
- Pages: "Zurück", "Seite 3 von 43", "Weiter"; "Zurück" is disabled on page 1,
  "Weiter" on the last page.
- States:
  - Loading: placeholder rows on the first load; on later loads the old rows
    stay visible with a loading indicator.
  - No matches: illustration, "Keine Gemeinde gefunden", a hint to change the
    search and a button that resets search and canton.
  - Error (network error or status 5xx): illustration, "Die Gemeindedaten
    sind gerade nicht erreichbar. Versuch es gleich nochmal." and a button
    "Erneut versuchen" that repeats the request.
- Layout: filters in a sidebar on the left, results on the right. Below
  640 px the filters are behind a "Filter" button (`aria-expanded`), the rows
  become cards and sorting is offered as two buttons.
- Accessibility:
  - Text contrast at least 4.5:1, borders of inputs and buttons at least 3:1.
  - Visible focus ring on every interactive element (3 px, accent colour).
  - Every input has a visible label. The table uses `<table>` with
    `<th scope="col">` and `aria-sort` on the sorted column.
  - The result line is a polite live region, so screen readers hear the new
    number of matches.
  - Click targets at least 24 × 24 px. Everything works with the keyboard.

### Design tokens

From variant A; `line-strong` is darker than in the draft (3.88:1 instead of
1.62:1 on white).

| Token         | Value     | Use                                 |
| ------------- | --------- | ----------------------------------- |
| `bg`          | `#f5f4fa` | page background                     |
| `surface`     | `#ffffff` | cards, table                        |
| `surface-2`   | `#f1eff9` | table header                        |
| `ink`         | `#1c1a2b` | text                                |
| `muted`       | `#5b576f` | secondary text                      |
| `line`        | `#e5e2f0` | dividers (decoration only)          |
| `line-strong` | `#847d9f` | borders of inputs and buttons       |
| `accent`      | `#5b3ef2` | buttons, focus ring, sort indicator |
| `accent-text` | `#4a2edc` | accent as text colour               |
| `accent-soft` | `#ece8ff` | light accent background             |

Radius 20 px for cards, 14 px for inputs, fully round buttons.

## Out of scope

- Web container image and the web server in Docker Compose. The milestone
  "MVP runs locally with one command" follows after C3.4 (API image).
- Types generated from `openapi.json` (after C3.3). Until then the response
  types are written by hand in the web app.
- Weighting, match score and "Warum diese Note?" (C5). The sidebar is built
  so these can be added above the search.
- Map (C4b), detail page, favourites (C8), dark mode and a component library
  with Storybook (C6).
- Server-side rendering.

## Steps

One pull request per step.

- C3.2b Cantons endpoint `GET /api/cantons` with unit and e2e tests.
- C4.1 Foundation: remove Next.js, create the Angular app in `apps/web` with
  Nx, proxy config, design tokens and self-hosted fonts, CI, ADR 0011, C3 spec
  CORS line, LikeC4 update.
- C4.2 Data: API service with `httpResource`, table with name, canton and
  price, loading and error state, MSW in the component tests.
- C4.3 Interaction: search, canton filter, sorting, pages, URL state, empty
  state, mobile layout.
- C4.4 Languages: `@angular/localize`, German and English, language switch.
- C4.5 Browser tests: Playwright with MSW and axe in CI, end-to-end check,
  spec status "done".

## Acceptance criteria

1. `GET /api/cantons` returns 26 cantons sorted by name; an unknown parameter
   returns 400.
2. With the API running and the C2 data, `/de/` shows 50 municipalities
   sorted by name, "2110 Gemeinden · Strompreise 2027" and "Seite 1 von 43".
3. Typing `zurich` shows Zürich after the pause; only one API request is sent
   for the whole word (checked in a test).
4. Choosing canton ZH shows only municipalities of canton Zürich and goes back
   to page 1.
5. Sorting by price descending lists Siselen (no price, "keine Angabe") after
   all municipalities with a price.
6. The URL reflects search, canton, sort and page; opening the URL in a new
   tab shows the same list; the back button restores the previous list.
7. `/?page=abc&sort=foo` shows the default list without an error.
8. No matches and an API error each show their state; "Erneut versuchen"
   loads the list again once the API is back.
9. `/en/` shows all texts in English with the same data; the language switch
   keeps the query parameters.
10. Below 640 px the filters are collapsible and the rows are cards.
11. axe finds no violations in the states normal, loading, no matches and
    error, on desktop and mobile width.
12. The page loads no resources from other origins (no Google Fonts).
13. With reduced motion turned on, there are no animations.
14. `nx run-many -t lint typecheck test build` and the Playwright tests pass
    locally and in CI.

## End-to-end check

1. `docker compose start db` (with data from the importer), then
   `nx serve api` and `nx serve web`.
2. Open `http://localhost:4200/de/`. Expected: 50 municipalities,
   "2110 Gemeinden · Strompreise 2027".
3. Type `zurich`. Expected: Zürich, ZH, a price between 10 and 46 Rp./kWh.
4. Clear the search, choose canton GR, sort by price descending, go to
   page 2. Copy the URL into a new tab. Expected: the same list.
5. Stop the API. Click "Weiter". Expected: the error state. Start the API
   again and click "Erneut versuchen". Expected: the list.
6. Switch to English. Expected: English texts, same filters.
7. Browser developer tools, network tab: all requests go to
   `localhost:4200`, none to other hosts.
