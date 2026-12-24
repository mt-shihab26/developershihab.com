import { contributions } from "@/content/contributions";
import { getExperienceYears } from "@/content/experiences";

import { Heading } from "./heading";

export const Summary = () => {
    const mergedPrs = contributions.reduce((count, group) => count + group.prs.filter(pr => !pr.closed).length, 0);

    return (
        <section>
            <Heading>Summary</Heading>
            <div className="space-y-1.5">
                <div>
                    <span className="font-semibold">Software Engineer</span> with{" "}
                    <span className="font-semibold">{getExperienceYears()}+ years of professional experience</span> in{" "}
                    <span className="font-semibold">full-stack web development</span>, building SaaS products from the
                    first commit and running them in production for paying customers. Lead developer of a SaaS that
                    generates <span className="font-semibold">5,000+ documents a month</span>. I work mainly with{" "}
                    <span className="font-semibold">
                        PHP, Laravel, JavaScript/TypeScript, React, MySQL, PostgreSQL, Tailwind CSS, and WordPress
                    </span>{" "}
                    and own features end to end, from the database schema and API to the UI, automated tests, and cloud
                    deployment. I also build with AI coding agents such as Claude Code and Codex.
                </div>
                <div>
                    I started through competitive programming and have solved{" "}
                    <span className="font-semibold">1,000+ problems</span> on Codeforces, LightOJ, and LeetCode (
                    <a
                        href="https://github.com/mt-shihab26/problem_library"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-gray-400"
                    >
                        github.com/mt-shihab26/problem_library
                    </a>
                    ), and I have had <span className="font-semibold">{mergedPrs} pull requests merged</span> into
                    Laravel's open source repositories.
                </div>
            </div>
        </section>
    );
};
