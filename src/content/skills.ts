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
    OpenAI,
    PHP,
    React,
    ShadcnUI,
    TailwindCSS,
    TypeScript,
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
                level: "Advanced",
                icon: TypeScript,
            },
            {
                title: "JavaScript",
                href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
                since: development_start,
                level: "Advanced",
                icon: JavaScript,
            },
            {
                title: "PHP",
                href: "https://www.php.net",
                since: "May 2023",
                level: "Advanced",
                icon: PHP,
            },
            {
                title: "C/C++",
                href: "https://www.c-language.org",
                level: "Intermediate",
                icon: C,
            },
            {
                title: "Go",
                href: "https://go.dev",
                level: "Intermediate",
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
                level: "Advanced",
                icon: React,
            },
            {
                title: "Laravel",
                href: "https://laravel.com",
                since: "May 2023",
                level: "Advanced",
                icon: Laravel,
            },
            {
                title: "Inertia.js",
                href: "https://inertiajs.com/",
                since: "May 2023",
                level: "Advanced",
                icon: InertiaIcon,
            },
            {
                title: "Tailwind CSS",
                href: "https://tailwindcss.com/",
                since: "May 2023",
                level: "Advanced",
                icon: TailwindCSS,
            },
            {
                title: "shadcn/ui",
                href: "https://ui.shadcn.com/",
                since: "Jan 2024",
                resume_hide_since: true,
                level: "Advanced",
                icon: ShadcnUI,
            },
            {
                title: "WordPress",
                href: "https://wordpress.org",
                level: "Intermediate",
                icon: WordPress,
            },
            {
                title: "Node.js",
                href: "https://nodejs.org/",
                level: "Intermediate",
                icon: NodeJs,
            },
            {
                title: "Vue.js",
                href: "https://vuejs.org",
                level: "Basic",
                icon: VueJs,
                resume_disable: true,
            },
            {
                title: "TanStack",
                href: "https://tanstack.com",
                level: "Basic",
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
                level: "Intermediate",
                icon: MySQL,
            },
            {
                title: "Linux",
                href: "https://www.kernel.org",
                level: "Intermediate",
                icon: Linux,
            },
            {
                title: "Git",
                href: "https://git-scm.com/",
                level: "Intermediate",
                icon: Git,
            },
            {
                title: "GitHub Actions",
                href: "https://github.com/features/actions",
                level: "Intermediate",
            },
            {
                title: "Neovim",
                href: "https://neovim.io",
                level: "Intermediate",
                icon: NeoVim,
                resume_disable: true,
            },
            {
                title: "Stripe",
                href: "https://stripe.com",
                level: "Intermediate",
                icon: StripeIcon,
            },
            {
                title: "Claude Code",
                href: "https://claude.ai/code",
                level: "Advanced",
                icon: ClaudeAI,
            },
            {
                title: "DigitalOcean",
                href: "https://digitalocean.com",
                level: "Intermediate",
                icon: DigitalOcean,
            },
            {
                title: "OpenAI API",
                href: "https://platform.openai.com",
                level: "Intermediate",
                icon: OpenAI,
            },
            {
                title: "Facebook API",
                href: "https://developers.facebook.com",
                level: "Basic",
                icon: Facebook,
                resume_disable: true,
            },
        ],
    },
];

export const formatSkillDetail = (skill: TSkill, separator = ", "): string => {
    const details = [skill.level, skill.since && dateFormatYearCount(dateCountYearsSince(skill.since))];

    return details.filter(Boolean).join(separator);
};
