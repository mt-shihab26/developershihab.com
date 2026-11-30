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
                    `Lead developer, with one designer, of [paystubhero.com](https://paystubhero.com), a SaaS that generates US and Canadian paystubs, tax forms, and business documents, built from the first commit and launched in ${finnext_start.split(" ")[1]}.
  - Run it in production with a **4.7-star Google rating** and **5,000+ documents a month**, across **~201K lines of code** and **4,500+ commits**, on Redis queues with Horizon and S3 storage.
  - Made Stripe order fulfillment (Laravel Cashier) run **exactly once** with an atomic database claim, so webhook and thank-you page races can't double-fulfill an order and failed email deliveries retry safely.
  - Cut PDF generation from **~5s to ~800ms** per document by keeping one headless Chrome process warm and reusing it across orders instead of launching a browser per document.
  - Built the admin panel for orders, customers, and coupons, including marketing and conversion tracking integrations for Google Ads, Facebook Pixel and Conversions API, TikTok Ads, Klaviyo, and Google Tag Manager.`,
                    "Built [lucidmargins.com](https://lucidmargins.com) on Laravel and React: QuickBooks Online sync, **51 KPIs** tracked against targets, PDF and Excel reporting, and an AI finance assistant built on the Laravel AI SDK.",
                    "Built [practicescope.com](https://practicescope.com) in Go and PocketBase. AI extracts **50+ fields** from P&L statements and tax returns and benchmarks **30+ metrics** for dentists buying a practice.",
                    "Manage **10+ DigitalOcean servers** for Finnext and its clients, with **zero-downtime Laravel deployments** through GitHub Actions, security and package upgrades, and maintenance.",
                    "Built and maintain custom WordPress plugins and websites for Finnext clients, including Quick Redirect Manager, a URL redirect plugin that runs in production on paystubhero.com.",
                ],
                skills: [
                    "PHP",
                    "Laravel",
                    "WordPress",
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Inertia.js",
                    "Tailwind CSS",
                    "shadcn/ui",
                    "Go",
                    "DigitalOcean",
                    "GitHub Actions",
                    "Stripe",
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
                    "Designed and built a custom web application in PHP using the MVC pattern.",
                    "Built a Laravel e-commerce platform with an admin panel for products and orders.",
                ],
                skills: ["PHP", "Laravel", "Tailwind CSS", "MySQL"],
            },
        ],
    },
];

export const getExperienceYears = (): number => dateCountYearsSince(finnext_start);
