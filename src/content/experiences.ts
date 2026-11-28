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
                title: "Software Engineer (Contract)",
                start_date: finnext_start,
                description: [
                    `Finnext is a software agency, and my main work is its client [paystubhero.com](https://paystubhero.com), a SaaS that generates US and Canadian paystubs, W-2, 1099, and other tax and business documents. As the sole developer alongside one designer, I built it from the first line of code, launched it in ${finnext_start.split(" ")[1]}, and maintain it in production: **839K+ customers**, a **4.7-star Google rating**, **5,000+ documents a month**, **~201K lines of code** across **4,500+ commits**, with Redis queues on Horizon and S3 storage.
  - Made Stripe order fulfillment (Laravel Cashier) run **exactly once** with an atomic database claim, so webhook and thank-you page races can't double-fulfill an order and failed email deliveries retry safely.
  - Sped up PDF generation by keeping one headless Chrome process warm and reusing it across orders instead of launching a browser per document, with mPDF templates and multi-document merging.
  - Integrated Google Ads, Facebook Pixel and Conversions API, TikTok Ads, Klaviyo, and Google Tag Manager for marketing and conversion tracking.`,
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
                title: "Software Engineer Intern (Diploma Industrial Attachment)",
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

export const getExperienceYears = (): number => {
    const starts = experiences.flatMap(e => e.positions.map(position => position.start_date));
    return Math.max(...starts.map(dateCountYearsSince));
};
