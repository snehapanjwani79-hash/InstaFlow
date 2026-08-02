# InstaFlow - Instagram Marketing Automation Platform
## Project Overview & Technical Architecture


---

## 1. System Architecture Overview

The system consists of three main components:
1. **Android Client Application**: The user interface where creators connect their accounts, create automation rules, and monitor performance analytics.
2. **Node.js/Express Backend Server**: The engine that processes incoming webhooks from Meta (Instagram), evaluates business logic, integrates with Razorpay, and sends out DMs.
3. **Database (PostgreSQL)**: The persistent storage for user details, connected Instagram accounts, automation rules, payment history, and execution logs.

### Complete Architecture Diagram

```mermaid
graph TD
    %% Define Nodes
    subgraph Client ["Client Side"]
        A["Android App (Flutter)"]
    end

    subgraph Meta ["Meta Platform"]
        IG["Instagram App (Followers/Users)"]
        MW["Meta Webhooks"]
        MA["Meta Messaging API"]
        MO["Meta OAuth"]
    end

    subgraph Backend ["Your Backend (Node.js/Express)"]
        BE["Backend Server"]
        DB[(PostgreSQL Database)]
        PR["Prisma ORM"]
    end

    subgraph Payments ["Payment Provider"]
        RZ["Razorpay Gateway"]
        RZW["Razorpay Webhook"]
    end

    %% Interactions
    IG -->|"1. Comments / Sends DM"| MW
    MW -->|"2. Webhook Event"| BE
    BE -->|"3. Read/Write"| PR
    PR --> DB
    BE -->|"4. Send Message"| MA
    MA -->|"5. Deliver DM"| IG
    
    A -->|"Configure Rules"| BE
    A -->|"Connect Account"| MO
    MO -->|"OAuth Token"| BE
    
    A -->|"Initiate Payment"| RZ
    RZ -->|"Payment Webhook"| RZW
    RZW -->|"Verify Status"| BE
```

---

## 2. Core Feature Flows (Priority 1 - 4)

Here are the detailed interaction flows for the four priority features of InstaFlow.

### Feature 1: Keyword-Based Auto-DM to Comments (Main Feature)
**Description:** When a user comments a specific keyword (e.g., "guide") on a selected Instagram post, they automatically receive a pre-configured DM containing a message and a link.

```mermaid
sequenceDiagram
    autonumber
    actor Follower
    participant Instagram as Meta (Instagram)
    participant Backend as Your Backend
    participant DB as Database
    
    Follower->>Instagram: Comments "guide" on selected post
    Instagram->>Backend: Sends Webhook Event (comment added)
    Note over Backend: Extract post_id, comment_text, and follower_id
    Backend->>DB: Query automation rule where keyword = "guide" & post_id = matches
    alt Rule Found
        DB-->>Backend: Return message text & link (e.g., "Here is your guide: flow.com/guide")
        Backend->>DB: Query Meta Access Token for Creator's Account
        DB-->>Backend: Return Access Token
        Backend->>Instagram: POST /v17.0/me/messages (Send DM with link)
        Instagram->>Follower: Delivers DM to Inbox
        Backend->>DB: Log successful DM delivery
    else Rule Not Found
        Backend->>DB: Log "No matching rule found" (Stop)
    end
```

**Step-by-Step Flow:**
1. **Comment Detection:** A follower comments a keyword (e.g., "guide") on the creator's post.
2. **Webhook Trigger:** Instagram sends a secure HTTP POST notification (webhook) to your backend containing the comment text, post ID, and commenter's username.
3. **Keyword Matching:** The backend cleans the comment text and searches the database for a matching rule associated with that post ID and keyword.
4. **API Request:** If a match is found, the backend retrieves the creator's stored Meta Access Token and sends a request to the Meta Send API.
5. **DM Delivery:** Meta processes the request and sends the configured DM to the follower's inbox.
6. **Logging:** The backend records the delivery status (Success/Failure) in the database logs for analytics.

---

### Feature 2: Default DM Reply
**Description:** Send an instant, automated greeting or reply to any incoming DM when no specific keyword-based automation is triggered.

```mermaid
sequenceDiagram
    autonumber
    actor Follower
    participant Instagram as Meta (Instagram)
    participant Backend as Your Backend
    participant DB as Database

    Follower->>Instagram: Sends DM "Hello, I have a question"
    Instagram->>Backend: Sends Webhook Event (message received)
    Note over Backend: Check if message contains any active keyword
    Backend->>DB: Query keyword-specific DM rules
    alt Keyword Rule Found
        Note over Backend: Proceed to Feature 3 Flow
    else No Keyword Match
        Backend->>DB: Query Creator's Default Reply Settings
        DB-->>Backend: Default Reply (Enabled, Message Text)
        Backend->>Instagram: POST /v17.0/me/messages (Send Default DM)
        Instagram->>Follower: Delivers Default DM
        Backend->>DB: Log delivery
    end
```

