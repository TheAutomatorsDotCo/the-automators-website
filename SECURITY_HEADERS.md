# Security headers

How the security headers for theautomators.co are set, and the rules for changing them. Written 14 Dec 2026, after the security scan of 13 Dec 2026.

## Where each response gets its headers

| Request | What answers it | Where its headers are set |
| --- | --- | --- |
| `https://www.theautomators.co/...` (the site) | This Vercel project | `vercel.json`, `headers`, source `/(.*)` |
| `https://theautomators.co/...` (apex) | Vercel Project Routing Rule "Apex to www with security headers" | In the rule itself: Vercel dashboard > project > **CDN** > **Routing Rules**. Not in this repo. |
| Short links in `vercel.json` (`/demo`, `/d/*`, `/chat-test*`) | This Vercel project | Only Vercel's default HSTS. Vercel applies `redirects` before `headers`, so the custom headers never reach these redirects. Accepted: a redirect is never rendered. |
| `http://` on any of the above | Vercel's CDN | Vercel sends HTTP to HTTPS with a 308 before any project config runs. |

### The apex rule

- Match: path regex `^/(.*)$`, host regex `^theautomators\.co$`
- Action: permanent redirect (308) to `https://www.theautomators.co/$1` (the query string is kept)
- Response headers set by the rule:

| Header | Value |
| --- | --- |
| `Strict-Transport-Security` | `max-age=86400; includeSubDomains` for the first 7 days, then `max-age=63072000; includeSubDomains` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Content-Security-Policy` | `default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |

The rule uses regex mode because the simpler pattern syntax (`/:path*` → `https://www.theautomators.co/:path*`) redirected to a literal `/:path*` path and gave a 404. The regex `^/(.*)$` with destination `$1` correctly captures and substitutes the path.

**Rollback:** In Vercel Domains, set `theautomators.co` to redirect to `www.theautomators.co` with 307. This restores the pre-fix behaviour (domain redirect without the security headers).

## Why the apex is not handled in vercel.json

- A Vercel **domain redirect** (Project Settings > Domains > Redirect to) is answered by Vercel before this project's config runs. It only carries Vercel's default `Strict-Transport-Security: max-age=63072000`, which covers that one host. That is what the 13 Dec 2026 scan flagged.
- A redirect in `vercel.json` would not help either. Vercel builds `redirects` ahead of `headers`, and a matched redirect ends routing, so none of the `headers` in `vercel.json` would be sent with it.
- Routing Middleware could do it, but it would run code on every page view just to check the host. The Routing Rule does the same job at the CDN with no code.

## Rules

1. Keep the apex redirect in the Routing Rule. Don't recreate it in `vercel.json`, and don't switch `theautomators.co` back to a domain redirect in Settings > Domains: both send the redirect without these headers.
2. Every subdomain of theautomators.co must serve valid HTTPS. The apex sends HSTS with `includeSubDomains`, so a browser that has opened theautomators.co will only connect to chat., coolify., n8n. and any new subdomain over HTTPS, and won't let anyone click past a certificate error there. Give a new subdomain its certificate before anyone uses it.
3. No `preload` for now. Add it only after every current and planned subdomain is HTTPS-only and Braam decides to submit the domain to hstspreload.org. Getting off the preload list takes months.
4. The site CSP lives only in `vercel.json`. Change it only to allow a new third-party service, then test the pages that use Google Tag Manager, Cloudflare Turnstile, Fillout and the Chatwoot widget. Don't replace it with a generic strict policy (such as the one the scanner suggested): it would break all four.
5. CORS: the functions in `api/` send no CORS headers on purpose, so only this site's own pages can call them from a browser. If an endpoint ever has to be called from another site, give that endpoint an explicit list of allowed origins. Never send `Access-Control-Allow-Origin: *` together with `Access-Control-Allow-Credentials: true`. The `Access-Control-Allow-Origin: *` on static files is Vercel's default for public static content and is accepted.
6. After changing `vercel.json` headers or redirects, the domains in Vercel, or the Routing Rule, run `npm run check:headers` (add `-- --final` once the apex HSTS is on 2 years). Every line must read PASS; INFO lines are information only.

## Decisions on the 13 Dec 2026 scan

| Finding | Decision |
| --- | --- |
| Apex HSTS without `includeSubDomains` (rated Low) | Fixed by the Routing Rule above. The apex HSTS starts at 1 day and moves to 2 years after a 7-day check. |
| Apex redirect without `X-Content-Type-Options`, `X-Frame-Options` and CSP (rated Medium) | Fixed by the same rule. The real risk was very low: a redirect is never rendered, and www already sends all three. |
| CORS "misconfiguration" (rated Medium) | No change: false positive. The wildcard `Access-Control-Allow-Origin` is Vercel's default on public static files, the site has no logins or session cookies, and the API endpoints send no CORS headers, accept POST only and need a Turnstile token or a signed unsubscribe token. |

## Checking

```bash
npm run check:headers              # stage 1: apex HSTS needs includeSubDomains
npm run check:headers -- --final   # after the 2-year HSTS step
```

The script is `scripts/check-security-headers.mjs`. It requests the live site, so run it after a Vercel change is live, not against a preview URL.
