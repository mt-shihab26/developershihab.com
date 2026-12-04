import { contributions } from "@/content/contributions";

import { GitPullRequestIcon } from "lucide-react";
import { Heading } from "./heading";

export const Contributions = () => {
    return (
        <section>
            <Heading>Open Source Contributions</Heading>
            <div className="space-y-2">
                {contributions.map(({ repo, repo_url, prs }) => (
                    <div
                        key={repo}
                        className="break-inside-avoid border-b border-gray-200 pb-2 last:border-b-0 dark:border-gray-700"
                    >
                        <a
                            href={repo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block font-bold underline decoration-gray-400"
                        >
                            {repo}
                        </a>
                        <div className="mt-1 space-y-0.5">
                            {prs.map(contribution => (
                                <div key={contribution.pr}>
                                    <GitPullRequestIcon className="mr-1 inline h-3 w-3 text-gray-500 dark:text-gray-400" />
                                    <a
                                        href={contribution.pr_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline decoration-gray-400"
                                    >
                                        {contribution.pr}
                                    </a>
                                    <span className="ml-1 text-[10px]">
                                        {contribution.description}
                                        {contribution.closed && (
                                            <span className="ml-1 text-gray-500 dark:text-gray-400">
                                                (closed
                                                {contribution.upstream_url && (
                                                    <>
                                                        ,{" "}
                                                        <a
                                                            href={contribution.upstream_url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="underline decoration-gray-400"
                                                        >
                                                            resolved upstream
                                                        </a>
                                                    </>
                                                )}
                                                )
                                            </span>
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
