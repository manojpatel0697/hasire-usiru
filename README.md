# Hasire Usiru website

Next.js site for Hasire Usiru and The Green Gang. It is hosted on Vercel and sends form emails through Amazon SES. There is no database, no login and no admin area.

## Run it on your computer

Needs Node 22 or newer.

    npm install
    MAIL_DRY_RUN=1 npm run dev

Open http://localhost:3000. In PowerShell, set the variable first with `$env:MAIL_DRY_RUN=1`. With it on, forms work but no email is sent.

| Command | What it does |
| --- | --- |
| `npm run build` then `npm start` | Production build and server |
| `npm test` | Validation, rate-limit and retry tests |
| `npm run test:e2e` | Every page and form in Chrome, Firefox, Safari's engine and two phones (build first) |
| `npm run typecheck` | Type errors |

## Change the content

- Features, milestones, measures, films and FAQs: `lib/content.ts`
- Page text: `app/<page>/page.tsx`
- Email address and menus: `lib/site.ts`
- Colours: top of `app/globals.css`, with contrast ratios noted
- Pictures: `assets/`. Films: `public/films/`

## First launch on Vercel

1. **Check the GitHub repository.** The code holds no passwords or keys, so it is safe either way, but make it private if the code should not be public. Never commit a `.env` file.
2. **Import it in Vercel**: Add New > Project > pick the repository. `vercel.json` already selects Next.js and the Mumbai region.
3. **Verify the domain in SES** (Mumbai, `ap-south-1`): SES > Identities > Create identity > Domain. Add the DKIM records it gives you to your DNS. Add a DMARC record too: `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:<your address>`.
4. **Leave the SES sandbox**: SES > Account dashboard > Request production access. Until AWS approves this, SES only delivers to addresses you have verified, so acknowledgements to visitors will not arrive.
5. **Make a sending key**: in IAM, create a user with no console access, attach the policy in `deploy/ses-policy.json`, and create an access key. It can send mail from one address and do nothing else.
6. **Add the settings** listed in `.env.example` under Project > Settings > Environment Variables. Mark the secret key as Sensitive. Add the real keys to Production only, and set `MAIL_DRY_RUN=1` for Preview so test links never send email.
7. **Connect Redis**: Storage > Upstash for Redis > connect to this project. Check that it adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` (or the `UPSTASH_REDIS_REST_` names). Without it the form still works, but the spam limit is weak because every copy of the app counts separately.
8. **Add the domain**: Settings > Domains > `hasireusiru.life`. Add `www` as well and set it to redirect. HTTPS is automatic.
9. **Redeploy**, then send one real registration and one enquiry, and see that both arrive.

Every push to `main` goes live and every other branch gets a private preview link. To make Vercel wait for the GitHub tests, turn on Deployment Checks in the project settings.

## Look after it

- **Undo a bad release**: Vercel > Deployments > the last good one > Instant Rollback.
- **Logs**: Vercel > Logs. Each form post writes one JSON line with no personal details. Filter for `"level":"error"` to find failed sends.
- **Speed**: Vercel > Observability shows response times, including p95.
- **Uptime alerts**: point any uptime service at `https://hasireusiru.life/api/health`.
- **Keys**: replace the SES access key once a year, or at once if it may have leaked.
- **Backups**: the code is in Git. The site stores no registrations; they live in the team's mailbox, so back that up.

## Moving to EC2 later

`Dockerfile`, `deploy/` and the manual "Deploy to EC2" workflow run the same site on one EC2 instance, with an IAM role in place of keys. Create the stack from `deploy/aws.yml`, copy its outputs into GitHub Actions variables, point the DNS at its IP address and run the workflow. Update the hosting line in the privacy policy when you do. The template has been checked with a linter but has not been run in an AWS account.

## Things to know

- **Children use this site.** India's DPDP Act bars tracking and targeted advertising aimed at children. Analytics is off. Setting `GA_ID` turns on Google Analytics behind a consent banner; take legal advice first.
- **Guardian consent.** For under 18s, wait for the guardian's emailed reply before any contact. A ticked box alone is weak proof of consent.
- **Films** have had their music removed because its licence is not known.
