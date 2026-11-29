import { skills } from "@/content/skills";
import { dateCountYearsSince, dateFormatYearCount } from "@/lib/dates";
import { separator } from "@/lib/utils";

import { Heading } from "./heading";

export const Skills = () => {
    return (
        <section className="break-inside-avoid">
            <Heading>Skills</Heading>
            <div className="space-y-2">
                {skills.map((category, categoryIndex) => (
                    <div key={categoryIndex}>
                        <h4 className="mb-0.5 pb-0.5 font-bold underline decoration-gray-400">{category.label}</h4>
                        <div>
                            {category.items
                                .filter(skill => !skill.resume_disable)
                                .map((skill, index, list) => (
                                    <span key={index}>
                                        <span className="whitespace-nowrap">
                                            {skill.resume_title ?? skill.title}
                                            {skill.since && (
                                                <span className="ml-1 text-[10px]">
                                                    ({dateFormatYearCount(dateCountYearsSince(skill.since))})
                                                </span>
                                            )}
                                        </span>
                                        {index < list.length - 1 && ` ${separator} `}
                                    </span>
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
