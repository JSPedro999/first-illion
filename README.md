# FIRST-ILLION · The Daily Build

FIRST-ILLION is a student-made daily FIRST Robotics trivia game by Jaden Pedro and Samarth Motaganahalli of Syosset SuperSonics 9016.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Deploy

Set these build-time values through your host or in a local `.env.local` file.

| Setting | Value |
| --- | --- |
| `VITE_SITE_URL` | The final public HTTPS URL, including any subdirectory. This supplies the link in copied results and the absolute URLs in social previews. |
| `VITE_FIRST_BUILD_DATE` | The Eastern calendar date for Build #001 in `YYYY-MM-DD` format. The default is `2026-12-11`. Keep the chosen date after launch to preserve build numbers. |

Use `npm ci` to install dependencies and `npm run build` to produce the site. Publish `dist/` to an HTTPS static host. `npm run preview` serves that build locally. [Vite static deployment guide](https://vite.dev/guide/static-deploy.html)

Set the host to revalidate `index.html` and cache the fingerprinted files in `assets/` for a year with `immutable`. The site serves from one URL, including when hosted in a subdirectory. Progress in the open tab survives a refresh, and the latest completed result is saved in the browser. The static site serves every player without a game server.

## Publish more daily boards

Update the bank, rebuild, and deploy before the final scheduled board has played. [Question bank editing guide](QUESTION_BANK.md)
