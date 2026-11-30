import { skills } from "@/content/skills";
import { dateCountYearsSince, dateFormatYearCount } from "@/lib/dates";

import { Heading } from "./heading";

export const Skills = () => {
    return (
        <section>
            <Heading>Skills</Heading>
            <div className="space-y-2">
                {skills.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="break-inside-avoid">
                        <h4 className="mb-0.5 pb-0.5 font-bold underline decoration-gray-400">{category.label}</h4>
                        <ul>
                            {category.items
                                .filter(skill => !skill.resume_disable)
                                .map((skill, index) => (
                                    <li key={index}>
                                        {skill.resume_title ?? skill.title}
                                        {skill.since && (
                                            <span className="ml-1 text-[10px]">
                                                ({dateFormatYearCount(dateCountYearsSince(skill.since))})
                                            </span>
                                        )}
                                    </li>
                                ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};