**Step-by-Step Flow:**
1. **Incoming DM:** A follower sends a generic message (e.g., "Hi, what are your hours?") to the creator.
2. **Webhook Trigger:** Meta sends a webhook event representing a new message to the backend.
3. **Keyword Check:** The backend searches for matching keyword-based DM rules. Since none are found, it proceeds to check if a **Default Reply** is active for this creator.
4. **API Request:** The backend retrieves the default message template and sends a request to the Meta Messaging API.
5. **Log Outcome:** The backend saves the action in the log table to prevent spamming the same user multiple times in a short window.

---

### Feature 3: Auto-DM Keyword Link
**Description:** Automatically reply with a specific link and message when a follower sends a designated keyword directly to the creator's DM.

```mermaid
sequenceDiagram
    autonumber
    actor Follower
    participant Instagram as Meta (Instagram)
    participant Backend as Your Backend
    participant DB as Database

    Follower->>Instagram: Sends DM containing keyword "price"
    Instagram->>Backend: Sends Webhook Event (message received)
    Backend->>DB: Query DM automation rules where keyword = "price"
    alt Rule Found
        DB-->>Backend: Return link & message details
        Backend->>Instagram: POST /v17.0/me/messages (Send link DM)
        Instagram->>Follower: Delivers DM with link
        Backend->>DB: Log successful delivery
    else No Rule Found
        Note over Backend: Fallback to Default Reply (Feature 2)
    end
```

**Step-by-Step Flow:**
1. **Keyword in DM:** A user sends a message containing a specific keyword (e.g., "price") to the creator's DMs.
2. **Webhook Trigger:** Meta triggers a message webhook event to the backend.
3. **Database Query:** The backend parses the message and queries the database for a matching keyword rule specifically set up for DMs.
4. **Response Delivery:** If found, the backend makes an API call to Meta to send the link and message. If not found, it falls back to the Default Reply (Feature 2).
5. **Log Entry:** The transaction is logged for the creator's performance stats.

---

### Feature 4: Auto-Reply to All Comments
**Description:** Send a default automated DM and link to *every* person who comments on a specific post, regardless of what words they write.

```mermaid
sequenceDiagram
    autonumber
    actor Follower
    participant Instagram as Meta (Instagram)
    participant Backend as Your Backend
    participant DB as Database

    Follower->>Instagram: Comments "Amazing post!" (any text)
    Instagram->>Backend: Sends Webhook Event (comment added)
    Backend->>DB: Query if "Auto-Reply to All" is active for this post
    alt Active
        DB-->>Backend: Return general campaign message & link
        Backend->>Instagram: POST /v17.0/me/messages (Send DM)
        Instagram->>Follower: Delivers DM to follower
        Backend->>DB: Log delivery status
    end
```

**Step-by-Step Flow:**
1. **General Comment:** A follower comments anything (e.g., "Awesome photo!") on a selected post.
2. **Webhook Trigger:** Meta notifies the backend of the comment.
3. **Database Check:** The backend checks if the creator enabled "Auto-Reply to All" for that specific post.
4. **Message Dispatch:** The backend sends the general campaign message and link via the Meta API.
5. **Analytics update:** The execution is logged, allowing the creator to see their total message outbound metrics.

---

## 3. Meta APIs Integration

To interact with Meta's platform safely and correctly, we use three distinct touchpoints:

```
                            +--------------------+
                            |   Meta Platforms   |
                            +---------+----------+
                                      |
            (A) OAuth Connect         |         (B) Webhook (Incoming)
         +----------------------------+----------------------------+
         |                                                         |
         v                                                         v
+------------------+         +------------------+         +------------------+
|   Android App    |         |   Your Backend   |         |   Your Backend   |
| (Redirects User) |         | (Stores Token)   |         | (Processes Event)|
+------------------+         +------------------+         +------------------+
                                                                   |
                                                                   | (C) Send API (Outgoing)
                                                                   v
                                                          +------------------+
                                                          |  Meta Messaging  |
                                                          |  Sends DM to User|
                                                          +------------------+
```

