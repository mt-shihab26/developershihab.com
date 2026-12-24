import type { TExperience } from "@/types/content";

import { finnext_start } from "@/content/information";
import { dateCountYearsSince } from "@/lib/dates";

export const experiences: TExperience[] = [
    {
        company: {
            label: "Finnext",
            link: "https://finnext.co",
        },
        positions: [
            {
                title: "Software Engineer",
                start_date: finnext_start,
                description: [
                    `Lead developer of [paystubhero.com](https://paystubhero.com), a SaaS that generates US and Canadian paystubs, tax forms, and business documents. Built it from the first commit with one designer, launched it in ${finnext_start.split(" ")[1]}, and run it in production today.
  - Generates **5,000+ documents a month** with a **4.7-star Google rating**, on Laravel, React, MySQL, Redis queues with Horizon, and S3-compatible storage.
  - Cut PDF generation from **~5s to ~800ms** per document by reusing one warm headless Chrome process instead of launching a browser each time.
  - Made Stripe orders fulfill **exactly once** with an atomic database claim, so webhook and thank-you page races can't double-fulfill and failed emails retry safely.
  - Wrote **1,300+ automated tests** (Pest and Vitest) for tax calculations, checkout, and document generators, run in GitHub Actions on pull requests to main.
  - Built the admin panel and conversion tracking with Google Ads, Facebook Pixel and Conversions API, TikTok Ads, Klaviyo, and Google Tag Manager.`,
                    "Built [lucidmargins.com](https://lucidmargins.com), a financial analysis SaaS on Laravel, React, and PostgreSQL, with queued QuickBooks Online sync, **51 KPIs** tracked against targets, PDF and Excel reports, an AI assistant on the Laravel AI SDK, and **1,300+ automated tests**.",
                    "Built [practicescope.com](https://practicescope.com), an acquisition analysis SaaS in Go and PocketBase that uses AI to extract **50+ fields** from P&L statements and tax returns, then benchmarks **30+ metrics** for dentists buying a practice.",
                    "Manage **10+ DigitalOcean servers** for Finnext and its clients, with **zero-downtime deployments** through GitHub Actions, security upgrades, and maintenance.",
                    "Build and maintain custom WordPress plugins and websites for clients, including Quick Redirect Manager, which runs in production on paystubhero.com.",
                ],
                skills: [
                    "PHP",
                    "Laravel",
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Inertia.js",
                    "Tailwind CSS",
                    "shadcn/ui",
                    "Go",
                    "WordPress",
                    "MySQL",
                    "PostgreSQL",
                    "Redis",
                    "Stripe",
                    "GitHub Actions",
                    "DigitalOcean",
                ],
            },
        ],
    },
    {
        company: {
            label: "Systech Digital LTD",
            link: "https://systechdigital.com",
        },
        positions: [
            {
                title: "Software Engineer Intern (Industrial Attachment, required for the diploma)",
                start_date: "Jun 2024",
                end_date: "Sep 2024",
                description: [
                    "Built a Laravel e-commerce platform with an admin panel for products and orders.",
                    "Designed and built a custom PHP web application using the MVC pattern.",
                ],
                skills: ["PHP", "Laravel", "Tailwind CSS", "MySQL"],
            },
        ],
    },
];

export const getExperienceYears = (): number => dateCountYearsSince(finnext_start);
