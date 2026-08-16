# InstaFlow - Instagram Marketing Automation Platform
## Enterprise Product Blueprint & Technical Architecture (2026 Standard)

## Prototype Runtime Boundary (current implementation)

The working local prototype uses one authenticated Express API process and PostgreSQL. The production-scale queue design described below is intentionally deferred for this phase: the webhook service verifies and normalizes Meta events, persists an idempotency record, and invokes the modular event processor directly. The processor still keeps parsing, matching, Meta execution, and execution logging separate so a queue can be introduced later without moving business logic into the controller.

### Real prototype flow

```text
Clerk session -> Instagram OAuth/account persistence -> Flutter media picker
-> PostgreSQL automation rule (postId = selected media ID, or NULL for all posts)
-> Meta webhook verification/signature check -> normalized comment event
-> database deduplication -> active rule/keyword match
-> encrypted token decryption in backend memory -> Instagram /{ig_user_id}/messages
-> ExecutionLog -> Flutter Logs and PostgreSQL-backed Dashboard
```

### Implemented API surface

| Purpose | Endpoint |
| --- | --- |
| Start Instagram OAuth | `POST /api/v1/instagram/oauth/start` |
| List owned Instagram accounts | `GET /api/v1/instagram/accounts` |
| List real media | `GET /api/v1/instagram/accounts/:id/media` |
| Automation CRUD | `POST/GET /api/v1/automations`, `GET/PATCH/DELETE /api/v1/automations/:id` |
| Automation state | `POST /api/v1/automations/:id/activate` or `/pause` |
| Default Reply | `GET/PUT /api/v1/instagram/accounts/:accountId/default-reply` |
| Execution logs | `GET /api/v1/executions` |
| Dashboard | `GET /api/v1/analytics/summary` |
| Automation analytics | `GET /api/v1/analytics/automations/:id` |
| Meta webhook | `GET/POST /api/v1/webhooks/instagram` |

`postId` is nullable for comment rules. A non-null value scopes the rule to that media ID; `NULL` scopes it to every eligible post for the owned Instagram account. Active specific-post keyword rules take precedence over an account-wide keyword rule, followed by the all-comments fallback.

### Local prototype setup

Backend: `cd Backend; pnpm install; pnpm dev` (port 5000 by default). Normal USB Android development uses exactly these two device/app commands from `Frontend`:

```text
"C:\\Users\\sneha\\AppData\\Local\\Android\\Sdk\\platform-tools\\adb.exe" reverse tcp:5000 tcp:5000
flutter.bat run -d XKFAAUJFWOYDEQBY --dart-define=INSTAFLOW_API_BASE_URL=http://127.0.0.1:5000/api/v1 --dart-define=CLERK_PUBLISHABLE_KEY=YOUR_PK_TEST_KEY --android-project-arg=kotlin.incremental=false
```

`YOUR_PK_TEST_KEY` is replaced locally with the Clerk publishable key and is never committed. The debug Android manifest permits this local HTTP connection; release builds do not inherit that setting. For Meta webhook delivery, expose the backend with `cloudflared tunnel --url http://localhost:5000`; the Meta callback URL is the HTTPS tunnel URL plus `/api/v1/webhooks/instagram`.

Required backend values include `DATABASE_URL`, Clerk credentials, `META_APP_ID`, `META_APP_SECRET`, `META_OAUTH_REDIRECT_URI`, `INSTAGRAM_TOKEN_ENCRYPTION_KEY` (or key ring), and a private `META_WEBHOOK_VERIFY_TOKEN`. Configure the exact HTTPS OAuth callback as `/api/v1/instagram/oauth/callback`; configure the webhook callback as above and subscribe the Instagram comment field in Meta. Secrets must stay in `.env` and must not be sent through chat or Flutter.

### Explicitly deferred

Redis: DEFERRED  
BullMQ: DEFERRED  
Separate worker: DEFERRED  
Production-scale asynchronous processing and hardening: DEFERRED

