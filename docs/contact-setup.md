# Contact form on Vercel

The browser posts form fields and a reCAPTCHA v2 checkbox token to
`/api/contact`. The Vercel function verifies the token with Google before
sending the message to Discord. No webhook or secret key is included in the
browser bundle.

## Environment variables

In Vercel, open the project's Settings, then Environment Variables. Add:

- `VITE_RECAPTCHA_SITE_KEY` — the public v2 checkbox site key.
- `RECAPTCHA_SECRET_KEY` — the private reCAPTCHA secret.
- `DISCORD_WEBHOOK_URL` — the private Discord webhook URL.

Choose the deployment environments that should accept contact messages, then
redeploy. Vite embeds the public site key during the build, so changes require
a new build. Remove the old `VITE_DISCORD_WEBHOOK_URL` variable.

Add the production hostname and any preview hostnames used for testing to the
allowed domains in Google's reCAPTCHA settings. Keep domain verification on.
Add `localhost` for local testing.

If the Discord webhook was used in an earlier public frontend build, regenerate
it in Discord and put the new URL in `DISCORD_WEBHOOK_URL`. Previously published
bundles may still contain the old URL.

## Local development

Copy the variable names from `.env.example` into the ignored `.env` file.
Run `npm run dev` to serve the frontend and `/api/contact` locally. The
development server uses the same handler as Vercel and reads the private keys
from the ignored `.env` file. Restart it after editing `.env`. Add `localhost`
to the reCAPTCHA allowed domains. Google may also require `127.0.0.1` if
you open the site by IP address.

The form uses Google's horizontal checkbox and scales it down to fit narrow postcards.
After every API submission, the token is cleared and the checkbox resets.
Only a confirmed successful API response starts the delivery animation.
