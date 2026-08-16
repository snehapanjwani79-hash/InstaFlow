# InstaFlow deployment guide

This repository is a monorepo:

- `Backend/` is the Node.js/Express API.
- `Frontend/` is the Flutter Android application.
- Supabase PostgreSQL remains the production database.

The production shape is:

```text
Flutter APK -> https://instaflow-api.onrender.com -> Supabase PostgreSQL
                                         \-> Meta/Instagram APIs
```

## 1. Push the repository to GitHub

From the repository root, after reviewing the files selected for commit:

```powershell
git status
git add .
git commit -m "chore: prepare production deployment"
git push origin <your-branch>
```

Do not add `Backend/.env`, any secret-bearing `.env` file, keystores, or signing passwords. The repository `.gitignore` excludes these files.

## 2. Create the Render Web Service

Create a Render Web Service from the GitHub repository. The checked-in `render.yaml` contains the same settings. If entering them manually, use:

| Setting | Value |
| --- | --- |
| Runtime | Node |
| Root Directory | `Backend` |
| Build Command | `corepack enable && pnpm install --frozen-lockfile` |
| Start Command | `pnpm start` |
| Health Check Path | `/api/v1/health` |
| Service name | `instaflow-api` |

Render supplies `PORT` automatically. The backend binds to `HOST=0.0.0.0` and reads that port at startup. `pnpm start` loads `.env` only when it exists, so Render-injected variables work without a local file. The exact `onrender.com` hostname is available only if the service name is available; if Render assigns another name, use that hostname everywhere below.

The repository targets Node `^22.12.0 || >=24.0.0`; the Blueprint pins Render to Node `24.0.0`.

## 3. Render environment variables

Add these values in the Render service. Enter secret values in Render, never in `render.yaml` or Git.

### Required production variables

| Variable | Purpose | Location |
| --- | --- | --- |
| `NODE_ENV=production` | Production validation and behavior | Render |
| `NODE_VERSION=24.0.0` | Render Node runtime version | Render |
| `HOST=0.0.0.0` | Makes the service reachable through Render | Render |
| `DATABASE_URL` | Supabase pooled runtime connection | Render secret |
| `DIRECT_URL` | Supabase direct URL for Prisma migrations/introspection | Render secret or migration environment |
| `CLERK_SECRET_KEY` | Backend Clerk verification/API access | Render secret |
| `CLERK_PUBLISHABLE_KEY` | Backend Clerk configuration | Render |
| `META_APP_ID` | Meta application ID | Render |
| `META_APP_SECRET` | Meta application secret | Render secret |
| `META_WEBHOOK_VERIFY_TOKEN` | Meta webhook challenge token | Render secret |
| `META_OAUTH_REDIRECT_URI` | OAuth callback URL | Render |
| `INSTAGRAM_TOKEN_ENCRYPTION_KEY` | Encrypts Instagram tokens at rest | Render secret |

`CLERK_JWT_KEY` is optional when Clerk discovery is used, but set it if the production Clerk instance supplies one. `PORT` is Render-managed and must not be hardcoded.

### Optional backend variables

The existing defaults are suitable for the first deployment unless your provider setup requires different values:

| Variable | Purpose |
| --- | --- |
| `META_API_VERSION` | Meta Graph API version; project default is `v25.0` |
| `META_OAUTH_AUTHORIZE_URL` | Meta OAuth authorize endpoint |
| `META_OAUTH_TOKEN_URL` | Meta OAuth token endpoint |
| `META_GRAPH_API_BASE_URL` | Meta Graph API base URL |
| `META_REQUIRED_SCOPES` | Requested Instagram scopes |
| `META_HTTP_TIMEOUT_MS` | Meta request timeout |
| `CORS_ALLOWED_ORIGINS` | Browser origins allowed by the API; native APK requests do not need CORS |
| `LOG_LEVEL` | API log verbosity |
| `SENTRY_DSN`, `SENTRY_ENVIRONMENT`, `SENTRY_TRACES_SAMPLE_RATE` | Optional Sentry reporting |
| `INSTAGRAM_APP_DEEP_LINK` | App return/deep-link scheme |
| `INSTAGRAM_ALLOWED_RETURN_ROUTES` | Allowed OAuth return routes |
| `INSTAGRAM_OAUTH_STATE_TTL_SECONDS` | OAuth state lifetime |
| `INSTAGRAM_OAUTH_START_COOLDOWN_SECONDS` | OAuth start throttling |
| `INSTAGRAM_TOKEN_ENCRYPTION_KEYS` | Key-rotation alternative to the single key |
| `INSTAGRAM_TOKEN_KEY_VERSION` | Active token encryption key version |
| `INSTAGRAM_ACCOUNT_RATE_LIMIT_MAX`, `INSTAGRAM_ACCOUNT_RATE_LIMIT_WINDOW_SECONDS` | Per-account Instagram rate limiting |
| `API_RATE_LIMIT_WINDOW_SECONDS`, `API_RATE_LIMIT_MAX` | API rate limiting |
| `STALE_EVENT_AFTER_SECONDS`, `STALE_EVENT_SWEEP_INTERVAL_SECONDS` | Stale-event recovery settings |
| `EXECUTION_RETENTION_DAYS`, `WEBHOOK_RETENTION_DAYS` | Data retention settings |