The existing queue/worker files are retained only as dormant future architecture; they are not required by prototype startup, health checks, or webhook processing.

> **Document Type:** Production Architecture Specification & System Blueprint  
> **Target Deployment:** Google Play Store (Client Application) + Managed Cloud Infrastructure (Backend API)  
> **Engineering Standard:** 2026 Commercial SaaS Product Architecture  

---

## 1. Executive System Architecture Overview

**InstaFlow** is a commercial growth automation platform that allows Instagram creators, digital agencies, and businesses to automate comment-to-DM conversions, keyword routing, default direct message triggers, and sales lead distribution.

The enterprise system consists of four core micro-layers:

1. **Android Client Application (Flutter Native)**: Production-ready mobile interface deployed to Google Play Store. Integrates **Clerk Flutter SDK** for zero-friction user sign-in/OAuth and provides campaign configuration, real-time analytics dashboards, and rule management.
2. **Node.js/Express Backend Core**: High-throughput REST API server handling authentication verification via **Clerk Express SDK**, campaign CRUD operations, Meta OAuth flow, token security (AES-256-GCM encryption), and payment webhook processing (Razorpay).
3. **Async Queue & Worker Subsystem (BullMQ + Redis)**: High-performance background event queue that receives real-time Instagram webhooks from Meta, acknowledges Meta within < 2 seconds (`HTTP 200 OK`), and asynchronously processes comment matching and DM dispatching without blocking or timing out.
4. **Managed Database (Supabase PostgreSQL + Prisma v7 ORM)**: High-concurrency relational cloud database using **Supavisor connection pooling**, store-encrypted credentials, automation rules, rate limit logs, payment transactions, and execution audit trails.

### Enterprise Architecture Diagram (2026 Standard)

```mermaid
graph TD
    %% Client & Auth
    subgraph ClientLayer ["Client Layer (Mobile App)"]
        FlutterApp["Android App (Flutter Native / Play Store)"]
        ClerkSDK["Clerk Mobile SDK (Auth Provider)"]
        FlutterApp --- ClerkSDK
    end

    %% Meta Platform
    subgraph MetaPlatform ["Meta Platforms (Instagram & Facebook API)"]
        IGUser["Instagram User (Follower / Customer)"]
        MetaWH["Meta Real-Time Webhooks"]
        MetaSendAPI["Meta Send Graph API (v19.0)"]
        MetaOAuth["Meta OAuth Service"]
    end

    %% Backend Infrastructure
    subgraph BackendCore ["Backend Infrastructure (Node.js ES Modules)"]
        ExpressAPI["Express API Server (@clerk/express)"]
        RedisQueue["Redis Cache & Event Bus"]
        BullMQWorker["BullMQ Async Event Worker"]
        PrismaORM["Prisma v7 Singleton (Supavisor)"]
        SupabaseDB[(Supabase Managed PostgreSQL)]
    end

    %% Payments & Monitoring
    subgraph ThirdParty ["Integrations & Operations"]
        Razorpay["Razorpay Subscription Gateway"]
        Sentry["Sentry Error Monitoring"]
    end

    %% Interactions Flow
    IGUser -->|"1. Comments / DMs"| MetaWH
    MetaWH -->|"2. POST /webhooks/instagram (HMAC Verified)"| ExpressAPI
    ExpressAPI -->|"3. Instant HTTP 200 ACK (< 2s)"| MetaWH
    ExpressAPI -->|"4. Push Webhook Payload"| RedisQueue
    RedisQueue -->|"5. Consume Job"| BullMQWorker
    
    BullMQWorker -->|"6. Query Rules & Tokens"| PrismaORM
    PrismaORM --> SupabaseDB
    
    BullMQWorker -->|"7. POST /v19.0/me/messages"| MetaSendAPI
    MetaSendAPI -->|"8. Deliver Automated DM"| IGUser
    
    FlutterApp -->|"Manage Rules & Analytics (Clerk JWT)"| ExpressAPI
    FlutterApp -->|"Connect IG Account"| MetaOAuth
    MetaOAuth -->|"OAuth Code Exchange"| ExpressAPI
    
    FlutterApp -->|"Subscriptions"| Razorpay
    ExpressAPI --- Sentry
```

