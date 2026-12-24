import type { TProject } from "@/types/content";

import { dateCompareDesc } from "@/lib/dates";

export const project_categories = {
    client: "Client Projects",
    personal: "Personal Projects",
    tools: "Tools Projects",
} as const;

export const client_projects: TProject[] = [
    {
        slug: "paystubhero",
        name: "PaystubHero",
        preview: "https://paystubhero.com",
        case_study: "/case-studies/paystubhero",
        technologies: [
            "Laravel",
            "React",
            "PHP",
            "TypeScript",
            "Inertia.js",
            "Tailwind CSS",
            "shadcn/ui",
            "MySQL",
            "Redis",
            "Stripe",
            "Headless Chrome",
            "mPDF",
        ],
        description:
            "A SaaS that generates US and Canadian paystubs, tax forms (W-2, W-9, 1099-NEC, 1099-MISC, Schedule C), offer letters, and invoices. It calculates taxes and year-to-date totals automatically, takes payment through Stripe, and delivers PDFs by download or email.",
        start_date: "May 2023",
        resume: true,
        priority: 100,
    },
    {
        slug: "lucid-margins",
        name: "Lucid Margins",
        preview: "https://lucidmargins.com",
        technologies: [
            "Laravel",
            "React",
            "PHP",
            "TypeScript",
            "Inertia.js",
            "Tailwind CSS",
            "shadcn/ui",
            "PostgreSQL",
            "QuickBooks API",
        ],
        description:
            "A financial analysis SaaS for small businesses and accountants. It syncs QuickBooks Online or Excel/CSV data, tracks 51 KPIs against targets, and generates PDF and Excel reports. Its AI assistant uses read-only tools scoped to one company, so it answers from that company's real figures.",
        start_date: "Aug 2026",
        resume: true,
        priority: 95,
    },
    {
        slug: "practicescope",
        name: "PracticeScope",
        preview: "https://practicescope.com",
        technologies: ["Go", "PocketBase", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Stripe"],
        description:
            "An AI-powered acquisition analysis SaaS for dentists buying a practice. AI extracts 50+ fields from a P&L or tax return, the app benchmarks 30+ metrics, and buyers pay through Stripe for a personalized acquisition playbook. OpenAI and Anthropic sit behind one Go interface, so switching providers is a config change.",
        start_date: "Jan 2025",
        resume: true,
        priority: 90,
    },
];

export const personal_projects: TProject[] = [
    {
        slug: "kosh",
        name: "Kosh",
        source: "https://github.com/mt-shihab26/kosh",
        preview: "https://kosh.developershihab.com",
        technologies: ["Laravel", "React", "PHP", "TypeScript", "Inertia.js", "Tailwind CSS", "shadcn/ui", "SQLite"],
        description:
            "A personal finance tracker for multi-currency accounts, transfers, split and recurring transactions, budgets with alerts, reports, etc. Money totals use exact decimal arithmetic, and CSV imports detect duplicates and run as queued jobs in a single database transaction, so a failed import leaves nothing behind.",
        start_date: "Dec 2026",
        resume: true,
        priority: 120,
    },
    {
        slug: "pingr",
        name: "Pingr",
        source: "https://github.com/mt-shihab26/pingr",
        preview: "https://pingr.developershihab.com",
        technologies: [
            "Laravel",
            "React",
            "PHP",
            "TypeScript",
            "Inertia.js",
            "Laravel Reverb",
            "Tailwind CSS",
            "shadcn/ui",
        ],
        description:
            "An uptime monitoring app with public status pages, built with Laravel and React. Queued jobs check sites on a schedule, a live dashboard updates over Reverb, and teams get alerts by email, Slack, or webhook.",
        start_date: "Oct 2026",
        resume: true,
        priority: 110,
        draft: true,
    },
    {
        slug: "rawdo",
        name: "Rawdo",
        source: "https://github.com/mt-shihab26/rawdo",
        preview: "https://rawdo.developershihab.com",
        technologies: ["PHP", "Tailwind CSS"],
        description:
            "A task management application built from scratch in plain PHP and structured like a small PHP framework, with its own routing, dependency-injection container, database/model layer, validation, and session-based authentication.",
        start_date: "Aug 2026",
        resume: false,
        priority: 100,
        draft: true,
    },
    {
        slug: "strokr",
        name: "Strokr",
        source: "https://github.com/mt-shihab26/strokr",
        preview: "https://strokr.developershihab.com",
        technologies: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "GSAP", "Drizzle ORM"],
        description:
            "A keyboard-first typing speed trainer. It gives per-character feedback as you type, charts WPM and accuracy after each test, and keeps a history of past tests.",
        start_date: "Oct 2026",
        resume: true,
        priority: 70,
        draft: true,
    },
];

export const tools_projects: TProject[] = [
    {
        slug: "orivo",
        name: "Orivo",
        source: "https://github.com/mt-shihab26/orivo",
        technologies: ["Go", "raylib", "Todoist API"],
        description:
            "A desktop Pomodoro timer written in Go with raylib that I use every day. It syncs todos with Todoist, logs work sessions back to each task, and ships for x86_64 and ARM64 Linux through GitHub Actions, with 100+ Go tests.",
        start_date: "Mar 2026",
        resume: true,
        priority: 100,
    },
    {
        slug: "quick-redirect-manager",
        name: "Quick Redirect Manager",
        source: "https://github.com/mt-shihab26/quick-redirect-manager",
        technologies: ["PHP", "WordPress"],
        description:
            "A WordPress plugin for managing 301 and 302 redirects, used in production on paystubhero.com. It stores them in WordPress's native options table, so it needs no extra database tables.",
        start_date: "Dec 2024",
        end_date: "Jan 2025",
        resume: true,
        priority: 80,
    },
    {
        slug: "swiss",
        name: "Swiss",
        source: "https://github.com/mt-shihab26/swiss",
        preview: "https://swiss.developershihab.com",
        technologies: ["TypeScript", "Astro", "Tailwind CSS", "shadcn/ui"],
        description:
            "Free browser-based tools like a QR code generator, password generator, and unit converter. No sign-up required.",
        start_date: "Apr 2025",
        resume: false,
        priority: 70,
    },
];

const all_projects = [...client_projects, ...personal_projects, ...tools_projects];

export const getProject = (slug?: string): TProject | undefined =>
    slug ? all_projects.find(project => project.slug === slug) : undefined;

const publish = (list: TProject[]): TProject[] =>
    list
        .filter(project => project.resume && !project.draft)
        .sort((a, b) => {
            const priorityA = a.priority ?? 0;
            const priorityB = b.priority ?? 0;

            if (priorityA !== priorityB) return priorityB - priorityA;

            return dateCompareDesc(a.start_date, b.start_date);
        });

export const getProjectsByCategory = () => ({
    client: publish(client_projects),
    personal: publish(personal_projects),
    tools: publish(tools_projects),
});
