# Hasire Usiru website

Next.js site for Hasire Usiru and The Green Gang. It runs on the same Amazon Lightsail server as vanaprastha.life and sends form emails through Amazon SES. There is no database, no login and no admin area.

## Run it on your computer

Needs Node 22 or newer.

    npm install
    MAIL_DRY_RUN=1 npm run dev

Open http://localhost:3000. In PowerShell, set the variable first with `$env:MAIL_DRY_RUN=1`. With it on, forms work but no email is sent.

| Command                          | What it does                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------------ |
| `npm run build` then `npm start` | Production build and server                                                          |
| `npm test`                       | Validation, rate-limit and retry tests                                               |
| `npm run test:e2e`               | Every page and form in Chrome, Firefox, Safari's engine and two phones (build first) |
| `npm run typecheck`              | Type errors                                                                          |

## How the code is arranged

| Folder                     | What belongs there                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/app/`                 | Addresses: one folder per page, plus the form and health endpoints. Layout only, no long lists of text |
| `src/content/`             | The words and lists for each page, one file per page                                                   |
| `src/components/ui/`       | Building blocks used across pages: section, hero, call to action                                       |
| `src/components/sections/` | Larger pieces that show content: the loop, the films, the team picture                                 |
| `src/components/layout/`   | Header, footer, cookie choice                                                                          |
| `src/components/forms/`    | The form: `form.tsx` is how it looks, `use-form.ts` is what it does                                    |
| `src/server/`              | Runs only on the server: settings, email, spam limits, security policy                                 |
| `src/lib/`                 | Small helpers for both sides: form rules, page titles, search-engine data                              |
| `src/config/`              | Email address, site name and menus                                                                     |
| `tests/`                   | `unit/` for the rules, `e2e/` for every page and form in real browsers                                 |

Dependencies point one way: `app` uses `components`, `content` and `server`; `components` uses `content`; all of them may use `lib` and `config`. `npm run lint` fails if something points the wrong way.

### Common changes

- **Text or lists on a page**: `src/content/<page>.ts`. Headings and paragraphs are in `src/app/<page>/page.tsx`.
- **Email address or menus**: `src/config/`
- **A setting**: add it to `src/server/env.ts` and `.env.example`. No other file reads `process.env`.
- **A new form**: add its rules to `src/lib/form-schemas.ts`, its email to `src/server/mail/messages.ts`, and one entry to `src/server/forms.ts`.
- **A new page**: add `src/app/<name>/page.tsx` and a line in `src/config/navigation.ts`, which also feeds the sitemap.
- **Colours**: top of `src/app/globals.css`, with contrast ratios noted
- **Pictures**: `src/assets/`. Films: `public/films/`

Run `npm run check` before you push.

## Put it on the Lightsail server

The server already runs vanaprastha.life. The two websites share Caddy, which handles HTTPS, and are otherwise separate: each has its own user, folder, settings and port (3000 for Vanaprastha, 3001 for this one).

Do these steps once, with access to the AWS account, the server and the DNS of `hasireusiru.life`.

1. **Take a snapshot of the server** in Lightsail, so you can go back if anything goes wrong.
2. **Email.** In SES (Mumbai, `ap-south-1`), create an identity for the domain `hasireusiru.life` and add the DKIM records it shows to the DNS. Add a TXT record named `_dmarc` with the value `v=DMARC1; p=none;`. If the account can already email anyone for vanaprastha.life, it needs no new approval. If not, use Request production access.
3. **Sending key.** In IAM, create a user without console access, for example `hasire-usiru-email`. Give it `deploy/ses-policy.json` as an inline policy, which only allows sending from `hello@hasireusiru.life`, and create an access key. Keep the key out of emails, chats and this repository.
4. **Domain.** Point two A records at the static IP address of the server: `hasireusiru.life` and `www.hasireusiru.life`. Remove the parking records.
5. **Server.** The repository is private, so the server reads it with its own read-only key. Open the Lightsail browser terminal and make the key:

```
sudo useradd --system --user-group --no-create-home --shell /usr/sbin/nologin hasire-usiru-build
sudo install -d -m 700 -o hasire-usiru-build -g hasire-usiru-build /srv/hasire-usiru/build-home/.ssh
sudo runuser -u hasire-usiru-build -- ssh-keygen -t ed25519 -N "" -C hasire-usiru-lightsail -f /srv/hasire-usiru/build-home/.ssh/deploy_key
ssh-keyscan -t ed25519 github.com | sudo runuser -u hasire-usiru-build -- tee /srv/hasire-usiru/build-home/.ssh/known_hosts
sudo ssh-keygen -lf /srv/hasire-usiru/build-home/.ssh/known_hosts
sudo cat /srv/hasire-usiru/build-home/.ssh/deploy_key.pub
```

The fingerprint must be `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU`, as GitHub publishes it. On GitHub, under this repository's Settings > Deploy keys, add the last line it printed, without write access. Then:

```
KEY="ssh -i /srv/hasire-usiru/build-home/.ssh/deploy_key -o IdentitiesOnly=yes -o UserKnownHostsFile=/srv/hasire-usiru/build-home/.ssh/known_hosts"
sudo git clone -c core.sshCommand="$KEY" git@github.com:vanaprasthalife-droid/hasire-usiru.git /srv/hasire-usiru/repo
sudo bash /srv/hasire-usiru/repo/deploy/setup.sh
sudo nano /etc/hasire-usiru.env
sudo hasire-usiru update
```

6. **Check.** Open https://hasireusiru.life and https://vanaprastha.life. Send one real registration and one enquiry, and see that both arrive, with the acknowledgement.

`setup.sh` makes Caddy start from `/etc/caddy/all.caddyfile`, which reads the Vanaprastha file and then every file in `/etc/caddy/sites`. This matters because `sudo vanaprastha update` rewrites its own Caddy file each time and would erase anything added there.

## Look after it

| Command on the server        | What it does                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| `sudo hasire-usiru update`   | Puts the latest `main` branch live. If the new version does not start, the earlier one returns. |
| `sudo hasire-usiru rollback` | Goes back to the version before this one.                                                       |
| `sudo hasire-usiru logs`     | Shows the last seven days. Each form post writes one line with no personal details.             |

- **Pushing to GitHub does not change the server.** Run the update command when you want the change live.
- **Uptime alerts**: point any uptime service at `https://hasireusiru.life/api/health`.
- **Keys**: replace the SES access key once a year, or at once if it may have leaked. After changing a setting, run `sudo systemctl restart hasire-usiru`.
- **Backups**: the code is in Git. The site stores no registrations; they live in the team's mailbox, so back that up.
- **Take it off this server**: `sudo systemctl disable --now hasire-usiru`, delete `/etc/caddy/sites/hasire-usiru.caddy`, then `sudo systemctl reload caddy`. Vanaprastha is not affected.

## Things to know

- **Children use this site.** India's DPDP Act bars tracking and targeted advertising aimed at children. Analytics is off. Setting `GA_ID` turns on Google Analytics behind a consent banner; take legal advice first.
- **Guardian consent.** For under 18s, wait for the guardian's emailed reply before any contact. A ticked box alone is weak proof of consent.
- **Kannada text** uses `src/assets/fonts/noto-sans-kannada-logo.woff2` (Noto Sans Kannada, SIL Open Font License), which holds only the letters of ಹಸಿರೇ ಉಸಿರು. If you add other Kannada words, use `Noto_Sans_Kannada` from `next/font/google` in `src/app/layout.tsx` again.
- **Films** have had their music removed because its licence is not known.
