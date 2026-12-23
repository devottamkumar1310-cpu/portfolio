# Devottam Kumar · Portfolio

[Website](https://www.devottamkumar.in/) · [Projects](https://www.devottamkumar.in/projects) · [Résumé](https://www.devottamkumar.in/resume)

React, TypeScript and Vite power the site. Vercel serves the static build and two API functions. The local Express server uses the same handlers. Desktop browsers with WebGL2 load the optional scene after initial rendering. Other devices use a CSS background.

## Local development

Use Node 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. For production testing, run the following commands.

```sh
npm run lint
npm test
npm run build
npm start
```

Only publish dist as static files. The standalone server is in build. Vercel uses the Vite preset and api directory. Keep the API routes and static files outside the SPA fallback.

## Content

Edit src/data/projects.ts for case studies and src/data/certificates.ts for bundled credentials. Keep project IDs unique. Use direct public repository links or omit the link. Update public/sitemap.xml for new routes. After editing Resume.tsx, print /resume to A4 PDF without headers, save it to public/Devottam-Kumar-Resume.pdf and check that text is selectable. This file is public.

## Configuration

Copy .env.example to .env for local development. Use the hosting provider's environment settings for deployments. Never put secrets in VITE-prefixed variables.

- RESEND_API_KEY, EMAIL_FROM and CONTACT_EMAIL configure server-side contact delivery. Use a verified sender. Without the key the handler returns 503 and discards the message. The form never sends automated replies to visitors.
- Chat uses local answers unless ENABLE_AI_CHAT is true and GEMINI_API_KEY is set. Set a provider budget before opting in.
- The Vercel project has a separate IP limit for POST requests under /api/. On another host configure an equivalent shared limit. Local in-memory cooldowns reset on restart.
- The headers in vercel.json are shared with the standalone production server. Keep external assets within the policy.

## Optional certificate publishing

The public site works without a database. The admin interface stays unavailable until configured. Only use a dedicated Supabase project. Files and metadata are public on upload.

1. Apply supabase/migrations/202612230001_portfolio.sql on a fresh project and review the database and Storage policies. Avoid overlapping grants.
2. Configure Google sign-in with the exact callback URL https://www.devottamkumar.in/admin. Set the boolean portfolio_admin in the verified owner's app_metadata using a trusted administrator. Sign in again to refresh claims.
3. Configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY with the public project URL and publishable key. Rebuild. Never supply a service role or secret key to the app.
4. Verify anonymous read access, denied writes for ordinary users, and owner publishing before relying on uploads. The bundled NASA certificate remains available during outages.

## Checks

The test suite covers input validation, disabled email delivery, rate limits, project links and route matching. Run npm audit after dependency changes. Smoke-test direct navigation to /certificates/nasa-space-apps, project links, mobile navigation, reduced motion, résumé downloads and form errors before publishing.
