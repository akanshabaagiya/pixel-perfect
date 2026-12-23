import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Arrow,
  Btn,
  Eyebrow,
  Footer,
  GITHUB,
  Nav,
  SectionHead,
  useReveal,
} from "@/components/site";
import {
  Award,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Layers,
  MessageCircle,
  Phone,
  Receipt,
  Server,
  Settings2,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const DOCS = "/docs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kaarya | The Open-Source HRMS for Modern Teams" },
      {
        name: "description",
        content:
          "Kaarya is an open-source, self-hosted, Multi-Entity HRMS. Run HR on your terms and keep control of your data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Kaarya | The Open-Source HRMS for Modern Teams" },
      {
        property: "og:description",
        content: "Self-host your HR infrastructure and keep complete control of your data.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="relative overflow-x-hidden">
      <Nav />
      <Hero />
      <ProductOverview />
      <ProductVideo />
      <Configured />
      <MultiTenant />
      <WhyOpenSource />
      <FeaturesOverview />
      <ImplementationSteps />
      <DocsSummary />
      <About />
      <Faq />
      <Contact />
      <FinalCta />
      <Footer />
    </div>
  );
}

/* ---------- 1. hero ---------- */

function Hero() {
  return (
    <section className="hero-atmosphere relative px-4 pb-16 pt-28 sm:pt-36 lg:pb-24">
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="animate-fade-up">
          <Eyebrow>OPEN-SOURCE • SELF-HOSTED • MULTI-ENTITY HRMS</Eyebrow>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl xl:text-7xl">
            Making HR flexible, smooth and a{" "}
            <span className="font-display italic text-gradient">little more effortless.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Less juggling, fewer complications and more flexibility. Kaarya makes managing people
            and everyday HR operations feel refreshingly simple.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Btn href="#contact">
              Contact for Demo <Arrow />
            </Btn>
            <Btn href="#video" variant="ghost">
              Product Tour
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. product overview ---------- */

function ProductOverview() {
  const pillars: [string, string, LucideIcon][] = [
    ["Centralized HR", "Manage employee information and organizational records.", Users],
    ["Connected Operations", "Handle attendance, leave, compensation, and reimbursements.", Layers],
    [
      "Flexible Management",
      "Configure roles, policies, and workflows around your organization.",
      Settings2,
    ],
  ];
  return (
    <section id="product" className="relative scroll-mt-24 px-4 py-24">
      <SectionHead
        title="Everything HR needs. All in one place."
        sub="From employee records to everyday HR operations, Kaarya brings your organization's people management processes together in one connected platform."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-3">
        {pillars.map(([t, d, Icon]) => (
          <div
            key={t}
            className="reveal group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-lavender hover:shadow-float"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className="mt-5 font-bold text-ink">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 7. implementation steps ---------- */

function ImplementationSteps() {
  const steps: [string, string, LucideIcon][] = [
    ["Deploy Kaarya", "Set up Kaarya on infrastructure your organization controls.", Server],
    [
      "Configure Your Workspace",
      "Add organization details, departments, roles, and policies.",
      Settings2,
    ],
    [
      "Invite Your People",
      "Bring employees, managers, and administrators onto the platform.",
      UserPlus,
    ],
    [
      "Manage Everyday HR",
      "Start managing your people and HR operations in one place.",
      ClipboardCheck,
    ],
  ];
  return (
    <section id="implementation" className="relative scroll-mt-24 px-4 py-24">
      <SectionHead title="How it works" sub="Get started with Kaarya in four simple steps." />
      <div className="relative mx-auto mt-14 max-w-6xl">
        <div className="pointer-events-none absolute left-[12%] right-[12%] top-12 hidden h-px bg-gradient-to-r from-transparent via-lavender to-transparent lg:block" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d, Icon], i) => (
            <div
              key={t}
              style={{ transitionDelay: `${i * 120}ms` }}
              className="reveal group relative rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-lavender hover:shadow-float"
            >
              <div className="flex items-center justify-between">
                <span className="workflow-icon grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">Step {i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2b. product video ---------- */

function ProductVideo() {
  return (
    <section id="video" className="scroll-mt-24 px-4 py-16">
      <SectionHead
        title="Take a product tour"
        sub="A closer look at how Kaarya brings your everyday HR operations together."
      />
      <div className="reveal mx-auto mt-10 max-w-4xl">
        <div className="gradient-border overflow-hidden rounded-3xl bg-ink shadow-float">
          <video
            controls
            preload="metadata"
            playsInline
            aria-label="Kaarya product tour video"
            className="aspect-video w-full"
          >
            <source src="/assets/kaarya/video/kaarya-product-tour.mp4.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. organizational configurability ---------- */

function Configured() {
  const items = [
    ["Roles", "Define who can access what.", "◈"],
    ["Fields", "Customize the information captured for your people and organization.", "▦"],
    ["Leave policies", "Define leave types, rules and approval paths.", "▤"],
    ["Holiday calendars", "Configure calendars for your organization and location.", "◷"],
    ["Approval flows", "Set up workflows that match how your teams operate.", "⇄"],
  ];
  const [active, setActive] = useState(0);
  return (
    <section className="px-4 py-24">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-14">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full glow-violet" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Built around{" "}
              <span className="font-display font-normal italic text-primary">
                your organization.
              </span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Every organization works differently. Kaarya lets you configure your HR operations to
              match your structure, policies, and processes.
            </p>
          </div>
          <div className="relative">
            <div className="absolute bottom-6 left-[27px] top-6 w-px bg-lavender" />
            <div className="space-y-3">
              {items.map(([t, d, i], idx) => (
                <Button
                  variant="ghost"
                  key={t}
                  onClick={() => setActive(idx)}
                  aria-pressed={active === idx}
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  className={`relative flex h-auto w-full items-center justify-start gap-4 whitespace-normal rounded-2xl border bg-card p-4 text-left shadow-soft transition-all duration-500 ${active === idx ? "translate-x-1 border-lavender shadow-float" : "border-border"}`}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-mono text-sm transition-colors duration-500 ${active === idx ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}
                  >
                    {i}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{t}</span>
                    <span className="block text-sm text-muted-foreground">{d}</span>
                  </span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. why kaarya / open source ---------- */

function WhyOpenSource() {
  const benefits = [
    ["Data Control", "Host employee data on infrastructure your organization controls."],
    ["Open Source", "Access, inspect, and modify the source code under the applicable licence."],
    ["Flexible Customization", "Adapt configurations and workflows to your business requirements."],
    ["No Per-Seat Licence Fees", "Avoid recurring per-employee software licence fees."],
  ];
  const rows = [
    ["Source code", "Open source", "Proprietary"],
    ["Hosting", "Infrastructure you control", "Vendor-hosted"],
    ["Customization", "Configurable and extendable", "Vendor-dependent"],
    ["Licensing", "No per-seat software fee", "Often per-employee"],
  ];
  return (
    <section id="why" className="relative scroll-mt-24 px-4 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full glow-lavender blur-3xl" />
      <div className="relative">
        <SectionHead
          title="Open source. Self-hosted. Built for control."
          sub="Kaarya gives organizations the freedom to manage their HR software, infrastructure, and data."
        />
        <div className="reveal mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {benefits.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-2 font-bold text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-xs font-bold text-primary">
                  ✓
                </span>
                {t}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="reveal mx-auto mt-10 max-w-4xl overflow-x-auto">
          <div className="min-w-[560px] overflow-hidden rounded-3xl border border-border bg-card shadow-float">
            <div className="grid grid-cols-[1fr_1.3fr_1.3fr] text-sm">
              <div className="p-5" />
              <div className="bg-accent p-5 font-semibold text-ink">
                <img
                  src="/assets/kaarya/logo/Karya%20(Dark)%20(1).png"
                  alt="Kaarya"
                  className="h-5 w-auto"
                />
              </div>
              <div className="p-5 font-semibold text-muted-foreground">Typical SaaS HRMS</div>
              {rows.map(([k, a, b]) => (
                <div key={k} className="contents">
                  <div className="border-t border-border p-5 font-medium text-ink">{k}</div>
                  <div className="border-t border-border bg-accent/60 p-5 font-semibold text-ink">
                    <span className="mr-2 text-success">✓</span>
                    {a}
                  </div>
                  <div className="border-t border-border p-5 text-muted-foreground">{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. features overview ---------- */

function FeaturesOverview() {
  const categories: [string, string, string, LucideIcon][] = [
    [
      "Employee Management",
      "Centralize employee profiles, personal details, job information, and documents.",
      "/features#feature-employee",
      Users,
    ],
    [
      "Organization Management",
      "Manage entities, departments, designations, levels, and employment types.",
      "/features#feature-organization",
      Building2,
    ],
    [
      "Leave & Attendance",
      "Track attendance, manage leave balances, configure policies, and holiday calendars.",
      "/features#feature-attendance",
      CalendarDays,
    ],
    [
      "Compensation & Salary Structure",
      "Organize salary structures, compensation components, and employee salary information.",
      "/features#feature-compensation",
      Wallet,
    ],
    [
      "Reimbursements",
      "Manage employee expense claims, approvals, and reimbursement status.",
      "/features#feature-reimbursement",
      Receipt,
    ],
    [
      "Onboarding & Offboarding",
      "Track employee joining, onboarding progress, and exit processes.",
      "/features#feature-onboarding",
      UserCheck,
    ],
    [
      "Policies & Access Management",
      "Manage organizational policies, user roles, permissions, and activity records.",
      "/features#feature-policies",
      ShieldCheck,
    ],
    [
      "Rewards & Recognition",
      "Recognize employee contributions and maintain reward records.",
      "/features#feature-rewards",
      Award,
    ],
  ];
  return (
    <section id="features" className="relative scroll-mt-24 px-4 py-24">
      <SectionHead title="Everything you need to manage your people." />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(([t, d, href, Icon]) => (
          <a
            key={t}
            href={href}
            className="reveal group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-lavender hover:shadow-float"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className="mt-5 font-bold text-ink">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              View Details <Arrow />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- 8. docs summary ---------- */

function DocsSummary() {
  const cards = [
    [
      "Getting Started",
      "Learn the basics and set up your first Kaarya instance.",
      "/docs/what-is-kaarya",
    ],
    [
      "Self-Hosting Guide",
      "Explore installation, configuration, upgrades, and backups.",
      "/docs/requirements",
    ],
    [
      "Core Concepts",
      "Understand organizations, entities, roles, and permissions.",
      "/docs/organization-vs-legal-entity",
    ],
    [
      "Developer Guide",
      "Explore architecture, APIs, data models, and contribution guidelines.",
      "/docs/architecture",
    ],
  ];
  return (
    <section id="docs" className="px-4 py-24 scroll-mt-24">
      <SectionHead
        title="Everything you need to get started."
        sub="Explore the documentation to deploy, configure, and work with Kaarya."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([t, d, href]) => (
          <a
            key={t}
            href={href}
            className="reveal group gradient-border rounded-2xl p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-float"
          >
            <h3 className="font-bold text-ink">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-primary">
              <span className="inline-flex gap-1">
                Open <Arrow />
              </span>
            </span>
          </a>
        ))}
      </div>
      <div className="reveal mt-10 flex justify-center">
        <Btn href={DOCS} variant="ghost">
          Browse All Documentation <Arrow />
        </Btn>
      </div>
    </section>
  );
}

/* ---------- 12 faq ---------- */

const FAQS: [string, [string, string][]][] = [
  [
    "GETTING TO KNOW KAARYA",
    [
      [
        "What is Kaarya?",
        "Kaarya is an open-source, self-hosted HRMS that brings employee management, attendance, leave, compensation, reimbursements and everyday HR operations together in one place.",
      ],
      [
        "Who is Kaarya built for?",
        "Kaarya is built for organizations of all sizes that want a simpler, more flexible way to manage their people operations. Whether you're a growing team or managing multiple business entities, Kaarya adapts to the way your organization works.",
      ],
      [
        "Can Kaarya adapt to our organization's way of working?",
        "Absolutely! Every organization has its own processes. Kaarya lets you configure roles, permissions, employee information, leave policies and approval workflows to suit your needs.",
      ],
    ],
  ],
  [
    "OWNERSHIP & FLEXIBILITY",
    [
      [
        "What does open-source mean for us?",
        "It means you're not limited to a closed system. Kaarya's source code is accessible under the AGPL-3.0 licence, giving your technical team the freedom to inspect, use, customize and extend the platform within the licence terms.",
      ],
      [
        "Is Kaarya free to use? Are there any additional costs?",
        "Kaarya has no per-employee software licence fee. If you need help with deployment, setup, or other technical support, additional charges may apply. [Contact us] to learn more.",
      ],
      [
        "Where is our employee data stored? Who can access it?",
        "Your data is stored on infrastructure managed by your organization. Within Kaarya, access is controlled through roles and permissions, so users can access information according to their assigned responsibilities.",
      ],
    ],
  ],
  [
    "HOSTING & SUPPORT",
    [
      [
        "Is Kaarya cloud-hosted or do we host it ourselves?",
        "Kaarya is designed for self-hosted deployment. You can run it on infrastructure your organization manages, including your own cloud environment. A separately managed Kaarya hosting service is not currently offered.",
      ],
      [
        "What if we need help setting up or using Kaarya?",
        "You can start with our documentation for setup and guidance. For questions, technical issues or suggestions, you can contact our team.",
      ],
    ],
  ],
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-2xl border bg-card px-6 shadow-soft transition-colors duration-300 ${open ? "border-lavender" : "border-border"}`}
    >
      <Button
        variant="ghost"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex h-auto w-full items-center justify-between gap-4 whitespace-normal py-5 text-left font-medium text-ink hover:bg-transparent"
      >
        {q}
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </Button>
      <div
        className={`grid transition-all duration-500 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="pb-5 leading-relaxed text-muted-foreground">
            {a.split(/\[([^\]]+)\]/).map((part, i) =>
              i % 2 ? (
                <a
                  key={i}
                  href="#contact"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {part}
                </a>
              ) : (
                part
              ),
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  const [cat, setCat] = useState(0);
  return (
    <section id="faqs" className="px-4 py-24">
      <SectionHead title="Frequently asked questions." />
      <div className="reveal mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
        {FAQS.map(([c], i) => (
          <Button
            variant="ghost"
            key={c}
            onClick={() => setCat(i)}
            aria-pressed={i === cat}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === cat ? "bg-primary text-primary-foreground" : "border border-border bg-card text-ink hover:border-lavender"}`}
          >
            {c}
          </Button>
        ))}
      </div>
      <div key={cat} className="mx-auto mt-8 max-w-3xl space-y-3 animate-fade-up">
        {(FAQS[cat]?.[1] ?? []).map(([q, a]) => (
          <FaqItem key={q} q={q} a={a} />
        ))}
      </div>
    </section>
  );
}

/* ---------- 11. final cta ---------- */

function FinalCta() {
  return (
    <section className="px-4 py-16">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-cta px-6 py-20 text-center shadow-float sm:px-16">
        <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full glow-lavender blur-3xl animate-drift" />
        <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
          Bring your HR operations together with Kaarya.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-primary-foreground/80">
          Manage your people, streamline everyday processes and configure your HR operations through
          one flexible, open-source platform.
        </p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <Btn href={GITHUB} variant="light">
            View on GitHub <Arrow />
          </Btn>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. multi-entity architecture ---------- */

function MultiTenant() {
  const node = "rounded-2xl border border-border bg-card px-5 py-4 text-center shadow-soft";
  return (
    <section className="px-4 py-24">
      <div className="reveal mx-auto grid max-w-6xl items-center gap-12 rounded-3xl border border-border bg-surface p-8 sm:p-14 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            One installation.{" "}
            <span className="font-display font-normal italic text-primary">Multiple entities.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Manage multiple entities through a single Kaarya deployment, with separate workspaces
            and administrative controls for each entity.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="font-bold text-ink">Instance Admin</div>
              <div className="mt-0.5 font-mono text-xs text-primary">/superadmin</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Manage the overall installation and create or administer entities.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="font-bold text-ink">Entity Admin</div>
              <div className="mt-0.5 font-mono text-xs text-primary">/entity</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Manage employee records, organizational settings, users, policies, and everyday HR
                operations within each entity.
              </p>
            </div>
          </div>
        </div>
        <div className="architecture-flow flex flex-col items-center">
          <div className={`${node} w-full max-w-xs`}>
            <div className="font-semibold text-ink">Instance Admin</div>
            <div className="text-xs text-muted-foreground">Organization</div>
            <div className="mt-1 font-mono text-xs text-primary">/superadmin</div>
          </div>
          <div className="h-8 w-px bg-lavender" />
          <div className="h-px w-2/3 bg-lavender" />
          <div className="grid w-full max-w-md grid-cols-3 gap-3">
            {[
              ["Entity A", "/entity"],
              ["Entity B", "/entity"],
              ["Entity C", "/entity"],
            ].map(([o, u]) => (
              <div key={o} className="flex flex-col items-center">
                <div className="h-6 w-px bg-lavender" />
                <div className={`${node} w-full px-3`}>
                  <div className="font-semibold text-ink">{o}</div>
                  <div className="mt-1 font-mono text-xs text-primary">{u}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. about ---------- */

function About() {
  return (
    <section id="about" className="scroll-mt-24 px-4 py-24">
      <div className="reveal mx-auto max-w-6xl rounded-3xl border border-border bg-surface p-8 sm:p-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              HR doesn&apos;t do one-size-fits-all.{" "}
              <span className="font-display font-normal italic text-primary">Neither do we.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Meet Kaarya - an <span className="font-semibold text-ink">open-source</span>,
              self-hosted HRMS that makes people management feel a little lighter. With flexible
              workflows, configurable processes and everything HR needs in one place, you get to do
              things your way.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <h3 className="font-bold text-ink">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Make HR simpler, smoother and a little more enjoyable for every organization.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <h3 className="font-bold text-ink">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Give organizations the freedom to shape their HR, their processes and their
                  possibilities.
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            <h3 className="text-lg font-bold text-ink">And here&apos;s what makes us different.</h3>
            {[
              [
                "Your way is the right way.",
                "Different teams, different rules. Configure your workflows and policies to fit the way you work.",
              ],
              [
                "Less routine, more room to move.",
                "Bring everyday HR tasks together and spend less time navigating disconnected processes.",
              ],
              [
                "Make yourself at home.",
                "Open-source and self-hosted, Kaarya gives you the freedom to host, customize and extend your HR platform.",
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h4 className="font-bold text-ink">{t}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 11. contact ---------- */

function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 px-4 py-24">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full glow-violet blur-2xl" />
      <div className="relative mx-auto grid max-w-4xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="reveal">
          <h2
            id="contact-title"
            tabIndex={-1}
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Good things start with a conversation.
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            Have questions, want to explore Kaarya, or discuss a deployment? We&apos;d love to hear
            from you.
          </p>
        </div>
        <div className="reveal rounded-3xl border border-border bg-card p-6 shadow-float sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Direct Contact
          </p>
          <a
            href="tel:+919885345581"
            className="mt-3 flex items-center gap-3 text-xl font-bold text-ink transition-colors hover:text-primary sm:text-2xl"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
              <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </span>
            +91 98853 45581
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:+919885345581"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call Us
            </a>
            <a
              href="https://wa.me/919885345581"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-lavender"
            >
              <MessageCircle className="h-4 w-4 text-primary" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
