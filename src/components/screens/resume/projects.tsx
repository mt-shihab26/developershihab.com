import type { TProject } from "@/types/content";

import { website } from "@/content/information";
import { project_categories, getResumeProjectsByCategory } from "@/content/projects";
import { separator } from "@/lib/utils";

import { Code2 } from "lucide-react";
import { Heading } from "./heading";

const ProjectCard = ({ project, caseStudy }: { project: TProject; caseStudy?: string }) => (
    <div className="break-inside-avoid border-b border-gray-200 pb-3 last:border-b-0 dark:border-gray-700">
        <div className="flex items-center gap-1.5">
            <Code2 className="h-4 w-4 bg-white text-gray-500 dark:bg-black dark:text-gray-400" />
            <div className="flex items-center gap-1">
                <h3 className="font-bold">{project.name}</h3>
                {project.preview && (
                    <a
                        href={project.preview}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-gray-400"
                    >
                        ({project.preview.split("//")[1]})
                    </a>
                )}
            </div>
        </div>
        <div className="relative mt-1 space-y-0.5 pl-1 before:absolute before:inset-y-2 before:left-2 before:w-px before:bg-gray-200 dark:before:bg-gray-700">
            {project.source && (
                <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block pl-7 underline decoration-gray-400"
                >
                    {project.source.split("//")[1]}
                </a>
            )}
            <p className="pl-7">{project.description}</p>
            {project.technologies.length > 0 && (
                <div className="pt-1 pl-7">{project.technologies.join(` ${separator} `)}</div>
            )}
            {caseStudy && (
                <p className="pt-1 pl-7">
                    Case study:{" "}
                    <a
                        href={caseStudy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-gray-400"
                    >
                        {caseStudy.split("//")[1]}
                    </a>
                </p>
            )}
        </div>
    </div>
);

const ProjectGroup = ({ title, projects }: { title: string; projects: TProject[] }) => {
    if (projects.length === 0) return null;
    return (
        <div className="space-y-1">
            <h3 className="break-after-avoid font-semibold tracking-wide uppercase">{title}</h3>
            {projects.map((project, index) => (
                <ProjectCard
                    key={index}
                    project={project}
                    caseStudy={project.case_study && `${website}${project.case_study}`}
                />
            ))}
        </div>
    );
};

export const Projects = () => {
    const { professional, open_source, personal } = getResumeProjectsByCategory();

    return (
        <section className="space-y-2">
            <Heading>Projects</Heading>
            <ProjectGroup title={project_categories.professional} projects={professional} />
            <ProjectGroup title={project_categories.personal} projects={personal} />
            <ProjectGroup title={project_categories.open_source} projects={open_source} />
        </section>
    );
};
