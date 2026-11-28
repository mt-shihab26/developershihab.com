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
                    `Finnext is a software agency. My main work is its client [paystubhero.com](https://paystubhero.com), a SaaS for paystubs and tax forms, which I have built and maintained as the sole developer, alongside one designer, since launch in ${finnext_start.split(" ")[1]}.`,
                    "Maintain PaystubHero in production, shipping new features and fixes for a platform that generates **5,000+ financial documents a month**.",
                    "Built [lucidmargins.com](https://lucidmargins.com) on Laravel and React: QuickBooks Online sync, **51 KPIs** tracked against targets, PDF and Excel reporting, and an AI finance assistant built on the Laravel AI SDK.",
                    "Built [practicescope.com](https://practicescope.com) in Go and PocketBase. AI extracts **50+ fields** from P&L statements and tax returns and benchmarks **30+ metrics** for dentists buying a practice.",
                    "Own features end to end: database design, APIs, React UIs with Inertia.js, Stripe payments, and cloud deployment.",
                    "Built and maintain custom WordPress plugins and client websites, including Quick Redirect Manager, which runs in production on paystubhero.com.",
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
