# Movie Mix

An application for finding and saving movies and TV shows in a personal watchlist.

## Local development

Node.js 22.22 or later is required.

1. Install dependencies with `npm install`.
2. Create a project in [Firebase](https://console.firebase.google.com/) and register a web app.
3. In Authentication, enable the Google provider and configure the support email.
4. Copy `.env.example` to `.env.local` and fill in the Firebase variables using the web app configuration. These are public client values, not administrator credentials.
5. In Authentication > Settings > Authorized domains, make sure `localhost` is authorized. New projects may require adding it manually.
6. Create a Firestore database and publish the contents of `firestore.rules` in Firestore Database > Rules. These rules restrict each watchlist to its owner.
7. Obtain an API Read Access Token from your TMDB account's API settings and put it in `VITE_TMDB_TOKEN` in `.env.local`. Vite variables are visible in the browser; do not use administrator credentials.
8. Run `npm run dev` and open the displayed address. Restart Vite after changing the variables.

Sign-in uses a pop-up window; allow pop-ups if the browser blocks them. The session persists after a reload and can be ended from the same page. If an error occurs, check the configuration and authorized domains.

Watchlists store only title identifiers and the date added in Firestore. Titles and posters are fetched from TMDB when needed and are not persisted.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site into `docs/` and deploys that directory to GitHub Pages as an Actions artifact. The generated directory is ignored by Git and is not served directly from the repository branch. The workflow automatically sets the base path for a project site or a user site. The generated `404.html` allows client-side routes to load on refresh.

1. Create a GitHub repository and push the project to its `main` branch. Do not commit `.env.local` or `src/services/moviedb.rest`, which may contain credentials.
2. In the repository settings, under Secrets and variables > Actions, add repository secrets named `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` and `VITE_TMDB_TOKEN`, using the corresponding local values.
3. In Settings > Pages, select GitHub Actions as the source. Run the workflow from the Actions tab if the first push happened before the secrets were added.
4. Add `<username>.github.io` (without a protocol, path or port) under Firebase Authentication > Settings > Authorized domains.

Values prefixed with `VITE_` are embedded in the public application even when supplied as GitHub secrets. The Firebase web configuration is public; the TMDB token can be copied and used by anyone. Use a protected backend before deploying with a token you cannot expose.

## Checks

Run `node --test tests/tmdb.test.mjs`, `npm run lint`, `npx tsc -b` and `npm run build`.