`REDIS_URL`, `INSTAGRAM_WORKER_CONCURRENCY`, and the worker command are optional in the current architecture. Webhook events currently process synchronously, so do not add Redis merely to deploy the API. If the worker is enabled later, provision Redis and a separate worker service. `PRISMA_MIGRATION_URL` is accepted only for local compatibility; prefer `DIRECT_URL`.

## 4. Supabase and Prisma

Use Supabase PostgreSQL connection strings, not a local database:

- `DATABASE_URL`: runtime pooled connection string.
- `DIRECT_URL`: direct connection string for Prisma commands.

After the Render service exists, apply existing migrations from a trusted environment:

```powershell
cd Backend
$env:DIRECT_URL = '<supabase-direct-connection-string>'
pnpm prisma migrate deploy
```

Do not run `prisma migrate reset` against production. API startup verifies connectivity but does not recreate or drop data.

## 5. Clerk configuration

- `CLERK_PUBLISHABLE_KEY` is public and may be passed to Flutter.
- `CLERK_SECRET_KEY` is backend-only and belongs only in Render.
- `CLERK_JWT_KEY` is backend-only when explicitly configured.
- `CLERK_WEBHOOK_SIGNING_SECRET` is optional. Add it only if you configure the Clerk webhook endpoint.

If you later use the application’s Clerk webhook, configure:

```text
https://instaflow-api.onrender.com/api/v1/auth/clerk/webhook
```

Use the actual Render hostname if it differs.

## 6. Meta/Instagram configuration

Configure the production Meta app manually with these exact URLs:

Webhook callback:

```text
https://instaflow-api.onrender.com/api/v1/webhooks/instagram
```

OAuth redirect:

```text
https://instaflow-api.onrender.com/api/v1/instagram/oauth/callback
```

The `META_WEBHOOK_VERIFY_TOKEN` entered in Meta must exactly match Render. Subscribe the webhook fields required by the automation flows, including `comments` and `messages`, and keep the subscription enabled for the connected Instagram account.

Before production use, manually verify that the Meta app is in the appropriate live state, the Instagram Business/Creator account is connected to the correct business asset, required permissions are approved if needed, and a fresh production token is authorized after the production redirect URI is configured.

The backend validates the webhook challenge and verifies signed POST bodies. Meta’s dashboard test should result in `GET /api/v1/webhooks/instagram` and `POST /api/v1/webhooks/instagram` entries in Render logs. A successful dashboard test proves delivery only; it does not prove that an Instagram event matched an enabled automation or that Meta accepted an outgoing DM.

## 7. Flutter API configuration

The Flutter build-time variables are:

| Variable | Purpose | Location |
| --- | --- | --- |
| `INSTAFLOW_API_BASE_URL` | API base URL including `/api/v1` | Flutter build only |
| `CLERK_PUBLISHABLE_KEY` | Public Clerk key | Flutter build only |
| `INSTAFLOW_ENV` | Optional environment selector | Flutter build only |

Build the production APK with:

```powershell
cd Frontend
flutter.bat build apk --release `
  --dart-define=INSTAFLOW_API_BASE_URL=https://instaflow-api.onrender.com/api/v1 `
  --dart-define=CLERK_PUBLISHABLE_KEY=YOUR_CLERK_PUBLISHABLE_KEY
```

Output:

```text
Frontend\build\app\outputs\flutter-apk\app-release.apk
```

Never pass `CLERK_SECRET_KEY` to Flutter. Android already has Internet permission. Production uses HTTPS; the debug-only cleartext setting is for local development. The current release build uses the debug signing configuration, which is acceptable for direct test APK sharing but not for Google Play or trusted production distribution. Configure a real release keystore manually when needed, and never commit it or its passwords.

## 8. Test the deployed API

After Render deploys:

```powershell
Invoke-WebRequest https://instaflow-api.onrender.com/api/v1/health
```

Expect HTTP 200 with a healthy response. A sleeping/free service may take longer on its first request. Then sign in, connect Instagram, enable an automation, and test it while watching Render logs for the webhook request and Meta API result.

## 9. Local development remains available

```powershell
cd Backend
pnpm dev

cd ..\Frontend
flutter run --dart-define=INSTAFLOW_API_BASE_URL=http://10.0.2.2:5000/api/v1
```

Use the local address appropriate to the device/emulator. Localhost and tunnel URLs are development-only and must not be used in a release build.

## 10. Common deployment problems

- **Render cannot start:** confirm Root Directory is `Backend`, build uses `pnpm install --frozen-lockfile`, and start is `pnpm start`.
- **Health check fails:** confirm `HOST=0.0.0.0`; never force a fixed port because Render supplies `PORT`.
- **Database errors:** use a valid Supabase pooled `DATABASE_URL`; use direct `DIRECT_URL` for migrations.
- **Meta callback fails:** `META_OAUTH_REDIRECT_URI` and Meta’s registered URI must match exactly.
- **Webhook verification fails:** compare `META_WEBHOOK_VERIFY_TOKEN` character-for-character and confirm Meta calls Render, not a tunnel.
- **No automated DMs:** verify `messages`/`comments` subscriptions, connected account, app mode/permissions, enabled automation, token validity, and Render logs. HTTP 200 alone does not prove the DM send succeeded.
- **Flutter calls an old endpoint:** rebuild with the production `INSTAFLOW_API_BASE_URL` define; an already-installed APK does not update itself.
- **Clerk fails:** use matching production Clerk keys and keep the secret key only in Render.
- **Play rejects the APK:** configure a real release keystore and signing setup manually.
