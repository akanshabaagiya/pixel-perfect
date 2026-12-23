import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  Building2,
  CalendarDays,
  Receipt,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Arrow, Btn, Eyebrow, Footer, Nav, useReveal } from "@/components/site";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features | Kaarya HRMS" },
      {
        name: "description",
        content:
          "Explore Kaarya's eight core HR modules: employee management, organization structure, leave & attendance, compensation, reimbursements, onboarding, policies, and recognition.",
      },
      { property: "og:title", content: "Features | Kaarya HRMS" },
      {
        property: "og:description",
        content: "Everything you need to manage your people in one open-source, self-hosted HRMS.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: FeaturesPage,
});

type FeatureCategory = {
  id: string;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
  screenshot: string;
  icon: LucideIcon;
};

const FEATURES: FeatureCategory[] = [
  {
    id: "feature-employee",
    title: "Employee Management",
    summary: "Centralize employee profiles, personal details, job information, and documents.",
    details:
      "Keep every employee record structured and easy to find - from job history and reporting lines to identity, bank, and statutory details.",
    highlights: [
      "Centralized employee directory & profiles",
      "Job details, departments & reporting lines",
      "Verified identity & document records",
      "Profile change requests & lifecycle history",
    ],
    screenshot: "/assets/kaarya/screenshots/Employee%20management.png",
    icon: Users,
  },
  {
    id: "feature-organization",
    title: "Organization Management",
    summary: "Manage entities, departments, designations, levels, and employment types.",
    details:
      "Model your company structure accurately across one or multiple entities, with clean separation between organization-wide and entity-level settings.",
    highlights: [
      "Multi-Entity & legal entity support",
      "Configurable departments & job titles",
      "Organizational levels & employment types",
      "Interactive org chart & reporting structure",
    ],
    screenshot: "/assets/kaarya/screenshots/Organisational%20Management.png",
    icon: Building2,
  },
  {
    id: "feature-attendance",
    title: "Leave & Attendance",
    summary: "Track attendance, manage leave balances, configure policies, and holiday calendars.",
    details:
      "Support how your teams actually work with flexible tracking modes, custom leave types, location-aware holiday calendars, and clear approval flows.",
    highlights: [
      "Leave-based, check-in/out & hybrid tracking",
      "Configurable leave types & entitlements",
      "Location-specific holiday calendars",
      "Self-service requests & balance visibility",
    ],
    screenshot: "/assets/kaarya/screenshots/Attendance%20And%20leave.png",
    icon: CalendarDays,
  },
  {
    id: "feature-compensation",
    title: "Compensation & Salary Structure",
    summary:
      "Organize salary structures, compensation components, and employee salary information.",
    details:
      "Define transparent salary structures and compensation components while keeping sensitive financial data protected behind role-based access.",
    highlights: [
      "Structured salary & pay components",
      "Grade & level-based compensation",
      "Employee salary & payslip records",
      "Role-based masking for sensitive data",
    ],
    screenshot: "/assets/kaarya/screenshots/Compensation%20&%20Salary%20Structure.png",
    icon: Wallet,
  },
  {
    id: "feature-reimbursement",
    title: "Reimbursements",
    summary: "Manage employee expense claims, approvals, and reimbursement status.",
    details:
      "Give employees a straightforward way to submit expense claims with supporting documents, while managers and finance teams track approvals clearly.",
    highlights: [
      "Structured expense claim submissions",
      "Supporting receipt & document uploads",
      "Manager & finance review workflows",
      "Real-time claim status tracking",
    ],
    screenshot: "/assets/kaarya/screenshots/Reimbursment.png",
    icon: Receipt,
  },
  {
    id: "feature-onboarding",
    title: "Onboarding & Offboarding",
    summary: "Track employee joining, onboarding progress, and exit processes.",
    details:
      "Guide new hires from invitation to active status - including bulk CSV/Excel onboarding - and manage structured exit pipelines when people move on.",
    highlights: [
      "Email invitations & bulk employee upload",
      "Onboarding progress tracking",
      "Structured offboarding & exit pipeline",
      "Complete lifecycle & status records",
    ],
    screenshot: "/assets/kaarya/screenshots/Offboarding%20and%20onboarding.png",
    icon: UserCheck,
  },
  {
    id: "feature-policies",
    title: "Policies & Access Management",
    summary: "Manage organizational policies, user roles, permissions, and activity records.",
    details:
      "Control exactly who can view or edit sensitive HR data with job-title permissions, column-level field masking, and full audit logs.",
    highlights: [
      "Granular role-based access control",
      "Column-level sensitive field masking",
      "Organizational policies & acknowledgements",
      "Activity logs & audit trail",
    ],
    screenshot: "/assets/kaarya/screenshots/Policies%20&%20Access%20management.png",
    icon: ShieldCheck,
  },
  {
    id: "feature-rewards",
    title: "Rewards & Recognition",
    summary: "Recognize employee contributions and maintain reward records.",
    details:
      "Build a culture of appreciation by recording employee recognition, milestones, and rewards in one place alongside their profile.",
    highlights: [
      "Employee recognition & appreciation",
      "Structured reward & milestone records",
      "Team & contribution visibility",
      "Integrated with employee profiles",
    ],
    screenshot: "/assets/kaarya/screenshots/Rewards%20&Recognition.png",
    icon: Award,
  },
];

function FeaturesPage() {
  useReveal();
  return (
    <div className="relative overflow-x-hidden">
      <Nav />
      <main className="px-4 pb-24 pt-28 sm:pt-36">
        <section className="mx-auto max-w-4xl text-center">
          <div className="animate-fade-up">
            <Eyebrow>FEATURES</Eyebrow>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl">
              Everything you need to{" "}
              <span className="font-display italic text-gradient">manage your people.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explore the eight core areas of Kaarya - built to be configured around your
              organization&apos;s structure, policies, and everyday HR workflows.
            </p>
          </div>

          <nav
            aria-label="Feature categories"
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {FEATURES.map((f) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-ink shadow-soft transition-colors hover:border-lavender hover:bg-accent"
              >
                {f.title}
              </a>
            ))}
          </nav>
        </section>

        <div className="mx-auto mt-16 max-w-6xl divide-y divide-border">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const reversed = index % 2 === 1;
            return (
              <section
                key={feature.id}
                id={feature.id}
                className="reveal scroll-mt-28 py-16 first:pt-8 lg:py-20"
              >
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                  <div className={reversed ? "lg:order-2" : ""}>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                      {feature.title}
                    </h2>
                    <p className="mt-3 text-base font-semibold text-ink/90">{feature.summary}</p>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{feature.details}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {feature.highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={reversed ? "lg:order-1" : ""}>
                    <div className="gradient-border overflow-hidden rounded-3xl bg-card shadow-soft">
                      <img
                        src={feature.screenshot}
                        alt={`${feature.title} interface in Kaarya`}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section className="mx-auto mt-8 max-w-6xl">
          <div className="reveal relative overflow-hidden rounded-3xl bg-cta px-6 py-16 text-center shadow-float sm:px-16">
            <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full glow-lavender blur-3xl animate-drift" />
            <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
              See Kaarya in action.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-primary-foreground/80">
              Request a demo, or explore the documentation to deploy it on your own infrastructure.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Btn href="/#contact" variant="light">
                Contact for Demo <Arrow />
              </Btn>
              <Btn href="/docs" variant="outline-light">
                Explore Documentation
              </Btn>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