---

## 2. Core Commercial Feature Workflows

Below are the production execution sequences for InstaFlow's core automation engines.

### Feature 1: Keyword-Based Auto-DM to Instagram Comments
**Commercial Impact:** Converts post engagement directly into leads or sales links via instant DM delivery without requiring human manual intervention.

```mermaid
sequenceDiagram
    autonumber
    actor Follower as Instagram User
    participant Meta as Meta Graph API / Webhooks
    participant Edge as Express API Controller
    participant Queue as Redis / BullMQ Queue
    participant Worker as Background Event Worker
    participant DB as Supabase PostgreSQL (via Prisma)
    
    Follower->>Meta: 1. Comments "guide" on Creator's Post
    Meta->>Edge: 2. POST /api/v1/webhooks/instagram (Payload + X-Hub-Signature-256)
    Edge->>Edge: 3. Verify HMAC SHA-256 Request Signature
    Edge->>Queue: 4. Enqueue Job: `comment_event` payload
    Edge-->>Meta: 5. Immediate 200 OK Response (< 200ms ACK)
    
    Queue->>Worker: 6. Pick up `comment_event` job
    Worker->>DB: 7. Deduplicate check (ExecutionLog by comment_id)
    alt New Unique Comment Event
        Worker->>DB: 8. Query Active Rule (postId + clean keyword match)
        DB-->>Worker: Return Rule (Message, Link, Encrypted Access Token)
        Worker->>Worker: Decrypt Meta Access Token (AES-256-GCM)
        Worker->>Meta: 9. POST /v19.0/me/messages (Send DM with Link Button)
        Meta-->>Follower: 10. Deliver DM to User Inbox
        Worker->>DB: 11. Record ExecutionLog (Status: DELIVERED)
    else Duplicate Event
        Worker->>DB: Log duplicate skip (Prevents double DMing)
    end
```

---

### Feature 2: Default DM Greeting & Fallback Reply
**Commercial Impact:** Ensures 100% response coverage for inbound DMs when no keyword campaign is triggered, providing instant customer support.

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Instagram User
    participant Meta as Meta Webhook Service
    participant Edge as Express API Controller
    participant Worker as BullMQ Queue Worker
    participant DB as Supabase PostgreSQL
    
    Customer->>Meta: Sends generic DM: "Hi, what are your business hours?"
    Meta->>Edge: POST /api/v1/webhooks/instagram (message event)
    Edge->>Worker: Enqueue message event & ACK Meta (200 OK)
    Worker->>DB: Query active keyword rules for DM
    alt No Keyword Match
        Worker->>DB: Query Creator's Default Reply Config
        DB-->>Worker: Default Reply Enabled (Message Text, Cooldown Settings)
        Worker->>DB: Check Cooldown Window (Prevents repetitive spam)
        alt Cooldown Clear
            Worker->>Meta: POST /v19.0/me/messages (Send Default Greeting)
            Meta-->>Customer: Deliver Default DM
            Worker->>DB: Log DM delivery & update cooldown timestamp
        end
    end
```

---

### Feature 3: Auto-DM Keyword Link Routing
**Commercial Impact:** Provides automated keyword lookup directly in private messages (e.g., messaging "PRICE" or "PORTFOLIO" to the creator's inbox).

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Instagram User
    participant Meta as Meta Platform
    participant Worker as BullMQ Worker Layer
    participant DB as Supabase PostgreSQL
    
    Customer->>Meta: Direct Messages keyword "PRICE"
    Meta->>Worker: Webhook ingested via Redis Queue
    Worker->>DB: Query DM automation rules where keyword = "PRICE"
    alt Rule Exists & Active
        DB-->>Worker: Return campaign message & pricing page URL
        Worker->>Meta: POST /v19.0/me/messages (Send message + CTA button)
        Meta-->>Customer: Delivers link DM
        Worker->>DB: Log execution analytics
    else No Keyword Match
        Note over Worker: Hand off to Feature 2 (Default DM Reply)
    end
```

