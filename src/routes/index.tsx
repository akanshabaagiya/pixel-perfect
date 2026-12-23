import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DemoForm } from "@/components/demo-form";
import { emptyDemoRequest, type DemoRequest } from "@/lib/demo-request";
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
  Play,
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
          "Kaarya is an open-source, self-hostable, multi-tenant HRMS. Run HR on your terms and keep control of your data.",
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
          <Eyebrow>OPEN-SOURCE • SELF-HOSTABLE • MULTI-TENANT HRMS</Eyebrow>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl xl:text-7xl">
            Run HR on <span className="font-display italic text-gradient">your terms.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Manage employee information, attendance, leave, compensation, and everyday HR operations
            with one flexible platform. Open-source, self-hostable, and built around the way your
            organization works.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Btn href="#contact">
              Request a Demo <Arrow />
            </Btn>
            <Btn href="#product" variant="ghost">
              Explore Kaarya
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
      <SectionHead
        title="Get started with Kaarya in four simple steps."
        sub="Set up your HR platform and bring your organization together."
      />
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
        title="Watch Kaarya in Action"
        sub="A closer look at how Kaarya brings your everyday HR operations together."
      />
      <div className="reveal mx-auto mt-10 max-w-4xl">
        <div className="gradient-border overflow-hidden rounded-3xl bg-accent/60 shadow-float">
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full border border-border bg-card text-primary shadow-soft">
              <Play className="ml-0.5 h-6 w-6" strokeWidth={1.75} aria-hidden />
            </span>
            <p className="text-sm font-medium text-muted-foreground">
              Product walkthrough coming soon
            </p>
          </div>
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
            <p className="mt-6 rounded-2xl border border-border bg-card px-5 py-4 font-semibold text-ink shadow-soft">
              Your organization defines the rules. Kaarya provides the system.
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
                <span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-md bg-ink text-xs text-primary-foreground">
                  K
                </span>
                Kaarya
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
      "Attendance & Leave",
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
    "General",
    [
      [
        "What is Kaarya?",
        "Kaarya is an open-source, self-hostable HRMS. It brings employee records, attendance, leave, compensation, reimbursements, policies and exits into one system you run yourself.",
      ],
      [
        "Who is Kaarya built for? Is it suitable for small teams and large companies?",
        "Kaarya is built for organizations that want to own their HR system: IT and DevOps teams who run it, HR and operations teams who configure it, and employees who use it every day. Its roles, fields and multi-tenant setup are meant to adapt to different sizes and structures.",
      ],
      [
        'What does "open source" mean here?',
        "The source code is public. You can inspect it, run it, modify it and fork it under the terms of its open-source license.",
      ],
      [
        "Is Kaarya really free? Are there any hidden costs?",
        "Yes, Kaarya is free and open source, with no hidden costs. If you need help with deployment, setup, or other technical support, additional charges may apply. [Contact us] to learn more.",
      ],
      [
        "Is there a hosted or cloud version, or only self-hosting?",
        "Kaarya is currently self-hosted only. No hosted or cloud version is offered at this time.",
      ],
    ],
  ],
  [
    "Self-hosting",
    [
      [
        "What do I need to self-host Kaarya?",
        "Kaarya is deployed with Docker. Detailed system requirements are being written and will be published in the Self-hosting docs.",
      ],
      [
        "How long does setup take?",
        "The quick start is three commands. Total setup time depends on your infrastructure and configuration, and a full installation guide is on the way.",
      ],
      [
        "How do I update to a new version?",
        "An upgrade guide is being prepared and will be published in the Self-hosting docs.",
      ],
      [
        "How do I back up and restore my data?",
        "Your data lives in your own database, so you stay in control of backups. A dedicated backup and restore guide is being prepared.",
      ],
      [
        "Do I need a technical team to run it?",
        "You need someone comfortable deploying and maintaining a Docker-based application. Day-to-day HR work does not require technical skills.",
      ],
    ],
  ],
  [
    "Security and data",
    [
      [
        "Where is my data stored, and who can see it?",
        "Your data is stored on servers you control. Inside Kaarya, who can see what is decided by the roles you configure, and sensitive fields such as salary can be masked.",
      ],
      [
        "How is access controlled and audited?",
        "Access is controlled through roles, and audit logs keep a record of actions for accountability and review.",
      ],
    ],
  ],
  [
    "Support",
    [
      [
        "What support is available if I get stuck?",
        "Start with the docs, then use GitHub Issues and Discussions to ask questions, report problems, or share feedback. If you need additional help, [contact us].",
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
          Your HR platform. Your infrastructure. Your rules.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-primary-foreground/80">
          Take control of your HR operations with an open-source platform built around your
          organization.
        </p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <Btn href={GITHUB} variant="light">
            View on GitHub <Arrow />
          </Btn>
          <Btn href={DOCS} variant="outline-light">
            Explore Documentation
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
            <span className="font-display font-normal italic text-primary">
              Multiple organizations.
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Manage multiple entities through a single Kaarya deployment, with separate workspaces
            and administrative controls for each organization.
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
              HR software you can{" "}
              <span className="font-display font-normal italic text-primary">truly own.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Kaarya is an <span className="font-semibold text-ink">open-source</span>,
              self-hostable HRMS from Mitt Arv, built so organizations can run HR on their own
              terms.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <h3 className="font-bold text-ink">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  HR software every organization can run on its own terms.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <h3 className="font-bold text-ink">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To give organizations an open, configurable HRMS they can host, shape, and extend,
                  while keeping control of their data.
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            {[
              [
                "Control matters",
                "Employee data is some of the most sensitive information an organization holds, yet HR software is often closed and vendor-hosted.",
              ],
              [
                "One size doesn't fit all",
                "Every organization works differently, but fixed workflows force teams to adapt to the tool.",
              ],
              [
                "Costs shouldn't scale per seat",
                "Per-employee licence fees add up as teams grow. Open source avoids the software licence fee.",
              ],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h3 className="font-bold text-ink">{t}</h3>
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
  const [details, setDetails] = useState<DemoRequest>(emptyDemoRequest);
  return (
    <section id="contact" className="relative scroll-mt-24 px-4 py-24">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full glow-violet blur-2xl" />
      <div className="relative mx-auto grid max-w-4xl items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="reveal">
          <h2
            id="contact-title"
            tabIndex={-1}
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Let's talk about Kaarya.
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            Looking to explore Kaarya, discuss deployment, or understand how it fits your
            organization? Get in touch.
          </p>
        </div>
        <div className="reveal rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="mb-4 text-[13px] leading-relaxed text-muted-foreground">
            Online sending isn't set up yet. For now, contact the maintainers through{" "}
            <a href={GITHUB} className="font-semibold text-primary underline underline-offset-4">
              GitHub
            </a>
            .
          </p>
          <DemoForm compact details={details} onChange={setDetails} />
        </div>
      </div>
    </section>
  );
}
