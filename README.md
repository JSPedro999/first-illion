# FIRST-ILLION · The Daily Build

FIRST-ILLION is a student-made daily FIRST Robotics trivia game by Jaden Pedro and Samarth Motaganahalli of Syosset SuperSonics 9016.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open `/admin` to browse the question bank, preview the upcoming builds, and read feedback. Set the server-only variables below in `.env.local` for local sign-in. Local submissions and read status are stored in `.first-illion/feedback.sqlite`.

## Deploy

Set these build-time values through your host or in a local `.env.local` file.

| Setting | Value |
| --- | --- |
| `VITE_SITE_URL` | The final public HTTPS URL, including any subdirectory. This supplies the link in copied results and the absolute URLs in social previews. |
| `VITE_FIRST_BUILD_DATE` | The Eastern calendar date for Build #001 in `YYYY-MM-DD` format. The default is `2026-12-11`. Keep the chosen date after launch to preserve build numbers. |

The game, admin page, and feedback API deploy together from this repository as a Vite project on Vercel. In the Vercel project, connect an Upstash Redis database under **Storage**. The Marketplace integration adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`. If you connect the database manually, set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as a pair using the read/write token. [Upstash Redis integration for Vercel](https://upstash.com/docs/redis/howto/vercelintegration)

Under **Settings → Environment Variables**, add the following server-side settings to **Production**. Add them to **Preview** as well if you use the admin features on preview deployments.

| Setting | Value |
| --- | --- |
| `ADMIN_PASSWORD` | The password to use for `/admin`. |
| `ADMIN_SESSION_SECRET` | A random secret of at least 32 characters. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. |

Redeploy the latest commit after saving the variables. An unauthenticated request to `/api/admin` should then return HTTP 200 with `{"authenticated":false}`. To check the Redis connection, sign in and open the feedback inbox.

Use `npm ci` and `npm run build` to produce the frontend. `npm run preview` serves that build with the local SQLite API.

## Publish more daily boards

Update the bank, rebuild, and deploy before the final scheduled board has played. [Question bank editing guide](QUESTION_BANK.md)