1. **OAuth 2.0 (Account Connection):**
   * **When it happens:** When a creator logs in via the Android App and connects their Instagram Business account.
   * **How it works:** The app redirects the user to Meta's secure authorization page. Once the creator grants permission, Meta sends a short-lived token to our backend, which we exchange for a **Long-Lived Page Access Token** and store securely in the database.

2. **Webhooks (Incoming Events):**
   * **When it happens:** Every time someone comments on the creator's posts or sends them a DM.
   * **How it works:** Meta sends a secure HTTPS POST payload to our backend server. The backend parses this real-time notification to extract keywords and sender details.

3. **Instagram Messaging API (Outgoing Actions):**
   * **When it happens:** When our backend decides an automation rule is met and needs to send a DM.
   * **How it works:** The backend calls Meta's Graph API (`POST /me/messages`), authenticating with the creator's stored Access Token. Meta then delivers the DM to the customer.

---

## 4. Database Selection: Options & Analysis

A database is required to store user details, connected Instagram accounts, automation rules, payment history, and logs. Below is a comparison of database options to help make an informed choice.

### Database Comparison

| Feature | SQLite | MongoDB | PostgreSQL (Recommended) |
| :--- | :--- | :--- | :--- |
| **Type** | Relational (File-based) | Non-Relational (Document-based) | Relational (Server-based) |
| **Data Structure** | Structured Tables | Flexible JSON Documents | Structured Tables |
| **Relationship Enforcement** | Basic | Manual / Loose | Strict (Foreign Keys) |
| **Concurrency (Multi-User)** | Poor (locks on multiple writes) | High | Excellent |
| **Best Used For** | Mobile apps, local development | Chat logs, flexible/varying schemas | SaaS platforms, billing, subscriptions |

### Why PostgreSQL is the Best Choice for InstaFlow:
1. **Strict Relationships:** Our data is highly connected. An automation rule *must* belong to an Instagram account, a payment *must* belong to a user, and a log *must* reference a specific rule. PostgreSQL ensures that if a user is deleted, their rules are handled correctly (Referential Integrity), preventing broken data.
2. **Payment & Billing Safety:** Because we are integrating **Razorpay** for subscriptions, we need transactions to be 100% accurate. PostgreSQL uses ACID compliance, ensuring that a user's premium status and payment records are never half-saved or corrupted during a crash.
3. **Concurrency:** When multiple comments or DMs come in at the same second, PostgreSQL can easily handle thousands of read/write requests at once. SQLite, on the other hand, writes to a single file and would lock up, failing to respond to webhooks.

### Pairing with Prisma ORM:
Using **Prisma** alongside PostgreSQL simplifies database operations. It acts as a translator between our Node.js code and PostgreSQL, providing auto-generated database queries and maintaining a single schema file (`schema.prisma`) that acts as documentation for the database.

---

## 5. Hosting Strategy

To host the database and backend application for free during development and demonstration, we evaluate the following services.

### Database Hosting Options

1. **Neon (Highly Recommended)**
   * **What it is:** A modern, cloud-hosted PostgreSQL database.
   * **Pros:** Offers a permanent free tier (500 MB database), which is more than enough for thousands of rules and logs. It supports "database branching," allowing you to test database changes safely without breaking production data.
   * **Security Benefit for Interviews:** Neon only provides the database. This requires writing custom authentication code (JWT + password hashing using `bcrypt`) in the backend. Implementing authentication from scratch demonstrates core security skills to potential employers, rather than relying on pre-made service widgets.

2. **Supabase**
   * **What it is:** A comprehensive "Backend-as-a-Service" built on top of PostgreSQL.
   * **Pros:** Includes a permanent free tier with 500 MB storage, built-in user authentication services, and file storage.
   * **Cons:** Hides the underlying authentication logic. While faster to set up, it doesn't showcase backend coding skills as effectively during technical reviews.

3. **Aiven**
   * **What it is:** A cloud provider offering standard PostgreSQL hosting.
   * **Pros:** Clean, standard PostgreSQL database with a reliable free tier.
   * **Cons:** Lacks developer-friendly features like Neon's branching.

### App Hosting (Backend Server)
To run the Node.js backend server for free, we can use **Koyeb** or **Render**. These platforms connect directly to a GitHub repository, automatically building and redeploying the backend whenever code changes are pushed.

---

## 6. Future Roadmap (Optional Features)

* **Feature 5 (Story Reply Automation):** Automatically send a DM when a user mentions the creator in their Instagram Story or sends a reaction emoji to a Story.
* **Feature 6 (Interactive FAQs):** Set up structured quick-replies (e.g., button menus) inside the DM window to guide users through frequently asked questions.
