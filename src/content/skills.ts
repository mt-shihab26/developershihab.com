import {
    C,
    ClaudeAI,
    DigitalOcean,
    Facebook,
    Git,
    Go,
    JavaScript,
    Laravel,
    Linux,
    MySQL,
    NeoVim,
    NodeJs,
    PHP,
    PostgreSQL,
    React,
    Redis,
    ShadcnUI,
    TailwindCSS,
    TypeScript,
    Vitest,
    VueJs,
    WordPress,
} from "developer-icons";

import type { TSkill } from "@/types/content";

import { development_start, finnext_start } from "@/content/information";
import { dateFormatYearCount, dateCountYearsSince } from "@/lib/dates";

import InertiaIcon from "@/components/icons/inertia-icon.astro";
import StripeIcon from "@/components/icons/stripe-icon.astro";
import TanStackIcon from "@/components/icons/tanstack-icon.astro";

export const skills: { label: string; items: TSkill[] }[] = [
    {
        label: "Languages",
        items: [
            {
                title: "TypeScript",
                href: "https://www.typescriptlang.org",
                since: finnext_start,
                icon: TypeScript,
            },
            {
                title: "JavaScript",
                href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
                since: development_start,
                icon: JavaScript,
            },
            {
                title: "PHP",
                href: "https://www.php.net",
                since: "May 2023",
                icon: PHP,
            },
            {
                title: "C/C++",
                href: "https://www.c-language.org",
                icon: C,
            },
            {
                title: "Go",
                href: "https://go.dev",
                icon: Go,
            },
        ],
    },
    {
        label: "Frameworks",
        items: [
            {
                title: "React",
                href: "https://react.dev",
                since: "May 2023",
                icon: React,
            },
            {
                title: "Laravel",
                href: "https://laravel.com",
                since: "May 2023",
                icon: Laravel,
            },
            {
                title: "Inertia.js",
                href: "https://inertiajs.com/",
                since: "May 2023",
                icon: InertiaIcon,
            },
            {
                title: "Tailwind CSS",
                href: "https://tailwindcss.com/",
                since: "May 2023",
                icon: TailwindCSS,
            },
            {
                title: "shadcn/ui",
                href: "https://ui.shadcn.com/",
                icon: ShadcnUI,
            },
            {
                title: "WordPress",
                href: "https://wordpress.org",
                icon: WordPress,
            },
            {
                title: "Node.js",
                href: "https://nodejs.org/",
                icon: NodeJs,
            },
            {
                title: "Vue.js",
                href: "https://vuejs.org",
                icon: VueJs,
                resume_disable: true,
            },
            {
                title: "TanStack",
                href: "https://tanstack.com",
                icon: TanStackIcon,
                resume_disable: true,
            },
        ],
    },
    {
        label: "Others",
        items: [
            {
                title: "MySQL",
                href: "https://www.mysql.com",
                icon: MySQL,
            },
            {
                title: "PostgreSQL",
                href: "https://www.postgresql.org",
                icon: PostgreSQL,
            },
            {
                title: "Redis",
                href: "https://redis.io",
                icon: Redis,
            },
            {
                title: "Pest",
                href: "https://pestphp.com",
            },
            {
                title: "Vitest",
                href: "https://vitest.dev",
                icon: Vitest,
            },
            {
                title: "Linux",
                href: "https://www.kernel.org",
                icon: Linux,
            },
            {
                title: "Git",
                href: "https://git-scm.com/",
                icon: Git,
            },
            {
                title: "GitHub Actions",
                href: "https://github.com/features/actions",
            },
            {
                title: "Neovim",
                href: "https://neovim.io",
                icon: NeoVim,
                resume_disable: true,
            },
            {
                title: "Stripe",
                href: "https://stripe.com",
                icon: StripeIcon,
            },
            {
                title: "Claude Code",
                href: "https://claude.ai/code",
                icon: ClaudeAI,
            },
            {
                title: "DigitalOcean",
                href: "https://digitalocean.com",
                icon: DigitalOcean,
            },
            {
                title: "Facebook API",
                href: "https://developers.facebook.com",
                icon: Facebook,
                resume_disable: true,
            },
        ],
    },
];

export const formatSkillDetail = (skill: TSkill): string =>
    skill.since ? dateFormatYearCount(dateCountYearsSince(skill.since)) : "";
