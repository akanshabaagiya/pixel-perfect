/** One block of documentation content. Text supports `code` and **bold** inline. */
export type DocBlock =
  | { p: string }
  | { h: string }
  | { h3: string }
  | { code: string; title?: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string; tone?: "info" | "tip" | "warning" };

/** How much of a documented capability is reachable in the product today. */
export type DocAvailability = "available" | "partial" | "unavailable";

export type DocPage = {
  slug: string;
  title: string;
  summary?: string | undefined;
  availability?: DocAvailability;
  /** Paragraphs or code blocks. Absent = documentation pending. */
  body?: DocBlock[];
};
export type DocSection = { title: string; pages: DocPage[] };

const s = (title: string, summary?: string) => ({
  slug: title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),
  title,
  summary,
});

const SECTIONS: DocSection[] = [
  {
    title: "Getting Started",
    pages: [
      {
        ...s("What is Kaarya?", "A complete overview of the open-source, self-hosted HRMS."),
        body: [
          {
            p: "Kaarya is an open-source, self-hostable Human Resource Management System (`AGPL-3.0-only`). Instead of running separate tools for every company or subsidiary, one Kaarya installation lets you manage multiple independent companies (**entities**) from a single deployment on infrastructure you control.",
          },
          { h: "Everything Kaarya includes" },
          {
            p: "Every entity gets isolated employee data, custom branding, role-based access permissions, and modular workflows tailored to how your team operates:",
          },
          {
            table: {
              head: ["Area", "What Kaarya handles"],
              rows: [
                [
                  "**Multi-Entity Workspace & Access**",
                  "One installation (`/{entity-slug}` per company) administered centrally at `/superadmin`, with customizable job-title permissions, access scopes, column-level field masking, custom profile fields, and full Activity Logs.",
                ],
                [
                  "**People, Onboarding & Exits**",
                  "Employee directory, email invitations, bulk CSV/Excel onboarding, verified employee & identity documents, profile change requests, interactive org chart, cost & revenue centers, and a 5-stage exit/offboarding pipeline.",
                ],
                [
                  "**Time, Attendance & Biometrics**",
                  "Web check-in/out, shift schedules, bulk attendance upload, regularizations, and real-time **eSSL / ZKTeco** biometric device sync (`/iclock`).",
                ],
                [
                  "**Leave, Comp-Off & Holidays**",
                  "Custom leave types with annual/monthly/quarterly accrual, balance ledgers, comp-off requests/credits, multi-country holiday calendars, and team approval queues.",
                ],
                [
                  "**Payroll, Payslips & Form 16**",
                  "Salary components and CTC templates, scheduled revisions, monthly payroll runs (proration, LOP, and retroactive arrears), itemized PDF payslips, bulk ZIP downloads, payroll period locks, and Form 16 distribution.",
                ],
                [
                  "**Reimbursements (In-house or Billables)**",
                  "In-house expense claims with policy limits & receipts, or pull sync from external expense tools such as **Billables** — flowing through review, finance thresholds, and automatic payroll payout.",
                ],
                [
                  "**Policies, Requests & Recognition**",
                  "Company handbook policies with read acknowledgements, scheduled announcements, unified **My Requests** tracking, and monthly **Rewards & Recognition** (nominations, voting, and winners).",
                ],
              ],
            },
          },
          { h: "How a Kaarya installation is organized" },
          {
            p: "Kaarya cleanly separates server-level administration from day-to-day company HR:",
          },
          {
            table: {
              head: ["Application", "URL", "Used by", "Purpose"],
              rows: [
                [
                  "Superadmin",
                  "`/superadmin`",
                  "Instance superadmins",
                  "First-run setup, creating/suspending entities, branding, shared departments/titles/levels, holiday calendars, default policies, Google sign-in, and SMTP settings",
                ],
                [
                  "Entity workspace",
                  "`/` (sign-in) and `/{entity-slug}`",
                  "Entity admins, HR, Finance, managers, and employees",
                  "Day-to-day HR operations: directory, attendance, leave, payroll runs, payslips, reimbursements, policies, rewards, and exit cases",
                ],
              ],
            },
          },
          { h: "Who Kaarya is built for" },
          {
            list: [
              "**Growing multi-entity groups:** Manage parent companies, subsidiaries, or regional entities without mixing employee records, payroll runs, or policies.",
              "**HR & People Ops teams:** Automate onboarding, leave ledgers, policy sign-offs, biometric attendance, and structured offboarding from one workspace.",
              "**Finance teams:** Build transparent CTC templates, review expenses (native or synced from **Billables**), run monthly payroll cleanly, and publish Form 16 PDFs.",
              "**Self-hosters & engineers:** Deploy on any Docker host, VM, or Kubernetes cluster with MySQL 8.4 and local or S3-compatible storage (GCS, AWS S3, MinIO, R2).",
            ],
          },
          { h: "Current capability status" },
          {
            table: {
              head: ["Capability", "Status"],
              rows: [
                ["People directory, invites, bulk onboarding, profiles & documents", "Available"],
                [
                  "Leave types, balance ledgers, comp-off, holiday calendars & approvals",
                  "Available",
                ],
                [
                  "Attendance tracking, shifts, regularizations, bulk upload & eSSL ADMS",
                  "Available",
                ],
                [
                  "Salary components, CTC templates, payroll runs, PDF payslips & Form 16",
                  "Available",
                ],
                [
                  "Reimbursement claims, multi-level review, payroll payouts & external sync (Billables)",
                  "Available",
                ],
                ["Exit & offboarding pipeline (clearance, notice policy, settlement)", "Available"],
                ["Policies, acknowledgements, announcements, org chart & My Requests", "Available"],
                ["Rewards & recognition (monthly nominations, voting & winners)", "Available"],
                [
                  "Statutory compliance, legal entities, schemes & filings",
                  "Partially available (API-backed)",
                ],
              ],
            },
          },
        ],
      },
      {
        ...s("Concepts and terminology", "Key terms used across Kaarya."),
        body: [
          {
            p: "Kaarya uses a consistent vocabulary across the Superadmin app, the entity workspace, and the HTTP API. Several terms differ from other HR systems, so review this page before configuring an installation.",
          },
          { h: "Tenancy" },
          {
            table: {
              head: ["Term", "Meaning"],
              rows: [
                [
                  "Organization (Instance)",
                  "The whole Kaarya installation (`Instance` row). There is one per deployment, administered from `/superadmin`.",
                ],
                [
                  "Superadmin",
                  "A person who administers the installation itself. The first Google account to complete setup becomes the **Superadmin owner** and can invite staff with panel-level permissions.",
                ],
                [
                  "Entity",
                  "A company or business unit inside the installation, with its own workspace, people, and settings. Stored as `Organization` in the database and API (`x-organization-id`).",
                ],
                [
                  "Entity admin",
                  "The administrator of an entity, assigned from Superadmin. Holds every permission inside that entity.",
                ],
                [
                  "Legal entity",
                  "A statutory registration inside an entity (for compliance and Form 16), distinct from the workspace entity.",
                ],
              ],
            },
          },
          { h: "People and structure" },
          {
            table: {
              head: ["Term", "Meaning"],
              rows: [
                [
                  "Department",
                  "A group of job titles. Defined in Superadmin and provisioned to entities.",
                ],
                [
                  "Job title",
                  "A position inside a department (`Designation` in the schema). Access permissions attach to job titles.",
                ],
                ["Level", "A seniority band such as L1 or L2 (`SalaryGrade`), ordered by rank."],
                ["Employee type", "Full-time, Part-time, Contract, Intern, or custom types."],
                [
                  "Cost & revenue centers",
                  "Entity-level accounting tags assigned to employees with history.",
                ],
                ["Shift", "Working hours, working days, and break duration used by attendance."],
                [
                  "Reporting manager",
                  "The person an employee reports to. Must hold leave or attendance approval permission.",
                ],
              ],
            },
          },
          { h: "Access & Privacy" },
          {
            table: {
              head: ["Term", "Meaning"],
              rows: [
                ["Permission", "A single capability such as `leave.approve` or `people.edit`."],
                [
                  "Access scope",
                  "How far a permission reaches: self, team (reporting line), department, or the whole entity.",
                ],
                [
                  "Sensitive field",
                  "A profile, statutory, or salary value masked by default until a permitted user reveals it (optionally with an audited reason).",
                ],
              ],
            },
          },
          { h: "Pay, Attendance & Recognition" },
          {
            table: {
              head: ["Term", "Meaning"],
              rows: [
                ["CTC", "Cost to company: yearly total of earnings and employer contributions."],
                [
                  "Salary component & template",
                  "Line items (Basic, HRA, PF) and reusable rules that split a CTC.",
                ],
                [
                  "Payroll run & payslip",
                  "Monthly entity payroll batch generating downloadable PDF payslips and Form 16 access.",
                ],
                [
                  "ADMS (`/iclock`)",
                  "Push protocol used by eSSL / ZKTeco biometric terminals to send punches in real time.",
                ],
                [
                  "Reimbursement mode",
                  "Either in-house claim submission or HTTPS pull sync from an external expense provider.",
                ],
                [
                  "Rewards cycle",
                  "Monthly recognition cycle for peer nominations, voting, and announced winners.",
                ],
              ],
            },
          },
        ],
      },
      {
        ...s("Quick start", "Clone and run Kaarya locally in minutes."),
        body: [
          {
            p: "Run Kaarya locally using Docker for the database and test email inbox, and `pnpm` to run the API and web apps.",
          },
          { h: "Prerequisites" },
          {
            list: [
              "**Node.js** `22+` (CI runs Node `24`)",
              "**pnpm** `11+` (run `corepack enable` once after installing Node)",
              "**Docker & Docker Compose** (or an existing MySQL 8.4 database)",
              "**Git**",
            ],
          },
          { h: "Step 1 — Clone, install, and start MySQL + Mailpit" },
          {
            note: "`docker compose up -d` starts MySQL 8.4 (database `hrms`, user `hrms`, password `hrms`) and Mailpit (a local inbox UI at `http://localhost:8025` for testing emails). Next, you'll configure `apps/api/.env` and start Kaarya with `pnpm dev`.",
            tone: "info",
          },
          {
            code: `git clone https://github.com/mittarv/Kaarya.git
cd Kaarya
corepack enable
pnpm install
docker compose up -d
cp apps/api/.env.example apps/api/.env`,
            title: "1. Download and start Docker services",
          },
          { h: "Step 2 — Enable local email and Google sign-in in apps/api/.env" },
          {
            p: "Database connection settings in `apps/api/.env` already match Docker out of the box. Before running `pnpm dev`, uncomment these two optional blocks inside `apps/api/.env`:",
          },
          { h3: "A. Local email inbox (recommended)" },
          {
            p: "So employee invitations and 6-digit login codes appear inside Mailpit (`http://localhost:8025`) instead of being skipped, uncomment these lines in `apps/api/.env`:",
          },
          {
            code: `SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_FROM_EMAIL=noreply@localhost
SMTP_FROM_NAME=Kaarya HRMS`,
            title: "apps/api/.env (Mailpit)",
          },
          { h3: "B. Google Sign-In for first-run Superadmin setup" },
          {
            p: "Opening `/superadmin` for the first time asks you to sign in with Google to create the instance owner. Leaving Google Sign-In unconfigured in `apps/api/.env` disables the signup button on `/superadmin`. Set up a Google Cloud OAuth 2.0 Web Client and uncomment `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`:",
          },
          {
            steps: [
              "Open Google Cloud Console (**APIs & Services → Credentials → Create Credentials → OAuth client ID → Web application**).",
              "Under **Authorized redirect URIs**, add `http://localhost:3000/superadmin/auth/complete` (and `http://localhost:3000/login/google/callback` if you also test employee Google sign-in).",
              "Copy the generated Client ID and Client Secret into `apps/api/.env`.",
            ],
          },
          {
            code: `GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret`,
            title: "apps/api/.env (Google sign-in)",
          },
          {
            note: "On public `https://` deployments that leave `GOOGLE_CLIENT_ID` unset initially, `GOOGLE_AUTH_RELAY_URL` (`https://hrms-google-auth.mitarv.com`) can provide a zero-config onboarding fallback until you add your own OAuth credentials. That fallback service is not open source and rejects `http://localhost`, so local development always uses your own Google Cloud OAuth client.",
          },
          { h: "Step 3 — Initialize the database and start Kaarya" },
          {
            code: `pnpm db:migrate
pnpm db:seed
pnpm dev`,
            title: "2. Migrate and run",
          },
          {
            note: "Deploying beyond localhost? Generate a unique `JWT_SECRET` (at least 16 characters) via `openssl rand -base64 48` before starting in production.",
            tone: "warning",
          },
          { h: "Step 4 — Open Kaarya and create your first company (entity)" },
          {
            table: {
              head: ["App", "Local URL", "What it does"],
              rows: [
                [
                  "**Superadmin**",
                  "`http://localhost:3000/superadmin`",
                  "**Start here:** sign in with Google as the Superadmin owner, then create your first entity",
                ],
                [
                  "**Company Workspace**",
                  "`http://localhost:3000`",
                  "Sign in page for Entity Admins, HR, Finance, and Employees (`/{entity-slug}`)",
                ],
                ["**Backend API**", "`http://localhost:4000`", "HTTP API (`GET /health`)"],
                [
                  "**Mailpit Inbox**",
                  "`http://localhost:8025`",
                  "Read local login OTP codes and invitation links",
                ],
              ],
            },
          },
          {
            steps: [
              "Open `http://localhost:3000/superadmin` and sign in with Google — that first account becomes the **Superadmin owner**.",
              "Enter a name for your installation when prompted.",
              "Open **Workforce setup → Organization structure** and add at least one department and job title.",
              "Open **Organization → Entities → Add entity** to create your first company and invite its Entity Admin.",
              "Open Mailpit at `http://localhost:8025`, click the invitation link, and sign in at `http://localhost:3000`.",
            ],
          },
          { h: "Changing default ports" },
          {
            p: "If ports `3000`, `3001`, or `4000` are busy, dev servers stop with an error instead of switching ports silently. Pass matching port and URL settings so proxies and Google login redirects stay aligned:",
          },
          {
            code: `WEB_PORT=3100 SUPERADMIN_PORT=3101 API_PORT=4100 PORT=4100 \\
  WEB_APP_URL=http://localhost:3100 \\
  SUPERADMIN_APP_URL=http://localhost:3100/superadmin \\
  APP_URL=http://localhost:3100 \\
  pnpm dev`,
            title: "Custom ports example",
          },
        ],
      },
    ],
  },
  {
    title: "Self-hosting",
    pages: [
      {
        ...s("Requirements", "What you need to run Kaarya in production."),
        body: [
          { h: "Software & Infrastructure" },
          {
            table: {
              head: ["Component", "Requirement", "Notes"],
              rows: [
                [
                  "Node.js",
                  "`22+` (CI uses `24`)",
                  "Required when building/running from source. Official container images bundle Node 22.",
                ],
                ["pnpm", "`11+`", "Required when building from source."],
                [
                  "MySQL",
                  "`8.4` (`8.x`)",
                  "Use `utf8mb4`, `utf8mb4_0900_ai_ci`, and `STRICT_TRANS_TABLES`, matching `docker-compose.yml`.",
                ],
                [
                  "SMTP server",
                  "Required",
                  "OTP codes, invitations, and notifications are sent by email. Adding an entity requires SMTP.",
                ],
                [
                  "Reverse proxy",
                  "Required in production",
                  "Terminates HTTPS and routes `/api`, `/iclock`, and `/uploads` to the API on the same origin as the SPAs.",
                ],
                [
                  "File storage",
                  "Local disk or S3-compatible bucket",
                  "Stores logos, private employee documents, tax forms, and receipts. See **File storage**.",
                ],
                [
                  "Google OAuth",
                  "Required for Superadmin",
                  "Your own Google Cloud OAuth 2.0 client (`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` in `.env` or Superadmin UI). Public `https://` installs can optionally start with `GOOGLE_AUTH_RELAY_URL` until custom credentials are saved.",
                ],
                [
                  "Biometric network",
                  "Optional (for eSSL ADMS)",
                  "Older eSSL terminals often require a DNS-only HTTP `:80` host (`BIOMETRIC_ADMS_HOST`) bypassing Cloudflare TLS 1.3.",
                ],
              ],
            },
          },
          { h: "Sizing & Scaling" },
          {
            p: "The API is a single stateless Node.js process plus an in-process email outbox dispatcher. A small VM and managed MySQL instance comfortably support an initial deployment. When using `STORAGE_DRIVER=local`, run a single API replica (or share an RWX volume); switch to `STORAGE_DRIVER=s3` to scale the API horizontally across multiple replicas.",
          },
        ],
      },
      {
        ...s("Installation", "Choose how to deploy Kaarya."),
        body: [
          {
            p: "A production deployment has four components: MySQL 8.4, the API service (`@hrms/api`), the two static Vite SPAs (`apps/web` and `apps/superadmin`), and a reverse proxy placing them under one public origin.",
          },
          {
            table: {
              head: ["Method", "Best for", "Guide"],
              rows: [
                [
                  "Docker images",
                  "Most production deployments (VM, Cloud Run, Kubernetes)",
                  "Docker installation",
                ],
                ["From source", "Bare-metal servers without containers", "Manual installation"],
                ["`pnpm dev`", "Local development and contributor testing", "Quick start"],
              ],
            },
          },
          { h: "Reverse proxy routing" },
          {
            p: "Serve everything behind one hostname so auth cookies, CORS, and relative API calls work seamlessly:",
          },
          {
            table: {
              head: ["Path", "Upstream", "Notes"],
              rows: [
                [
                  "`/` and `/{entity-slug}`",
                  "Frontend (`hrms-frontend:8080`)",
                  "Organization SPA (`index.html` fallback)",
                ],
                [
                  "`/superadmin`",
                  "Frontend (`hrms-frontend:8080`)",
                  "Superadmin SPA (`/superadmin/index.html` fallback)",
                ],
                ["`/api`", "API (`hrms-api:4000`)", "HTTP REST API & SSE event stream"],
                [
                  "`/iclock`",
                  "API (`hrms-api:4000`)",
                  "Optional: eSSL / ZKTeco ADMS biometric push",
                ],
                ["`/uploads`", "API (`hrms-api:4000`)", "Needed only when `STORAGE_DRIVER=local`"],
              ],
            },
          },
          { h: "After installing" },
          {
            steps: [
              "Apply database migrations before starting the API (`hrms-api-migrate` or `pnpm db:deploy`).",
              "Optionally run `pnpm db:seed` to populate the country catalog.",
              "Open `/superadmin` and complete first-run setup with Google.",
              "Configure SMTP under **Emails & notifications** (if not supplied via env).",
              "Add departments & job titles, then create your first entity.",
            ],
          },
        ],
      },
      {
        ...s("Docker installation", "Build and run production Docker images."),
        body: [
          {
            note: "The root `docker-compose.yml` runs local development infrastructure only (`mysql` and `mailpit`). Production deployments use the multi-stage Dockerfiles in `docker/`.",
            tone: "warning",
          },
          { h: "1. Build production images" },
          { p: "Build from the repository root:" },
          {
            code: `docker build -f docker/api.Dockerfile --target api -t hrms-api .
docker build -f docker/api.Dockerfile --target migrate -t hrms-api-migrate .
docker build -f docker/frontend.Dockerfile -t hrms-frontend .`,
            title: "Build images",
          },
          {
            table: {
              head: ["Image", "Runs", "Port"],
              rows: [
                [
                  "`hrms-api`",
                  "Express API (`node dist/main.js`) as unprivileged `node` user",
                  "`4000`",
                ],
                ["`hrms-api-migrate`", "`prisma migrate deploy`, then exits cleanly", "—"],
                [
                  "`hrms-frontend`",
                  "`nginx-unprivileged` serving organization app at `/` and superadmin at `/superadmin/`",
                  "`8080`",
                ],
              ],
            },
          },
          { h: "2. Run database migrations" },
          { p: "Run the migration image before starting the API and after every upgrade:" },
          {
            code: 'docker run --rm -e DATABASE_URL="$DATABASE_URL" hrms-api-migrate',
            title: "Migrate",
          },
          { h: "3. Start the containers" },
          {
            p: "Start `hrms-api` with `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `WEB_APP_URL`, and `SUPERADMIN_APP_URL` (same origin, e.g. `https://hr.example.com` and `https://hr.example.com/superadmin`), plus your `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (or `GOOGLE_AUTH_RELAY_URL` for initial hosted `https://` onboarding), `STORAGE_DRIVER`, and `SMTP_*` configuration.",
          },
          {
            p: "Mount `/app/uploads` as a persistent volume if using `STORAGE_DRIVER=local`, or configure `STORAGE_DRIVER=s3` for stateless containers. Place Nginx, Caddy, Traefik, or Cloud Load Balancer in front of `hrms-api:4000` (`/api`, `/iclock`, `/uploads`) and `hrms-frontend:8080` (`/`, `/superadmin`).",
          },
          { h: "4. Health checks" },
          {
            table: {
              head: ["Endpoint", "Purpose"],
              rows: [
                ["`GET /health`", "Process liveness probe"],
                ["`GET /api/v1/health`", "Liveness probe under API prefix"],
                [
                  "`GET /api/v1/health/ready`",
                  "Readiness probe — queries MySQL and returns `503` if unreachable",
                ],
              ],
            },
          },
        ],
      },
      {
        ...s("Manual installation", "Build and run Kaarya from source without Docker."),
        body: [
          { p: "Use this method on Linux/macOS servers running Node.js 22+ directly." },
          {
            code: `git clone https://github.com/mittarv/Kaarya.git
cd Kaarya
corepack enable
cp apps/api/.env.example apps/api/.env   # edit production values before install
pnpm install --frozen-lockfile
pnpm build
pnpm db:deploy
pnpm db:seed
NODE_ENV=production pnpm --filter @hrms/api start`,
            title: "Terminal",
          },
          {
            note: "`pnpm install` triggers `prisma generate` via postinstall, which expects `DATABASE_URL` in `apps/api/.env`. Create `.env` before installing.",
          },
          { h: "Serve the web apps" },
          {
            p: "`pnpm build` outputs static bundles to `apps/web/dist` and `apps/superadmin/dist`. Configure Nginx to serve `apps/web/dist` at `/` and `apps/superadmin/dist` at `/superadmin/`, falling back to each app's `index.html`. See `docker/nginx/spa.conf` for the exact configuration.",
          },
          { h: "Process supervision" },
          {
            p: "Run `@hrms/api` under `systemd` or a process manager with `NODE_ENV=production` so it restarts automatically on failure or reboot.",
          },
        ],
      },
      {
        ...s("Environment configuration", "Every setting the API reads from its environment."),
        body: [
          {
            p: "The API validates all variables at startup via Zod (`apps/api/src/config/env.ts`) and exits with `Invalid environment configuration` if required settings are missing or malformed. See `apps/api/.env.example` for an annotated template.",
          },
          { h: "Core" },
          {
            table: {
              head: ["Variable", "Required", "Description"],
              rows: [
                [
                  "`NODE_ENV`",
                  "No",
                  "`development`, `test`, or `production`. Default `development`.",
                ],
                ["`PORT`", "No", "API listening port. Default `4000`."],
                [
                  "`DATABASE_URL`",
                  "Yes",
                  "MySQL connection URI (`mysql://user:pass@host:3306/db`). Alternatively set `DATABASE_HRMS_USER`, `DATABASE_HRMS_PASSWORD`, `DATABASE_HRMS_HOST`, `DATABASE_HRMS_PORT`, and `DATABASE_HRMS_NAME`.",
                ],
                [
                  "`JWT_SECRET`",
                  "Yes",
                  "Minimum 16 characters. Signs session JWTs and encrypts stored secrets.",
                ],
              ],
            },
          },
          {
            note: "`JWT_SECRET` also derives the AES-256-GCM key used for stored OAuth/SMTP secrets. Rotating or changing it signs users out and makes previously stored DB client secrets unreadable (requiring re-entry in Superadmin or `.env` configuration).",
            tone: "warning",
          },
          { h: "Public URLs" },
          {
            table: {
              head: ["Variable", "Default", "Description"],
              rows: [
                [
                  "`WEB_APP_URL`",
                  "`http://localhost:3000`",
                  "Entity workspace origin (CORS & entity OAuth callback).",
                ],
                [
                  "`SUPERADMIN_APP_URL`",
                  "`http://localhost:3000/superadmin`",
                  "Superadmin origin (CORS & Superadmin OAuth callback).",
                ],
                [
                  "`APP_URL`",
                  "Same as `WEB_APP_URL`",
                  "Base URL for invitation links (`/invite/{token}`).",
                ],
              ],
            },
          },
          { h: "Email (SMTP)" },
          {
            table: {
              head: ["Variable", "Default", "Description"],
              rows: [
                [
                  "`SMTP_HOST`",
                  "`smtp.gmail.com`",
                  "SMTP hostname (setting `SMTP_HOST` or `SMTP_USER`+`SMTP_PASS` enables env SMTP).",
                ],
                ["`SMTP_PORT`", "`587`", "Port `465` uses implicit TLS; `587` uses STARTTLS."],
                ["`SMTP_USERNAME` / `SMTP_USER`", "—", "SMTP username."],
                ["`SMTP_PASSWORD` / `SMTP_PASS`", "—", "SMTP password."],
                ["`SMTP_FROM_EMAIL`", "`SMTP_USER`", "Sender address."],
                ["`SMTP_FROM_NAME`", "`Kaarya`", "Sender display name."],
              ],
            },
          },
          {
            p: "Environment SMTP variables always take precedence over the Superadmin database row, which becomes read-only in the UI and is never overwritten.",
          },
          { h: "Google sign-in" },
          {
            table: {
              head: ["Variable", "Description"],
              rows: [
                [
                  "`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`",
                  "Your Google Cloud OAuth 2.0 client credentials. Always used when set (overrides Superadmin DB settings and any hosted onboarding fallback).",
                ],
                [
                  "`GOOGLE_AUTH_RELAY_URL`, `GOOGLE_AUTH_RELAY_ISSUER_URL`",
                  "Optional internal/hosted onboarding fallback (`https://hrms-google-auth.mitarv.com`) for public `https://` deployments before your own OAuth credentials are configured. Only active when `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` are not set; issuer defaults to `GOOGLE_AUTH_RELAY_URL`.",
                ],
              ],
            },
          },
          { h: "File storage" },
          {
            table: {
              head: ["Variable", "Description"],
              rows: [
                ["`STORAGE_DRIVER`", "`local` (default) or `s3`."],
                [
                  "`UPLOAD_ROOT`",
                  "Local directory for uploads. Default `uploads` (`/app/uploads` in Docker).",
                ],
                [
                  "`S3_BUCKET`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_PUBLIC_URL_BASE`",
                  "Required when `STORAGE_DRIVER=s3`. `S3_PUBLIC_URL_BASE` must be an absolute URL without a trailing slash.",
                ],
                [
                  "`S3_ENDPOINT`, `S3_FORCE_PATH_STYLE`",
                  "Optional S3-compatible endpoint settings for GCS (`https://storage.googleapis.com`), MinIO, or Cloudflare R2.",
                ],
              ],
            },
          },
          { h: "Biometric ADMS & Local Dev" },
          {
            table: {
              head: ["Variable", "Description"],
              rows: [
                [
                  "`BIOMETRIC_ADMS_HOST`",
                  "Explicit hostname (optional `:port`) shown in Attendance → Biometric setup instead of guessing from `Host` headers. Useful for a DNS-only HTTP `:80` record for older eSSL firmware.",
                ],
                [
                  "`BIOMETRIC_ADMS_HTTPS`",
                  "Set to `0` or `1` to force HTTP vs HTTPS guidance when `BIOMETRIC_ADMS_HOST` omits scheme.",
                ],
                [
                  "`WEB_PORT`, `SUPERADMIN_PORT`, `API_PORT`",
                  "Dev-only Vite ports (`3000`, `3001`, `4000` defaults). Ignored in production builds.",
                ],
              ],
            },
          },
        ],
      },
      {
        ...s("File storage", "Where Kaarya keeps logos, private documents, and receipts."),
        body: [
          {
            p: "Kaarya stores entity logos, private employee documents, tax/Form 16 PDFs, comp-off proofs, and reimbursement receipts through a pluggable driver selected by `STORAGE_DRIVER`.",
          },
          {
            table: {
              head: ["Driver", "Public logos", "Private docs & receipts", "Best for"],
              rows: [
                [
                  "`local` (default)",
                  "Served at `/uploads/orgs/...`",
                  "Served only via authenticated API routes (`/uploads` blocks private subpaths)",
                  "Docker Compose, single VM (1 API replica)",
                ],
                [
                  "`s3`",
                  "Served from `S3_PUBLIC_URL_BASE`",
                  "Streamed privately by API using S3 SDK credentials",
                  "Multi-replica APIs, GCS, AWS S3, MinIO, R2",
                ],
              ],
            },
          },
          { h: "Provider examples" },
          {
            code: `# Google Cloud Storage (via S3 Interoperability HMAC keys)
STORAGE_DRIVER=s3
S3_BUCKET=karya-hrms-uploads
S3_REGION=auto
S3_ENDPOINT=https://storage.googleapis.com
S3_ACCESS_KEY_ID=<gcs-hmac-key>
S3_SECRET_ACCESS_KEY=<gcs-hmac-secret>
S3_PUBLIC_URL_BASE=https://storage.googleapis.com/karya-hrms-uploads
S3_FORCE_PATH_STYLE=false`,
            title: "GCS (S3-compatible)",
          },
          {
            code: `# Self-hosted MinIO
STORAGE_DRIVER=s3
S3_BUCKET=hrms-uploads
S3_REGION=us-east-1
S3_ENDPOINT=http://minio:9000
S3_ACCESS_KEY_ID=minioadmin
S3_SECRET_ACCESS_KEY=minioadmin
S3_PUBLIC_URL_BASE=https://hrms.example.com/hrms-uploads
S3_FORCE_PATH_STYLE=true`,
            title: "MinIO",
          },
          { h: "Upload limits & isolation" },
          {
            list: [
              "Logos: PNG, JPEG, WebP, or SVG up to `1.5 MB`.",
              "Employee documents: PDF, DOCX, JPG, or PNG (`1 KB` to `10 MB`).",
              "Reimbursement receipts & Form 16 PDFs: up to `10 MB`.",
              "Every key is partitioned under `orgs/{entityId}/...` and `/uploads` explicitly returns `404` for private paths (`/employees/`, `/tax-documents/`, `/comp-off/`, `/reimbursement/`, `/employee-requests/`, `/company-policies/`, `/handbook-policies/`) so private files are never exposed unauthenticated.",
            ],
          },
        ],
      },
      {
        ...s("Email and SMTP", "Configure outgoing email for sign-in codes and notifications."),
        body: [
          {
            p: "Email is required for OTP sign-in codes, invitations, policy reminders, and workflow notifications. Superadmin blocks creating an entity until SMTP is configured.",
          },
          { h: "Configuration precedence" },
          {
            table: {
              head: ["Source", "How", "Precedence"],
              rows: [
                [
                  "Environment",
                  "Set `SMTP_HOST` (or `SMTP_USER` + `SMTP_PASS`) on the API",
                  "**Highest.** Superadmin UI marks SMTP as environment-managed and read-only.",
                ],
                [
                  "Superadmin UI",
                  "**Security and access → Emails & notifications** + **Test SMTP**",
                  "Used when environment SMTP is unset.",
                ],
              ],
            },
          },
          { h: "Outbox queue & retries" },
          {
            p: "Emails are queued in `hrms_ce_notifications` and dispatched asynchronously every few seconds by the API outbox worker with retry backoff at 1, 5, 30, and 120 minutes. Delivered rows are pruned after 30 days.",
          },
          { h: "Local development with Mailpit" },
          {
            p: "`docker compose up -d` starts Mailpit (`1025` SMTP, `8025` Web UI). Uncomment `SMTP_HOST=localhost`, `SMTP_PORT=1025`, `SMTP_FROM_EMAIL=noreply@localhost`, and `SMTP_FROM_NAME=Kaarya HRMS` in `apps/api/.env` to capture all emails locally.",
          },
        ],
      },
      {
        ...s("Google sign-in", "How superadmins and employees sign in with Google."),
        body: [
          { h: "Superadmins (Recommended: Your Own Google Cloud OAuth Client)" },
          {
            p: "Superadmins always authenticate with Google. For self-hosted deployments and all local development, configure your own Google Cloud OAuth 2.0 Web Client by setting `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `apps/api/.env` (or saving them under Superadmin **Security and access → Google Sign-in**):",
          },
          {
            steps: [
              "In Google Cloud Console, create an OAuth 2.0 Client ID (**Web application**).",
              "Add `{SUPERADMIN_APP_URL}/auth/complete` (for example `http://localhost:3000/superadmin/auth/complete` or `https://hr.example.com/superadmin/auth/complete`) under **Authorized redirect URIs**.",
              "Also add `{WEB_APP_URL}/login/google/callback` if employees will use Google sign-in.",
              "Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `apps/api/.env` or save them in Superadmin **Security and access → Google Sign-in**.",
            ],
          },
          { h: "Optional Hosted Onboarding Fallback" },
          {
            p: "To help public `https://` installations get started before setting up a Google Cloud OAuth app, `GOOGLE_AUTH_RELAY_URL` can point to MittArv's managed sign-in fallback (`https://hrms-google-auth.mitarv.com`). This service is internal (not part of the open-source repository to self-host) and only runs if no `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` is configured in `.env` or the database. As soon as you add your own Google OAuth credentials, Kaarya switches immediately to using your client directly.",
          },
          { h: "Settings Precedence" },
          {
            code: `Environment (GOOGLE_CLIENT_ID/SECRET)  ->  Instance DB row  ->  Hosted onboarding fallback (GOOGLE_AUTH_RELAY_URL, if configured)`,
            title: "Superadmin Google OAuth resolution",
          },
          { h: "Entity users" },
          {
            p: "Entity members sign in via 6-digit Email OTP by default (no Google setup required), and each entity can optionally enable or require Google sign-in. Entity Google sign-in registers `{WEB_APP_URL}/login/google/callback` and resolves credentials in order: **entity DB row → environment variables → instance DB row**.",
          },
        ],
      },
      {
        ...s("Upgrading", "Move an installation to a newer version safely."),
        body: [
          {
            note: "Upgrades follow the repository's release/default branch. Always back up the MySQL database and `JWT_SECRET`, and test migrations on a staging snapshot first.",
            tone: "warning",
          },
          {
            steps: [
              "Back up MySQL, uploaded files, and `.env` / secret manager values.",
              "Pull updated source or rebuild Docker images (`hrms-api`, `hrms-api-migrate`, `hrms-frontend`).",
              'Run `pnpm db:deploy` (or `docker run --rm -e DATABASE_URL="$DATABASE_URL" hrms-api-migrate`).',
              "Restart the API and reload the frontend bundle.",
              "Verify `GET /api/v1/health/ready` returns `200` and smoke-test `/superadmin` + one entity workspace.",
            ],
          },
        ],
      },
      {
        ...s("Backups", "Protect and restore your Kaarya data."),
        body: [
          {
            p: "Back up these three assets on a regular schedule and store copies off-host:",
          },
          {
            table: {
              head: ["Asset", "Contains", "How to back up"],
              rows: [
                [
                  "MySQL database",
                  "All entity HR records, payroll, audit logs & settings",
                  "`mysqldump --single-transaction --routines --triggers` or managed snapshots",
                ],
                [
                  "Uploaded files",
                  "Logos, employee documents, Form 16 PDFs & receipts",
                  "Sync `UPLOAD_ROOT` or enable S3/GCS object versioning",
                ],
                [
                  "Environment secrets",
                  "`JWT_SECRET` (required to decrypt stored DB secrets)",
                  "Encrypted backup in your secrets manager",
                ],
              ],
            },
          },
          {
            code: `mysqldump --single-transaction --routines --triggers \\
  -h <host> -u <user> -p <database> > kaarya-$(date +%F).sql`,
            title: "Database backup",
          },
        ],
      },
    ],
  },
  {
    title: "Core Concepts",
    pages: [
      {
        ...s(
          "Organization vs legal entity",
          "How Kaarya models the installation, entities, and legal entities.",
        ),
        body: [
          {
            p: "Kaarya keeps three scopes cleanly separated so multi-company groups do not mix administrative boundaries:",
          },
          {
            table: {
              head: ["Concept", "Scope", "Managed in"],
              rows: [
                [
                  "Organization (Instance)",
                  "Whole deployment: shared branding, catalog, holiday calendars & SMTP/OAuth defaults",
                  "Superadmin (`/superadmin`)",
                ],
                [
                  "Entity (`Organization` table)",
                  "Workspace for a company or business unit with isolated employees, payroll & policies",
                  "Created in Superadmin, operated at `/{entity-slug}`",
                ],
                [
                  "Legal entity",
                  "Statutory registration inside an entity assigned to employees with an effective date",
                  "Entity workspace / API",
                ],
              ],
            },
          },
          {
            p: "Entities can be suspended (blocking logins while preserving all historical data) or deleted permanently from Superadmin.",
          },
        ],
      },
      {
        ...s("Superadmin", "Administer the whole installation."),
        body: [
          {
            p: "The Superadmin app at `/superadmin` manages everything shared across entities. Superadmins authenticate with Google.",
          },
          {
            table: {
              head: ["Group", "Panel", "Purpose"],
              rows: [
                ["Organization", "Overview", "Installation metrics and entity summary"],
                [
                  "Organization",
                  "Entities",
                  "Create, edit, suspend, or delete entities, toggle modules, and assign Entity Admins",
                ],
                ["Organization", "Brand & appearance", "Installation name and theme palette"],
                [
                  "Workforce setup",
                  "Organization structure",
                  "Shared departments, job titles, levels, and employee types",
                ],
                [
                  "Workforce setup",
                  "Holiday calendars",
                  "Country holiday calendars assignable to entities",
                ],
                ["Workforce setup", "Policies", "Default handbook policies"],
                [
                  "Security and access",
                  "Google Sign-in",
                  "Your Google Cloud OAuth client (`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`) or fallback status",
                ],
                [
                  "Security and access",
                  "Emails & notifications",
                  "SMTP server, sender identity, and test email",
                ],
                [
                  "Security and access",
                  "Access & permissions",
                  "Superadmin staff accounts and panel grants",
                ],
              ],
            },
          },
          { h: "Direct sign-in" },
          {
            p: "Superadmin owners and authorized staff can open any entity workspace via **Direct sign-in** (using a synthetic `organization_superadmin` membership without appearing on the entity's employee roster). Every action is recorded in the entity's Activity Log.",
          },
        ],
      },
      {
        ...s("Departments", "Group job titles and employees."),
        body: [
          {
            p: "Departments are managed centrally in Superadmin under **Workforce setup → Organization structure → Departments** and synced to entities.",
          },
          {
            table: {
              head: ["Action", "Behavior"],
              rows: [
                [
                  "Deactivate",
                  "Hides the department from new employee onboarding while keeping historical records intact.",
                ],
                [
                  "Delete",
                  "Removes the department only when no active/historical job titles or employees depend on it.",
                ],
              ],
            },
          },
        ],
      },
      {
        ...s("Job titles", "Positions that carry access permissions."),
        body: [
          {
            p: "Job titles (`hrms_ce_designations`) belong to a department and carry role permissions inside each entity via **Admin → Access & Permissions**.",
          },
          {
            list: [
              "Names must be unique among live titles within the same department.",
              "Titles referenced by current or exited employees are soft-deleted (`deletedAt` + `parentKey` tombstoning) so historical records resolve cleanly while freeing the title name for reuse.",
              "A job title matching `HR Admin` automatically inherits the HR permission bundle (excluding admin-only settings and audit management).",
            ],
          },
        ],
      },
      {
        ...s("Levels and bands", "Seniority levels for employees."),
        body: [
          {
            p: "Levels (`SalaryGrade`) define seniority bands such as `L1`–`L5` with a name, unique code, rank ordering, and status. Level fields can be masked as sensitive per entity.",
          },
        ],
      },
      {
        ...s("Employment types", "Full-time, part-time, contract, and intern."),
        body: [
          {
            p: "Default employment types (`FT`, `PT`, `CT`, `IN`) are seeded per entity and customizable in Superadmin. Exit notice-period rules can be overridden per employment type.",
          },
        ],
      },
      {
        ...s("Access roles", "How Kaarya decides what each person can do."),
        body: [
          {
            p: "Routes never branch on hardcoded role names. Every API endpoint enforces fine-grained permissions from `apps/api/src/lib/permissions.ts` combined across four layers:",
          },
          {
            steps: [
              "**Baseline employee permissions:** Self-service dashboard, own profile, documents, leave/attendance, My Compensation, My Payslips, Form 16, My Requests, My Reimbursement, Policies, and Rewards voting.",
              "**Job title permissions:** Custom permission sets configured per job title under **Admin → Access & Permissions**.",
              "**HR Admin bundle:** Automatically granted to job titles matching `HR Admin` (excluding admin settings, permission management, and audit logs).",
              "**Entity Admin (`org_admin`):** Full entity access.",
            ],
          },
          {
            p: "Permissions also support **access scopes** (`self`, `team`, `department`, `organization`) enforced by service queries.",
          },
        ],
      },
      {
        ...s("Features per role", "What each persona sees in the entity workspace."),
        body: [
          {
            table: {
              head: ["Persona", "Sidebar & Key Modules"],
              rows: [
                [
                  "Employee",
                  "Dashboard · Time & Attendance (Attendance, Leave, Comp-Off, Holiday Calendar) · My Requests · People · Policies & Rewards · Pay & Benefits (My Compensation, My Payslips, Form 16, My Reimbursement)",
                ],
                ["Manager", "Employee workspace + Management (Leave & Attendance, Approvals)"],
                [
                  "HR Admin",
                  "Employee workspace + Management (People, Bulk Onboarding, Leave & Attendance, Biometric Devices, Approvals, Exit Cases, Policies & Rewards)",
                ],
                [
                  "Finance",
                  "Employee workspace + Finance (Salary Structure, Payroll Runs, Form 16 Bulk Upload, Reimbursements & Payouts)",
                ],
                [
                  "Entity Admin",
                  "Full workspace + Admin (Entity Profile, Cost/Revenue Centers, Access & Permissions, Activity Log, Field Sensitivity & Custom Fields)",
                ],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    title: "Guides by Persona",
    pages: [
      {
        ...s("Employee", "Everyday tasks for employees."),
        body: [
          {
            steps: [
              "Open your Kaarya URL, select your entity if you belong to multiple, and sign in via 6-digit Email OTP (10-minute expiry) or Google.",
              "Check in/out on the Dashboard or under **Attendance & Leave** (or punch on a synced eSSL biometric terminal).",
              "Apply for leave or comp-off credits, view holiday calendars, and track approval statuses.",
              "Download monthly **My Payslips**, access **Form 16**, submit **My Reimbursement** claims, participate in **Rewards** voting, and raise **My Requests**.",
            ],
          },
        ],
      },
      {
        ...s("Manager", "Approving leave, attendance, and following your team."),
        body: [
          {
            p: "Users whose job title holds leave or attendance approval permissions appear in the reporting manager selector and act on team requests under **Management → Approvals** and **Leave & Attendance**.",
          },
        ],
      },
      {
        ...s("HR", "Running people operations in an entity."),
        body: [
          {
            table: {
              head: ["Task", "Where"],
              rows: [
                [
                  "Single or bulk onboard employees",
                  "Management → People → Onboard Employee / Bulk Onboard",
                ],
                [
                  "Manage invitations, profiles & documents",
                  "People → Onboarding in progress / Employee Profile",
                ],
                [
                  "Configure leave types, shifts & biometric devices",
                  "Management → Leave & Attendance / Biometric",
                ],
                ["Import CSV/Excel attendance logs", "Management → Attendance → Upload Attendance"],
                ["Manage exit cases & clearances", "People → Exit & Offboarding"],
                ["Publish policies, announcements & rewards cycles", "Entity & Policies / Rewards"],
              ],
            },
          },
        ],
      },
      {
        ...s("Finance", "Salary structures, payroll runs, Form 16, and payouts."),
        body: [
          {
            p: "Finance users manage **Salary Components**, **Salary Templates**, employee **CTC assignments**, monthly **Payroll Runs** (draft → finalize → generate PDF payslips & ZIP exports), **Form 16** bulk/individual PDF uploads, and **Reimbursement** approvals & disbursements (or external sync).",
          },
        ],
      },
      {
        ...s("Admin", "Setting up and governing an entity."),
        body: [
          {
            steps: [
              "Follow the **Complete Entity setup** checklist on **Overview**.",
              "Fill in legal company profile, addresses, timezone, currency, and fiscal start under **Admin → Entity**.",
              "Assign permissions per job title under **Admin → Access & Permissions**.",
              "Configure field sensitivity masking rules, reveal reason requirements, and custom fields under **Admin → Settings**.",
              "Inspect and export up to 5,000 rows from **Activity Log** (with 1–3 year retention settings).",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Module Guides",
    pages: [
      {
        ...s("People and documents", "Directory, bulk onboarding, profiles, and documents."),
        body: [
          {
            p: "**People** manages active employees, pending invitations, bulk CSV/Excel onboarding imports with import history, interactive org charts, cost/revenue center assignments, and exited records.",
          },
          {
            p: "Employee documents (offer letters, ID proofs, contracts, education/experience certificates) and identity documents support upload, HR verification (`pending`, `verified`, `rejected`), and authenticated private downloads.",
          },
        ],
      },
      {
        ...s("Onboarding and offboarding", "Invites, bulk onboarding, and exit pipelines."),
        body: [
          {
            p: "New hires can be invited individually or in bulk via spreadsheet upload. Invitations carry a 7-day token and can be resent or revoked before acceptance.",
          },
          {
            p: "Exit cases progress through **Acknowledged → Notice → Clearance → Settlement → Closed**, calculating last working day from the entity's notice period policy (with per-employment-type overrides). Cases cannot close while the employee still has direct reports, heads a department, or is the sole entity admin.",
          },
        ],
      },
      {
        ...s(
          "Attendance and leave",
          "Check-ins, biometrics, leave ledgers, comp-off, and holidays.",
        ),
        body: [
          {
            list: [
              "**Web & Biometric Attendance:** Multiple check-in/out sessions per day, shift rules, regularizations, corrections, bulk CSV/Excel punch imports, and real-time **eSSL / ZKTeco ADMS** terminal sync.",
              "**Leave & Balance Ledger:** Custom leave types with annual/monthly/quarterly accrual, carry-forward caps, half-day support, negative-balance controls, HR adjustments, and payroll period locks.",
              "**Comp-Off:** Employees claim comp-off credits for off-day work (with optional proof attachment) and spend approved credits against leave requests.",
              "**Holiday Calendars:** Country calendars attached per entity and excluded automatically from leave day counts.",
            ],
          },
        ],
      },
      {
        ...s("Payroll", "CTC structures, payroll runs, LOP/arrears, payslips, and Form 16."),
        body: [
          {
            p: "Kaarya handles the full compensation-to-payslip workflow inside each entity under **Finance → Salary Structure** and **Finance → Payroll Runs**. Employees access their own salary breakup, monthly payslips, and tax forms under **Pay & Benefits**.",
          },
          { h: "1. Salary components" },
          {
            p: "Create reusable pay lines under **Finance → Salary Structure → Components** (`compensation.components.manage`). Each component has a type, a calculation method, and an optional default value:",
          },
          {
            table: {
              head: ["Type", "Counts toward CTC", "Examples"],
              rows: [
                ["**Earning**", "Yes", "Basic, HRA, Special Allowance, Bonus"],
                [
                  "**Employer contribution**",
                  "Yes",
                  "Employer PF, Employer ESI, Gratuity provision",
                ],
                [
                  "**Deduction**",
                  "No (withheld from gross pay)",
                  "Employee PF, Professional Tax, TDS",
                ],
              ],
            },
          },
          {
            table: {
              head: ["Calculation method", "Behavior", "Example"],
              rows: [
                ["**Percentage of CTC**", "Computes `%` of annual CTC", "Basic = `50%` of CTC"],
                [
                  "**Percentage of component**",
                  "Computes `%` of a referenced earning component",
                  "HRA = `40%` of Basic",
                ],
                [
                  "**Fixed amount**",
                  "Fixed annual amount regardless of CTC",
                  "Professional Tax = `2,400` / year",
                ],
                [
                  "**Balance of CTC**",
                  "Absorbs remaining CTC after all other earnings and employer contributions (one per template, earnings only)",
                  "Special Allowance = remainder of CTC",
                ],
              ],
            },
          },
          { h: "2. Salary templates" },
          {
            p: "Templates combine components into a reusable CTC breakup (`compensation.templates.manage`). Templates start as **draft** and show a live monthly/annual split preview for any test CTC. To activate a template, its earnings plus employer contributions must equal **100% of CTC** (or include a **Balance of CTC** component). Fixed-only templates always resolve to their fixed sum.",
          },
          { h: "3. Employee CTC & scheduled revisions" },
          {
            steps: [
              "Open **Finance → Salary Structure → Employee CTC** (`compensation.assign`) and select **Assign CTC** (or **Revise** on an existing employee).",
              "Choose an active template, enter the annual CTC, select the **effective date**, and optionally add a revision reason.",
              "Future-dated revisions stay scheduled and automatically become active on their effective date, while prior revisions remain in history.",
            ],
          },
          {
            note: "CTC amounts and component splits are masked as sensitive fields; revealing another employee's compensation requires `people.reveal_sensitive` and logs to the Activity Log.",
            tone: "info",
          },
          { h: "4. Monthly payroll runs & calculation engine" },
          {
            p: "Run monthly payroll from **Finance → Payroll Runs** (`payroll.create` / `payroll.edit`). You can run the current month (or any earlier month), but future months that have not started are blocked.",
          },
          {
            table: {
              head: ["Calculation input", "How Kaarya computes it"],
              rows: [
                [
                  "**Eligible roster**",
                  "Includes employed members (`isEmployed = true`) active during any part of the calendar month, including mid-month joiners/rejoiners and leavers up to `lastWorkingDay`. Non-employed admins are excluded; employees without an active CTC are listed in the excluded summary.",
                ],
                [
                  "**Stint proration**",
                  "Prorates monthly earnings/deductions by the employee's active employment stint days inside the billing month (handling rejoin stints cleanly).",
                ],
                [
                  "**Unpaid leave (LOP)**",
                  "Counts approved unpaid leave days falling on working days (weekly offs and entity holiday calendar dates are free; half-days count as `0.5`), plus any HR/Finance extra LOP overrides on the draft payslip.",
                ],
                [
                  "**Retroactive arrears**",
                  "When a compensation revision takes effect in an already-paid earlier month, Kaarya automatically calculates the net difference and adds it as arrears to the open payroll run.",
                ],
                [
                  "**Approved reimbursements**",
                  "Claims in **`ready_for_payout`** status (whether submitted in-house or synced from an external provider such as **Billables**) are automatically claimed onto the employee's draft payslip (`queued_for_payroll`) and added to `reimbursementTotal` and `netPay`.",
                ],
                [
                  "**Manual adjustments**",
                  "Finance can add taxable/non-taxable earning or deduction adjustment lines directly to any `draft` payslip.",
                ],
              ],
            },
          },
          { h: "5. Payslip lifecycle & actions" },
          {
            table: {
              head: ["Status", "Allowed actions", "Side effects"],
              rows: [
                [
                  "`draft`",
                  "**Recalculate**, **Edit LOP / Adjustments**, **Finalize**, **Skip**",
                  "Drafts are editable and recalculate against updated CTC, attendance/LOP, or newly approved reimbursement claims.",
                ],
                [
                  "`finalized`",
                  "**Reopen** (back to `draft`), **Publish**, **Skip**",
                  "Locks calculations prior to payout confirmation.",
                ],
                [
                  "`skipped`",
                  "**Restore** (back to `draft`)",
                  "Preserves any manual adjustments or LOP overrides, and releases any `queued_for_payroll` reimbursement claims back to `ready_for_payout` so they are never stuck.",
                ],
                [
                  "`published`",
                  "**Download PDF**, **Bulk ZIP**, **CSV Export**",
                  "Visible in **My Payslips**, notifies/emails the employee, and automatically marks all queued reimbursement claims on that payslip as **`paid`**.",
                ],
              ],
            },
          },
          { h: "6. Payroll period locks" },
          {
            p: "Once a completed month's payroll closes, locking the period (`PayrollPeriodLock` under **Attendance → Payroll locks**) blocks retrospective attendance edits, regularizations, and leave approvals for that month unless a user holds an override permission (`leave.payroll_exception` or `attendance.payroll_exception`).",
          },
          { h: "7. PDF payslips, bulk ZIP & Form 16" },
          {
            list: [
              "**Itemized PDFs & Bulk ZIP:** Download individual `pdfkit`-rendered payslips or stream an entire run as a single ZIP archive (`payroll.export`).",
              "**My Payslips:** Employees view and download their published payslips under **Pay & Benefits → My Payslips**.",
              "**Form 16 & Tax Documents:** Finance (`form16.manage`) uploads Part A (`form16_part_a`), Part B (`form16_part_b`), or tax forms individually or via **Bulk PDF Upload** (which auto-matches employees), and employees download them securely under **Pay & Benefits → Form 16**.",
            ],
          },
        ],
      },
      {
        ...s(
          "Reimbursements",
          "In-house expense claims and external provider sync (e.g. Billables) through payroll payout.",
        ),
        body: [
          {
            p: "Kaarya supports two reimbursement modes per entity — **In-house** (employees file claims directly in Kaarya) or **External provider** (claims are imported from an external expense platform such as **Billables**). In both modes, approvals, finance thresholds, audit trails, and payroll/direct payout run inside Kaarya.",
          },
          { h: "Mode comparison: In-house vs External provider (Billables)" },
          {
            table: {
              head: ["Aspect", "In-house mode", "External provider mode (e.g. Billables)"],
              rows: [
                [
                  "**Where employees submit**",
                  "Inside Kaarya (**Pay & Benefits → My Reimbursement → New Claim**)",
                  "Inside **Billables** (or your external expense app). Kaarya disables filing/editing and shows imported claims read-only.",
                ],
                [
                  "**Categories & policy limits**",
                  "Configured in Kaarya (**Categories** tab: per-claim/monthly limits, receipt rules, block or flag excess)",
                  "Auto-created from each claim's `category` field on first sync (`taxable: true`, `receiptRequired: false`).",
                ],
                [
                  "**Sync mechanism**",
                  "Not applicable (stored natively on submit)",
                  "Manual **Sync now** (`POST /api/org/payroll/reimbursement-categories/settings/sync`) pulls claims via HTTPS `GET`.",
                ],
                [
                  "**Review, Finance Approval & Payout**",
                  "Level-1 review → optional Level-2 Finance approval → Payroll run (`queued_for_payroll`) or Direct disbursement",
                  "Identical approval, threshold, and payroll/direct disbursement flow once imported as `submitted`.",
                ],
              ],
            },
          },
          { h: "Setting up an external provider (Billables)" },
          {
            p: "You can choose **External provider** either when creating/editing an entity in **Superadmin**, or inside the entity workspace under **Finance → Reimbursement → Settings** (`reimbursement.categories.manage`):",
          },
          {
            steps: [
              "Select **External provider** as the reimbursement source.",
              "Enter the **Provider name** (for example, `Billables`).",
              "Enter the **Claims API URL** — must use `https://`, resolve to a public IP/host, and have no embedded username/password in the URL.",
              "Optionally enter a **Bearer token** if your Billables endpoint requires `Authorization: Bearer <token>`. Kaarya encrypts the token at rest (`AES-256-GCM`) and never returns it in API responses.",
              "Save settings, then click **Sync now** in **Finance → Reimbursement** whenever you want to pull new or updated claims.",
            ],
          },
          { h: "External provider (Billables) API contract" },
          {
            p: 'When **Sync now** runs, Kaarya issues `GET <Claims API URL>` with `Accept: application/json` (and `Authorization: Bearer <token>` if configured). HTTP redirects are rejected for SSRF safety, and the response must be valid JSON (`<= 1 MB`, `<= 5,000` claims) returning either a top-level array or `{ "data": [...] }`:',
          },
          {
            code: `{
  "data": [
    {
      "externalId": "billable-exp-1042",
      "employeeEmail": "alex@example.com",
      "title": "Client site travel",
      "category": "Travel",
      "expenseDate": "2026-11-25",
      "description": "Cab from airport to client office",
      "currency": "INR",
      "amountClaimed": 850.5
    }
  ]
}`,
            title: "Example JSON response from Billables / external provider",
          },
          {
            table: {
              head: ["Field", "Required", "Rule & matching behavior"],
              rows: [
                [
                  "`externalId`",
                  "Yes",
                  "Stable unique claim ID in Billables. Enforced unique per entity via `ExternalReimbursementClaimImport` (`(entityId, externalId)`).",
                ],
                [
                  "`employeeEmail` (or `email`)",
                  "Preferred",
                  "Matched case-insensitively against active employed members (`isEmployed = true`) in that entity.",
                ],
                [
                  "`employeeNumber`",
                  "Fallback",
                  "Used only when `employeeEmail`/`email` is omitted; must match an active employed member's `employeeNumber`.",
                ],
                ["`title`", "Yes", "Claim headline displayed in Kaarya review and payroll queues."],
                [
                  "`category`",
                  "Yes",
                  "Expense category name; auto-created in Kaarya if it does not exist yet.",
                ],
                ["`expenseDate`", "Yes", "Calendar date in `YYYY-MM-DD` format."],
                ["`amountClaimed`", "Yes", "Positive numeric claim amount."],
                ["`currency`", "No", "3-letter ISO currency code (defaults to `INR`)."],
                ["`description`", "No", "Optional expense notes (defaults to empty string)."],
              ],
            },
          },
          { h: "How sync & idempotency work" },
          {
            list: [
              "**First import (`imported`):** Creates the claim in Kaarya with `status = submitted`, records the `externalId` mapping, and logs an `external_sync` event.",
              "**Updates before review (`updated`):** If a previously imported claim is still in `submitted` status inside Kaarya, subsequent syncs update its employee, category, title, date, description, currency, and `amountClaimed`.",
              "**Protected after review (`skipped`):** Once a Kaarya reviewer moves a claim out of `submitted` (under review, approved, rejected, queued for payroll, or paid), future syncs **never overwrite** it.",
              "**Invalid or unmatched rows (`skipped`):** Malformed rows or claims whose `employeeEmail`/`employeeNumber` does not match an active employed member in that entity are safely skipped, and totals `{ imported, updated, skipped }` are returned and logged.",
            ],
          },
          { h: "Review, Finance approval & Payroll payout lifecycle" },
          {
            p: "Whether a claim was created in-house or synced from Billables, it follows the same auditable lifecycle to payout:",
          },
          {
            table: {
              head: ["Stage", "Permission", "What happens"],
              rows: [
                [
                  "1. Claim created / synced",
                  "Employee (in-house) or Admin **Sync now** (external)",
                  "Claim starts in `submitted` (employees can edit `draft`/`submitted`, withdraw `submitted`, or resubmit `rejected` in in-house mode only; duplicate open in-house claims with identical category, date, and amount are blocked).",
                ],
                [
                  "2. Level-1 Review",
                  "`reimbursement.claims.review`",
                  "Reviewer inspects details/receipts and **approves**, **partially approves** (enters `amountApproved`), or **rejects** with a mandatory note. If `amountApproved <= financeThreshold`, the claim moves straight to **`ready_for_payout`**; if above threshold, it awaits Level-2 Finance approval.",
                ],
                [
                  "3. Level-2 Finance Approval",
                  "`reimbursement.claims.finance_approve`",
                  "Required when `amountApproved` exceeds the entity's **Finance approval threshold** (`financeThreshold` in Reimbursement Settings). Approval advances the claim to **`ready_for_payout`**.",
                ],
                [
                  "4a. Payout via Payroll Run (automatic)",
                  "`payroll.create` / `payroll.edit`",
                  "When a monthly **Payroll Run** calculates for that employee, any **`ready_for_payout`** claim is automatically attached to the draft payslip (`status = queued_for_payroll`) and added to `reimbursementTotal` / `netPay`. Publishing the payslip marks the claim **`paid`**. Skipping or deleting the payslip releases the claim back to **`ready_for_payout`**.",
                ],
                [
                  "4b. Direct Payout (off-cycle)",
                  "`reimbursement.disbursement.manage`",
                  "Claims not yet locked inside a published payslip can be marked **`paid`** or **`payment_failed`** directly from the Disbursement queue with payment reference notes.",
                ],
              ],
            },
          },
          {
            note: "Once a claim is attached to a payslip (`queued_for_payroll`), direct disbursement edits are blocked so the employee cannot be paid twice; skip or reopen the payslip first if you need to pay it outside payroll.",
            tone: "warning",
          },
        ],
      },
      {
        ...s("Compliance and filing", "Legal entities, statutory schemes, and filing records."),
        body: [
          {
            note: "Compliance management endpoints are live in `/api/org/legal-entities`, `/api/org/statutory-schemes`, and `/api/org/filings`, while dedicated UI screens are currently gated.",
          },
        ],
      },
      {
        ...s("Requests and helpdesk", "Employee requests, profile changes, and approval queues."),
        body: [
          {
            p: "Employees submit and track requests under **My Requests**, backed by a unified request tracker spanning profile change requests, leave, comp-off, attendance, and custom HR/Finance workflows.",
          },
        ],
      },
      {
        ...s("Policies", "Handbook policies, acknowledgements, and announcements."),
        body: [
          {
            p: "Superadmins provide default handbook templates while entities add custom policies or entity overrides, track employee acknowledgement compliance with email reminders, and publish scheduled or targeted announcements.",
          },
        ],
      },
      {
        ...s("Recognition", "Monthly rewards cycles, nominations, voting, and winners."),
        body: [
          {
            p: "Entities with the **Rewards & Recognition** module enabled can run monthly cycles under `/api/org/rewards` and `/api/org/me/rewards`: employees and managers submit nominations, cast votes during open windows, and publish official winners with certificates.",
          },
        ],
      },
    ],
  },
  {
    title: "Customization",
    pages: [
      {
        ...s("Custom fields", "Capture extra information on employee profiles."),
        body: [
          {
            p: "Create entity-specific free-text profile fields under **Admin → Settings → Custom employee fields**, with per-field default sensitivity and masking.",
          },
        ],
      },
      {
        ...s("Page customization", "Branding and entity appearance."),
        body: [
          {
            p: "Customize installation theme presets and brand palette in Superadmin (**Brand & appearance**), and upload entity or company logos (`PNG`, `JPEG`, `WebP`, `SVG` up to 1.5 MB) stored locally or in S3/GCS.",
          },
        ],
      },
      {
        ...s("Roles and permissions", "Grant permissions to job titles."),
        body: [
          {
            p: "Configure permissions per job title under **Admin → Access & Permissions** (`roles.manage`), copy permission sets across titles, and control sensitive-field masking rules and reveal-reason prompts under **Admin → Settings**.",
          },
        ],
      },
    ],
  },
  {
    title: "Developers",
    pages: [
      {
        ...s("Architecture", "Monorepo structure, module catalog, and request pipeline."),
        body: [
          {
            p: "Kaarya is an npm/pnpm Turborepo monorepo using strict TypeScript (`moduleResolution: NodeNext` ESM on the API) with single-origin routing and strict multi-tenant isolation.",
          },
          {
            table: {
              head: ["Layer", "Stack"],
              rows: [
                [
                  "**API**",
                  "Node.js 22+, TypeScript 7, Express 5, Prisma 7 (`@prisma/adapter-mariadb`), Zod 4, Pino",
                ],
                ["**Database**", "MySQL 8.4 (`utf8mb4_0900_ai_ci`, `STRICT_TRANS_TABLES`)"],
                [
                  "**Web & Superadmin SPAs**",
                  "React 19, Vite 8, Tailwind CSS v4, TanStack Query 5, Zustand 5, React Router 7",
                ],
                [
                  "**Tooling & Tests**",
                  "pnpm 11 workspaces, Turborepo, Prettier, oxlint, Vitest (API), `tsx --test` (Web/Superadmin)",
                ],
              ],
            },
          },
          { h: "Repository layout" },
          {
            table: {
              head: ["Path", "Purpose"],
              rows: [
                [
                  "`apps/api`",
                  "Express 5 REST API, Prisma 7 schema/migrations, ADMS `/iclock` listener & email outbox worker",
                ],
                ["`apps/web`", "Entity workspace SPA served at `/` and `/{entity-slug}`"],
                ["`apps/superadmin`", "Instance superadmin SPA built with base `/superadmin/`"],
                ["`packages/config`", "Shared `tsconfig` bases and design tokens"],
                [
                  "`packages/types`",
                  "Shared TypeScript wire contracts between API and both frontends",
                ],
                ["`packages/services`", "Shared typed API HTTP client"],
                [
                  "`docker/`",
                  "Production multi-stage Dockerfiles (`api`, `migrate`, `frontend`) & `nginx/spa.conf`",
                ],
                [
                  "`docs/`",
                  "Design system, storage configuration, external integrations & technical specs",
                ],
              ],
            },
          },
          { h: "Module catalog (`apps/api/src/modules/registry.ts`)" },
          {
            table: {
              head: ["Module ID", "Core / Optional", "Scope"],
              rows: [
                [
                  "`identity`",
                  "Core",
                  "Email OTP, Google OAuth (plus optional hosted onboarding fallback), invites, SSE `/api/events`",
                ],
                [
                  "`organization`",
                  "Core",
                  "Entity profile, companies, departments, job roles, audit log, sensitivity",
                ],
                ["`access`", "Core", "Permission bundles, job-title role grants, UAM"],
                [
                  "`employees`",
                  "Core",
                  "Directory, single & bulk onboarding, docs, profiles, exit cases, my-requests",
                ],
                [
                  "`time_leave`",
                  "Core",
                  "Shifts, holiday calendars, attendance, regularizations, leave & comp-off",
                ],
                [
                  "`payroll`",
                  "Optional",
                  "Salary components, templates, CTCs, payroll runs, PDF payslips, Form 16",
                ],
                [
                  "`reimbursements`",
                  "Optional",
                  "Categories, claims, 2-level approval, payouts, external sync",
                ],
                [
                  "`knowledge`",
                  "Optional",
                  "Company policies, acknowledgements, announcements, org chart",
                ],
                ["`rewards`", "Optional", "Monthly reward cycles, nominations, voting & winners"],
                [
                  "`biometric_essl`",
                  "Optional",
                  "eSSL / ZKTeco biometric devices, user mappings & ADMS `/iclock` ingestion",
                ],
              ],
            },
          },
          { h: "Request lifecycle (`apps/api/src/app.ts`)" },
          {
            steps: [
              "**Security & Transport:** `helmet`, strict CORS origins (`WEB_APP_URL`, `SUPERADMIN_APP_URL`), and raw-text `/iclock` ADMS mount before `express.json({ limit: '3mb' })`.",
              "**Logging & Redaction:** `pino-http` with automatic redaction of tokens, passwords, OTPs, and encrypted payloads (`apps/api/src/lib/logger.ts`).",
              "**Authentication:** Verifies revocable HS256 bearer JWTs (7-day lifetime) and loads active `User` state.",
              "**Tenant Context:** Reads `x-organization-id`, loads the caller's `Membership`, rejects suspended entities or exited memberships, and computes effective permissions + scopes.",
              "**Authorization & Serialization:** Route middleware enforces `requirePermission('resource:action')` (never role names), and handlers pass output through `serialize(...)` so column-level masking applies uniformly.",
              "**Error Handling:** Converts unknown errors to opaque 500 responses without leaking stack traces or DB internals.",
            ],
          },
          { h: "Background workers & storage" },
          {
            list: [
              "**Notification Outbox (`modules/notifications/dispatcher.ts`):** Polls queued email records inside `main.ts` every 10s and retries failed SMTP deliveries at 1, 5, 30, and 120 minutes.",
              "**Storage Layer (`lib/storage/`):** Unified interface supporting `local` disk (`UPLOAD_ROOT`) and S3-compatible buckets (`@aws-sdk/client-s3`), with `/uploads` middleware blocking unauthenticated access to private paths.",
            ],
          },
        ],
      },
      {
        ...s(
          "Local development & testing",
          "Run dev servers, unit tests, Prisma migrations, and CI checks locally.",
        ),
        body: [
          { h: "Workspace commands (repository root)" },
          {
            code: `pnpm dev            # Watch mode: @hrms/api (4000), @hrms/web (3000), @hrms/superadmin (3001)
pnpm check          # Prettier format check + oxlint + Turborepo TypeScript check
pnpm fix            # Auto-fix oxlint & Prettier formatting issues
pnpm test           # Run all workspace tests (Vitest + tsx --test)
pnpm build          # Full Turborepo build across all packages and apps
pnpm db:generate    # Regenerate Prisma 7 TypeScript client into apps/api/src/generated
pnpm db:migrate     # Create/apply local dev migration
pnpm db:deploy      # Apply pending migrations without shadow DB (production)
pnpm db:seed        # Seed country reference catalog
pnpm db:studio      # Open Prisma Studio UI`,
            title: "Root scripts",
          },
          { h: "Testing stack" },
          {
            table: {
              head: ["Package", "Runner", "Command"],
              rows: [
                ["`@hrms/api`", "Vitest", "`pnpm --filter @hrms/api test`"],
                [
                  "`@hrms/web`",
                  "Node test runner (`tsx --test`)",
                  "`pnpm --filter @hrms/web test`",
                ],
                [
                  "`@hrms/superadmin`",
                  "Node test runner (`tsx --test`)",
                  "`pnpm --filter @hrms/superadmin test`",
                ],
              ],
            },
          },
          { h: "GitHub Actions CI (`.github/workflows/ci.yml`)" },
          {
            p: "Every push and pull request runs Node `24` with `pnpm install --frozen-lockfile` (copying `apps/api/.env.example` to `apps/api/.env` so `prisma generate` succeeds without a live DB), followed sequentially by `pnpm check:format`, `pnpm check:lint`, `pnpm check:types`, `pnpm test`, and `pnpm build`.",
          },
        ],
      },
      {
        ...s("API reference", "Authentication, headers, conventions, and route mounts."),
        body: [
          {
            note: "Kaarya's HTTP API serves its own SPAs and does not publish a frozen external OpenAPI spec. Endpoints may evolve between versions.",
          },
          { h: "Request & response conventions" },
          {
            list: [
              "**Auth header:** `Authorization: Bearer <jwt>` on authenticated routes.",
              "**Tenant header:** `x-organization-id: <entityUuid>` on all `/api/org/*` routes; tenant queries always use this authenticated context and never body/query entity IDs.",
              '**Response envelope:** `{ "success": true, "data": ... }` on success; `{ "success": false, "code"?: "...", "message": "..." }` on error.',
              "**Payloads & Exports:** JSON bodies up to `3 MB`; file uploads via `multipart/form-data` (`busboy`); CSV/PDF/ZIP downloads expose `Content-Disposition`.",
            ],
          },
          { h: "Route mounts (`apps/api/src/app.ts`)" },
          {
            table: {
              head: ["Domain", "Mounted Paths"],
              rows: [
                [
                  "Health & Events",
                  "`/health`, `/api/v1/health`, `/api/v1/health/ready`, `/api/events` (SSE)",
                ],
                ["Setup & Auth", "`/api/setup`, `/api/auth`, `/api/invites`, `/api/catalog`"],
                [
                  "Superadmin (`/api/platform`)",
                  "`/api/platform`, `/organizations`, `/staff`, `/departments`, `/structure`, `/holiday-calendars`, `/handbook-policies`",
                ],
                [
                  "People & Structure (`/api/org`)",
                  "`/employees`, `/my-requests`, `/companies`, `/departments`, `/job-roles`, `/access-roles`, `/employee-types`, `/cost-centers`, `/revenue-centers`, `/org-chart`",
                ],
                [
                  "Time & Biometrics (`/api/org`)",
                  "`/attendance`, `/leave`, `/leave/comp-off`, `/approvals`, `/holiday-calendars`, `/iclock` (ADMS raw text)",
                ],
                [
                  "Payroll, Form 16 & Reimbursements",
                  "`/api/org/payroll/*`, `/api/org/me/compensation`, `/api/org/me/payslips`, `/api/org/me/form16`, `/api/org/me/reimbursement-claims`",
                ],
                [
                  "Knowledge, Rewards & Governance",
                  "`/api/org/policies`, `/company-policies`, `/announcements`, `/rewards`, `/me/rewards`, `/notifications`, `/exit`, `/audit-logs`, `/field-sensitivity`",
                ],
                [
                  "Statutory Compliance",
                  "`/api/org/legal-entities`, `/api/org/statutory-schemes`, `/api/org/filings`",
                ],
              ],
            },
          },
          { h: "Auth & OTP rate limits" },
          {
            p: "OTP sign-in requests are capped at 5 sends and 10 verification attempts per 15 minutes per IP with a 60-second resend cooldown.",
          },
        ],
      },
      {
        ...s("Data model", "Prisma schema, MySQL 8 conventions, and domain tables."),
        body: [
          {
            p: "The data model lives in `apps/api/prisma/schema.prisma` using Prisma 7 (`prisma-client` generated into `apps/api/src/generated`) and the `@prisma/adapter-mariadb` driver. All tables use the `hrms_ce_` prefix.",
          },
          {
            table: {
              head: ["Domain", "Core Tables / Models"],
              rows: [
                [
                  "Installation",
                  "`Instance`, `SetupState`, `SmtpSettings`, `GoogleOAuthSettings`, `InstanceBranding`, `InstanceStaff`",
                ],
                [
                  "Identity & Tenancy",
                  "`User`, `Organization` (entity), `Membership`, `OrgRole`, `Invite`, `LoginOtp`",
                ],
                [
                  "Structure & Centers",
                  "`Department`, `Designation` (job title), `SalaryGrade` (level), `EmployeeType`, `ShiftType`, `CostCenter`, `RevenueCenter`, `Company`",
                ],
                [
                  "People & Requests",
                  "`EmployeeProfile`, `EmployeeDocument`, `EmployeeIdentityDocument`, `EmployeeCustomFieldDefinition`, `ProfileChangeRequest`, `RequestIndex`",
                ],
                [
                  "Time & Biometrics",
                  "`LeaveType`, `LeaveRequest`, `LeaveBalanceLedger`, `AttendanceRecord`, `AttendancePunch`, `CompOffRequest`, `CompOffCredit`, `BiometricDevice`, `BiometricUserMapping`, `BiometricPunch`, `PayrollPeriodLock`, `HolidayCalendar`",
                ],
                [
                  "Payroll & Reimbursements",
                  "`SalaryComponent`, `SalaryTemplate`, `EmployeeCompensation`, `PayrollRun`, `Payslip`, `PayslipItem`, `TaxDocument`, `ReimbursementCategory`, `ReimbursementClaim`",
                ],
                [
                  "Compliance & Exit",
                  "`LegalEntity`, `StatutoryScheme`, `FilingRequirement`, `FilingRecord`, `ExitCase`, `ExitClearanceRun`, `ExitSettlementCase`, `ExitNoticePolicy`",
                ],
                [
                  "Knowledge, Rewards & Audit",
                  "`CompanyPolicy`, `HandbookPolicyTemplate`, `Announcement`, `RewardCycle`, `RewardNomination`, `RewardVote`, `Notification`, `AuditLog`",
                ],
              ],
            },
          },
          { h: "Important MySQL 8 schema conventions" },
          {
            list: [
              "**UUIDv7 `CHAR(36)` PKs (client-generated):** Keeps InnoDB clustered index inserts sequential; `AuditLog` uses `BIGINT AUTO_INCREMENT` for append-only growth.",
              "**No nullable columns in unique indexes:** MySQL treats `NULL`s as distinct in `UNIQUE` indexes, which is why singleton/instance vs org tables (`InstanceEmailSettings` vs `OrganizationEmailSettings`) are separate and `Instance` uses `singleton Int @unique @default(1)`.",
              "**Tombstoned soft-delete scopes:** Records with foreign dependents (e.g. `Designation`) stamp `deletedAt` and rewrite scope columns (`parentKey = 'deleted:<id>'`, or `liveKey = 'void:<id>'` on comp-off requests) to free live names/dates while keeping historical references valid.",
              "**Encrypted secret columns:** OAuth client secrets and SMTP passwords are stored as AES-256-GCM ciphertext `BLOB`s with a `keyVersion` field.",
              "**UTC timestamps:** All timestamps use `DATETIME(3)` in UTC; date-only fields (`joinedOn`, `lastWorkingDay`, `workDate`) use `@db.Date`.",
            ],
          },
        ],
      },
      {
        ...s(
          "Biometric & external integrations",
          "eSSL ADMS biometric push protocol and external reimbursement sync.",
        ),
        body: [
          { h: "eSSL / ZKTeco Biometric ADMS (`/iclock`)" },
          {
            p: "Devices push attendance punches directly to the Kaarya API using the ADMS HTTP protocol mounted at `/iclock` (`express.text({ type: '*/*', limit: '5mb' })`, exempt from JSON parsing and browser CORS).",
          },
          {
            list: [
              "**Cloudflare / TLS note:** Legacy eSSL firmware often cannot negotiate TLS 1.3. Point devices to a DNS-only HTTP `:80` subdomain and set `BIOMETRIC_ADMS_HOST=adms.example.com` (and optionally `BIOMETRIC_ADMS_HTTPS=0`) so the Attendance UI displays the exact machine server address.",
              "**Punch ingestion:** Incoming serial numbers resolve against `BiometricDevice` (`(organizationId, serialNumber)`), map device pins via `BiometricUserMapping`, store `BiometricPunch` rows, and update `AttendanceRecord` summaries.",
            ],
          },
          { h: "External reimbursement pull API (e.g. Billables)" },
          {
            p: "Entities using an external expense tool such as **Billables** switch Reimbursements to `external` mode via Superadmin entity setup or `PUT /api/org/payroll/reimbursement-categories/settings`. Triggering **Sync now** (`POST /api/org/payroll/reimbursement-categories/settings/sync`, guarded by `reimbursement.categories.manage`) pulls claims with `GET <providerUrl>` (`Accept: application/json`, optional `Authorization: Bearer <token>`).",
          },
          {
            code: `{
  "data": [
    {
      "externalId": "billable-exp-1042",
      "employeeEmail": "alex@example.com",
      "title": "Client site travel",
      "category": "Travel",
      "expenseDate": "2026-11-25",
      "description": "Cab from airport to client office",
      "currency": "INR",
      "amountClaimed": 850.5
    }
  ]
}`,
            title: "Expected external provider JSON response",
          },
          {
            list: [
              "**Transport & SSRF safety:** Endpoint must use `https://`, resolve to a public IP (`resolvePublicAddress`), contain no URL credentials, reject all HTTP redirects, and return valid JSON `<= 1 MB` with at most `5,000` claims (`externalClaimSchema`).",
              "**Employee matching & categories:** Resolves active employed members (`isEmployed: true`) in the entity by `employeeEmail` / `email` (case-insensitive) first, then `employeeNumber`. Missing categories are auto-upserted under `(entityId, nameKey)`.",
              "**Idempotency & payroll handoff:** Tracked via `ExternalReimbursementClaimImport` (`(entityId, externalId)`). Claims enter as `submitted` and update on re-sync while still `submitted`; once reviewed in Kaarya they are never overwritten. Approved `ready_for_payout` claims are claimed automatically (`queued_for_payroll`) by `payroll-run.service.ts` (`claimForPayslip`) when calculating monthly payroll and marked `paid` when the payslip is published (`releaseClaims` restores them if a payslip is skipped).",
            ],
          },
        ],
      },
      {
        ...s(
          "Security & privacy model",
          "Authentication, encryption, field-level masking, and disclosure.",
        ),
        body: [
          {
            list: [
              "**Passwordless Auth & Replay Protection:** Entity logins use 6-digit OTPs (rate-limited, 10-min TTL) or Google OAuth; Superadmins authenticate via your Google Cloud OAuth client (or, if enabled on initial `https://` installs before adding custom OAuth, single-use 90s RS256/JWKS tokens from `GOOGLE_AUTH_RELAY_URL` verified via `jti` consumption).",
              "**Encryption at Rest:** Stored SMTP passwords and OAuth client secrets use AES-256-GCM encrypted `BLOB`s keyed from `JWT_SECRET`.",
              "**Permission Guards & Field Masking:** Every API route enforces `requirePermission(...)`, filters all tenant queries by `organizationId` from auth context, and serializes output through `serialize(...)` to mask sensitive fields (`people.reveal_sensitive` audits reason-required reveals).",
              "**Private File Access Control:** Local `/uploads` middleware blocks direct unauthenticated access to private directories (`/employees/`, `/tax-documents/`, `/comp-off/`, `/reimbursement/`, `/employee-requests/`, `/company-policies/`, `/handbook-policies/`), serving them only through authorized API download endpoints.",
              "**Log Redaction:** `apps/api/src/lib/logger.ts` strips cookies, auth headers, passwords, secrets, and OTPs before emitting Pino logs.",
            ],
          },
          {
            note: "To report a security vulnerability privately, email **TechLeads@mittarv.com** rather than opening a public GitHub issue (see `SECURITY.md`).",
            tone: "warning",
          },
        ],
      },
      {
        ...s("Contributing", "Report issues, set up PRs, and ship changes."),
        body: [
          {
            steps: [
              "Read `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `AGENTS.md` in the repository.",
              "Open an issue using the Bug Report or Feature Request template, or pick an existing issue.",
              "Branch from `dev`, make focused changes, and add/update Vitest or `tsx --test` unit tests.",
              "Run `pnpm check`, `pnpm test`, and `pnpm build` locally before pushing.",
              "Open a PR following `.github/PULL_REQUEST_TEMPLATE.md` (include summary, test plan, and UI screenshots where applicable). Keep commit trailers human-authored only (`check-no-agent-coauthors.sh` enforces this in CI).",
            ],
          },
          {
            note: "Report security vulnerabilities privately to **TechLeads@mittarv.com** (see `SECURITY.md`).",
            tone: "warning",
          },
        ],
      },
      {
        ...s("Coding standards", "Hard architectural rules and conventions."),
        body: [
          { h: "Hard rules (`AGENTS.md` & `CONTRIBUTING.md`)" },
          {
            list: [
              "**Guard on permissions, never role names:** Use `requirePermission('resource:action')`. New permissions go in `apps/api/src/lib/permissions.ts`.",
              "**Always use serializers:** Return API payloads through `serialize(...)`, never raw Prisma records passed straight to `res.json()`.",
              "**Strict tenant scoping:** Every tenant-scoped query filters on `organizationId` from `req.auth` (never from request params/body).",
              "**Never log or return secrets:** Verify `logger.ts` redaction and return boolean/masked indicators instead of decrypted values.",
              "**Environment precedence:** Environment SMTP/OAuth config overrides instance DB settings and is never written into MySQL.",
              "**ESM with NodeNext:** Relative imports in `apps/api` use `.js` extensions resolving to `.ts` files.",
              "**TypeScript 7 constraint:** Do not introduce tools that import `typescript` programmatically (such as `typescript-eslint`, webpack loaders, or `ts-morph`); use `oxlint` and Vite/esbuild.",
            ],
          },
          { h: "Tooling summary" },
          {
            table: {
              head: ["Tool", "Purpose"],
              rows: [
                ["Prettier", "Code formatting (100 columns, double quotes, trailing commas)"],
                ["oxlint", "Fast Rust-based linting"],
                ["TypeScript 7", "Type checking (`turbo run check:types`)"],
                [
                  "Vitest / `tsx --test`",
                  "API (`vitest`) and frontend (`tsx --test`) unit test suites",
                ],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    title: "Reference",
    pages: [
      {
        ...s("Glossary", "Definitions of terms used in Kaarya."),
        body: [
          {
            table: {
              head: ["Term", "Definition"],
              rows: [
                [
                  "Access scope",
                  "How far a permission reaches: self, team, department, or entity.",
                ],
                ["ADMS (`/iclock`)", "Push protocol used by eSSL / ZKTeco biometric terminals."],
                ["Balance of CTC", "Calculation rule that assigns whatever remains of annual CTC."],
                ["Comp-off", "Leave credited for working on a non-working day or holiday."],
                [
                  "Cost / revenue center",
                  "Accounting dimension assigned to employees with effective history.",
                ],
                ["CTC", "Cost to company: annual earnings plus employer contributions."],
                [
                  "Direct sign-in",
                  "A superadmin entering an entity with full access, logged as Organization Superadmin.",
                ],
                [
                  "Entity",
                  "A company or business unit with its own workspace inside an installation.",
                ],
                ["Entity admin", "The administrator of an entity."],
                [
                  "Exit case",
                  "Workflow record tracking an employee's offboarding through settlement.",
                ],
                [
                  "Job title",
                  "A position in a department (`Designation`); carries access permissions.",
                ],
                ["Level", "A seniority band (`SalaryGrade`) with code and rank."],
                ["Organization", "The whole Kaarya installation (`Instance`)."],
                [
                  "Payroll lock",
                  "A closed period preventing retrospective attendance or leave edits.",
                ],
                ["Payroll run & payslip", "Monthly salary batch producing employee PDF payslips."],
                ["Request index", "Unified index tracking employee requests across modules."],
                [
                  "Rewards cycle",
                  "Monthly recognition cycle with nominations, voting, and winners.",
                ],
                ["Sensitive field", "A value masked until a permitted user reveals it."],
                ["Superadmin", "An administrator of the whole Kaarya installation."],
              ],
            },
          },
        ],
      },
      {
        ...s("Roadmap", "What is shipped today and what is next for Kaarya."),
        body: [
          {
            p: "Kaarya is built to make multi-entity HR operations transparent, self-hostable, and easy to extend. Here is what has shipped on the default branch and what is planned next.",
          },
          { h: "Shipped today" },
          { h3: "Multi-Entity Foundation & Access" },
          {
            list: [
              "**Multi-entity workspaces:** Manage multiple entities from one installation (`/{entity-slug}`) and `/superadmin`.",
              "**Google Sign-In & SMTP:** First-class Google Cloud OAuth (`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` via `.env` or Superadmin UI), optional hosted onboarding fallback, and environment/UI SMTP.",
              "**Granular permissions & privacy:** Job-title permission bundles, field-level masking with reason-required audit trails, and custom employee fields.",
            ],
          },
          { h3: "People, Attendance & Leave" },
          {
            list: [
              "**Directory, invites & bulk onboarding:** Single and CSV/Excel employee imports with import history.",
              "**Exit management:** Full pipeline (`Acknowledged → Notice → Clearance → Settlement → Closed`).",
              "**Attendance, shifts & biometrics:** Check-in/out, regularizations, bulk upload, and live eSSL ADMS (`/iclock`) sync.",
              "**Leave, comp-off & holidays:** Ledger-tracked leave balances, accruals, comp-off credits, and country holiday calendars.",
            ],
          },
          { h3: "Payroll, Compliance & Engagement" },
          {
            list: [
              "**Compensation, payroll runs & payslips:** CTC templates, monthly runs, PDF payslips, bulk ZIP download, and Form 16 / tax documents.",
              "**Reimbursements:** In-house claims & payout tracking plus external expense provider HTTPS pull sync.",
              "**Policies, requests & recognition:** Handbook acknowledgements, announcements, org chart, My Requests, and monthly Rewards & Recognition.",
            ],
          },
          { h: "Coming next" },
          {
            list: [
              "**Compliance & statutory UI:** Exposing the existing legal entity, statutory scheme, and filing APIs in dedicated compliance screens.",
              "**Public OpenAPI & webhooks:** Published OpenAPI 3.1 schema and outbound webhook subscriptions for workflow events.",
              "**Chat integrations:** Slack and Microsoft Teams notifications for approvals, leave updates, and announcements.",
              "**Expanded reporting & analytics:** Cross-period headcount, attrition, leave utilization, and payroll variance exports.",
            ],
          },
        ],
      },
      {
        ...s("Changelog", "Release history."),
        body: [
          {
            p: "Kaarya ships continuously on its active repository branches (`dev`, `stage`, `beta`, `main`). Refer to the Git commit history and merged pull requests on `github.com/mittarv/Kaarya` for detailed change records.",
          },
        ],
      },
      {
        ...s("Troubleshooting", "Fixes for common local and production issues."),
        body: [
          {
            table: {
              head: ["Problem", "Cause and fix"],
              rows: [
                [
                  "`pnpm: command not found`",
                  "Enable Corepack bundled with Node 22+: run `corepack enable`.",
                ],
                [
                  "API exits with “Invalid environment configuration”",
                  "A required env var is missing or invalid. Verify `DATABASE_URL` and ensure `JWT_SECRET` is at least 16 characters.",
                ],
                [
                  "`pnpm install` fails during `prisma generate`",
                  "`apps/api/.env` does not exist yet. Run `cp apps/api/.env.example apps/api/.env` before installing.",
                ],
                [
                  "Superadmin Google Sign-In button is disabled locally",
                  "Google Sign-In credentials are not configured yet. Create a Google Cloud OAuth 2.0 Web Client with redirect URI `http://localhost:3000/superadmin/auth/complete` (and `http://localhost:3000/login/google/callback`), and set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `apps/api/.env`.",
                ],
                [
                  "No sign-in OTP or invite email arrives in Mailpit",
                  "`SMTP_HOST` / `SMTP_PORT` are commented out in `.env.example`. Uncomment `SMTP_HOST=localhost` and `SMTP_PORT=1025` in `apps/api/.env` (or configure SMTP in `/superadmin`), then check `http://localhost:8025`.",
                ],
                [
                  "A dev server fails to start on `3000`, `3001`, or `4000`",
                  "Ports fail fast when occupied. Override `WEB_PORT`, `SUPERADMIN_PORT`, `API_PORT`, `PORT`, `WEB_APP_URL`, `SUPERADMIN_APP_URL`, and `APP_URL` together so proxies and OAuth callbacks stay aligned.",
                ],
                [
                  "`pnpm db:migrate` fails with a shadow DB or connection error",
                  "Wait for `docker compose ps` to show `mysql` healthy, or use `pnpm db:deploy` if your MySQL user cannot create shadow databases.",
                ],
                [
                  "“Add entity” is blocked in Superadmin",
                  "SMTP must be configured before adding entities. Configure it under **Emails & notifications** or via `SMTP_*` env vars.",
                ],
                [
                  "eSSL biometric machine cannot connect over HTTPS",
                  "Older terminals fail TLS 1.3 behind Cloudflare. Configure a DNS-only HTTP `:80` host and set `BIOMETRIC_ADMS_HOST` (and `BIOMETRIC_ADMS_HTTPS=0`).",
                ],
                [
                  "Google sign-in stopped working after changing `JWT_SECRET`",
                  "Stored DB client secrets can no longer be decrypted with the new key. Re-enter the OAuth secret in Superadmin or restore the previous `JWT_SECRET`.",
                ],
                [
                  "A person is missing from the reporting manager dropdown",
                  "Only job titles granted leave or attendance approval permission can be selected as reporting managers.",
                ],
                [
                  "A salary template cannot be activated",
                  "Earnings plus employer contributions must sum to 100% of CTC (or include one Balance of CTC earning component).",
                ],
              ],
            },
          },
        ],
      },
    ],
  },
];

export const DOC_SECTIONS: DocSection[] = SECTIONS.map((sec) => ({
  ...sec,
  pages: sec.pages.filter((p) => p.availability !== "unavailable"),
})).filter((sec) => sec.pages.length > 0);

export const ALL_DOCS = DOC_SECTIONS.flatMap((sec) =>
  sec.pages.map((p) => ({ ...p, section: sec.title })),
);
export const findDoc = (slug: string) => ALL_DOCS.find((d) => d.slug === slug);