---

### Feature 4: Broadcast Auto-Reply to All Post Comments
**Commercial Impact:** Maximizes engagement for high-traffic giveaway posts or announcement campaigns where every commenter receives a reward link regardless of comment text.

```mermaid
sequenceDiagram
    autonumber
    actor Follower as Any Commenter
    participant Meta as Meta Webhooks
    participant Worker as BullMQ Worker Layer
    participant DB as Supabase PostgreSQL
    
    Follower->>Meta: Comments "Awesome!" (Any comment text)
    Meta->>Worker: Ingest webhook asynchronously
    Worker->>DB: Query if "Reply to All Comments" is active for post_id
    alt Campaign Active
        DB-->>Worker: Return campaign DM payload
        Worker->>Meta: Dispatch Meta DM API Call
        Meta-->>Follower: Delivers DM to inbox
        Worker->>DB: Log execution metric for creator campaign
    end
```

---

## 3. Production Infrastructure & Stack Choices

### Database & Auth Stack (2026 Commercial Standard)

| Layer | Recommended Choice | Rationale & Commercial Advantage |
| :--- | :--- | :--- |
| **Authentication Platform** | **Clerk** | Dedicated, enterprise-grade identity platform handling Flutter/Android native sign-in, Google/Apple OAuth, session management, and JWT issuance. Syncs user accounts to Supabase via Clerk Webhooks. |
| **Cloud Database** | **Supabase PostgreSQL** | Enterprise managed serverless PostgreSQL infrastructure with **Supavisor connection pooling**, point-in-time recovery, automated backups, and 99.99% SLA uptime guarantees. |
| **Data Access Layer** | **Prisma v7 ORM** | Type-safe query engine, single schema source of truth (`schema.prisma`), singleton connection instance, and robust migration CLI (`prisma migrate deploy`). |
| **Async Task Queue** | **BullMQ + Redis** | Handles extreme spikes in Instagram webhooks without dropping requests, ensuring Meta's strict < 2-second HTTP response constraint is met 100% of the time. |
| **Token Security** | **AES-256-GCM Encryption** | Long-lived Meta Page Access Tokens are encrypted in PostgreSQL using symmetric AES-256-GCM before storage to satisfy enterprise compliance. |

---

## 4. Meta Platform Compliance & Security Standards

To pass **Meta App Review** and ensure publication on the **Google Play Store**:

1. **HMAC SHA-256 Signature Validation**: Every incoming Meta webhook payload is verified using the application's Meta App Secret before parsing. Unsigned or invalid requests are instantly rejected (`HTTP 403 Forbidden`).
2. **Strict Webhook Timeout Rule**: Meta requires webhooks to return `HTTP 200 OK` in under 5 seconds. InstaFlow achieves responses under 200ms by enqueuing payloads into **BullMQ** before processing.
3. **Idempotency & Anti-Spam Safeguards**: Incoming comment events are verified against `comment_id` in PostgreSQL to prevent double-sending DMs during Meta network retry attempts.
4. **Token Refresh Lifecycle**: System automatically handles Meta access token expiration and renewal routines.

---

## 5. Deployment & Production Pipeline

```
[Flutter Android App]  ---> Deployed to Google Play Store (App Bundle .aab)
[Node.js Express Core] ---> Containerized (Docker) & Deployed to Cloud Infrastructure
[BullMQ Worker Service] ---> Background Worker Container connected to Upstash Redis
[Database Layer]        ---> Supabase Managed Cloud PostgreSQL (Pooled PgBouncer/Supavisor)
```

- **Environments**: Strict separation between `development`, `staging`, and `production`.
- **CI/CD Pipeline**: GitHub Actions for automated unit testing, Prisma migration deployment (`prisma migrate deploy`), and automated app build artifact generation.
- **Monitoring & Alerting**: **Sentry** for real-time exception tracking and structured **Pino JSON logging** for audit compliance.
