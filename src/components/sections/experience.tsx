import * as React from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { 
    Sheet, 
    SheetContent, 
    SheetDescription, 
    SheetHeader, 
    SheetTitle, 
    SheetTrigger 
} from "../ui/sheet";
import { ArrowRight, Briefcase, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
    description: string;
    tech_used: string[];
    highlights: string[];
}

interface ExperienceItem {
    id: string;
    title: string;
    time: string;
    role: string;
    description: string;
    responsibilities: string[];
    projects: Project[];
}

interface ExperienceProps {
    data?: ExperienceItem[];
    skills?: { list?: { skill?: string; icon?: string }[] }[];
}

const technologyIcons: Record<string, string> = {
    "python": "devicon-python-plain",
    "terraform": "devicon-terraform-plain",
    "aws": "devicon-amazonwebservices-plain",
    "fastmcp": "devicon-python-plain",
    "google vertex ai": "devicon-googlecloud-plain",
    "aem": "devicon-javascript-plain",
    "snowflake": "",
    "java sprint boot": "devicon-spring-plain",
    "openshift virtualization": "devicon-redhat-plain",
    "oc cli": "devicon-redhat-plain",
    "ansible automation platform": "devicon-ansible-plain",
    "apache sling": "devicon-java-plain",
    "osgi": "devicon-java-plain",
    "react": "devicon-react-original",
    "amazon eks": "devicon-kubernetes-plain",
    "aws eks": "devicon-kubernetes-plain",
    "helm": "devicon-kubernetes-plain",
    "aws cli": "devicon-amazonwebservices-plain",
    "gitlab": "devicon-gitlab-plain",
    "gitlab pipelines": "devicon-gitlab-plain",
    "gitlab pipeline": "devicon-gitlab-plain",
    "openstack cli": "devicon-redhat-plain",
    "cypress": "devicon-cypressio-plain",
    "markdown documentation": "devicon-markdown-original",
    "git": "devicon-git-plain",
    "java": "devicon-java-plain",
    "javascript": "devicon-javascript-plain",
    "docker-compose": "devicon-docker-plain",
    "angular js": "devicon-angularjs-plain",
    "angular": "devicon-angular-plain",
    "django": "devicon-django-plain",
    "jenkins": "devicon-jenkins-plain",
    "powershell": "devicon-powershell-plain",
    "html": "devicon-html5-plain",
    "css": "devicon-css3-plain",
};

const defaultExperienceData: ExperienceItem[] = [
    {
        id: "apple_part",
        title: "Apple",
        time: "2022 - Present",
        role: "Software Engineer",
        description: "Working on Core ML and Foundation Models at Apple.",
        responsibilities: [
            "Develop and optimize Core ML features",
            "Work on Foundation Models implementation",
            "Collaborate with cross-functional teams on ML initiatives"
        ],
        projects: [
            {
                description: "Core ML Optimization",
                tech_used: ["Swift", "C++", "Python", "TensorFlow"],
                highlights: [
                    "Improved model inference performance on Apple devices",
                    "Implemented optimized model conversion pipelines",
                    "Enhanced on-device ML capabilities"
                ]
            }
        ]
    },
    {
        id: "amazon_part",
        title: "Amazon",
        time: "2020 - 2022",
        role: "Software Development Engineer",
        description: "Worked on various aspects of the Amazon Prime Video platform.",
        responsibilities: [
            "Develop and maintain Prime Video features",
            "Optimize streaming performance across devices",
            "Implement analytics for user engagement tracking"
        ],
        projects: [
            {
                description: "Prime Video Streaming Optimization",
                tech_used: ["Java", "AWS", "React", "Node.js"],
                highlights: [
                    "Reduced buffering time by 30% through adaptive bitrate improvements",
                    "Implemented cross-platform playback synchronization",
                    "Built analytics dashboard for streaming quality metrics"
                ]
            }
        ]
    }
];

export default function Experience({ data = defaultExperienceData, skills = [] }: ExperienceProps) {
    const skillIcons = new Map<string, string>();
    for (const category of skills) {
        for (const skill of category.list ?? []) {
            if (skill.skill && skill.icon) skillIcons.set(skill.skill.toLowerCase(), skill.icon);
        }
    }

    return (
        <Card id="experience" className="scroll-mt-6">
            <CardHeader>
                <CardTitle asChild className="text-2xl tracking-tight">
                    <h2 className="flex items-center gap-x-2">
                        <Briefcase aria-hidden="true" className="inline-block h-7 w-7 text-[var(--portfolio-accent)]" />
                        Experience
                    </h2>
                </CardTitle>
                <CardDescription className="text-muted-foreground mt-2"></CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-8 text-sm">
                    {data.map((experience, index) => (
                        <div key={index} className="relative pb-8">
                            {index < data.length - 1 && (
                                <div className="absolute left-5 top-5 h-full w-0.5 bg-border"></div>
                            )}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center relative">
                                        <div className="h-2.5 w-2.5 rounded-sm bg-primary"></div>
                                    </div>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-bold text-base">{experience.title}</h3>
                                        <span className="text-xs bg-muted px-2 py-1 rounded">{experience.time}</span>
                                    </div>
                                    <p
                                        className="text-muted-foreground font-medium mt-1"
                                        dangerouslySetInnerHTML={{ __html: experience.role }}
                                    />
                                    <p className="mt-3 line-clamp-3 max-w-[65ch] text-sm leading-7 text-muted-foreground">{experience.description}</p>
                                    <div className="mt-3">
                                        <Sheet>
                                            <SheetTrigger asChild>
                                                <Button variant="outline" size="sm" aria-label={`Read more about ${experience.title}`} className="h-8 border-[var(--portfolio-accent)] text-xs font-semibold text-[var(--portfolio-accent)]">
                                                    Read more
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </Button>
                                            </SheetTrigger>
                                            <SheetContent
                                                className="w-[92vw] gap-0 overflow-hidden rounded-none border-l border-border p-0 sm:w-full sm:max-w-[800px]"
                                            >
                                                <SheetHeader className="border-b border-border bg-muted/40 px-6 py-6 text-left sm:px-8">
                                                    <div className="mx-auto w-full max-w-[70ch] space-y-1.5 break-words pr-8">
                                                        <p className="section-eyebrow">experience record</p>
                                                        <SheetTitle className="text-xl">{experience.title}</SheetTitle>
                                                        <SheetDescription>
                                                            <span className="font-medium text-foreground">{experience.role}</span>
                                                            <span className="mx-2">•</span>
                                                            {experience.time}
                                                        </SheetDescription>
                                                    </div>
                                                </SheetHeader>
                                                <div className="min-h-0 flex-1 overflow-y-auto px-6 py-7 sm:px-8">
                                                  <div className="mx-auto max-w-[70ch] break-words pb-4 text-sm leading-7 text-muted-foreground">
                                                    <section className="space-y-3">
                                                        <h4 className="section-eyebrow text-xs">Description</h4>
                                                        <p>{experience.description}</p>
                                                    </section>

                                                    {experience.responsibilities?.length > 0 && (
                                                        <section className="mt-8 space-y-4 border-t border-border pt-7">
                                                            <h4 className="section-eyebrow text-xs">Responsibilities</h4>
                                                            <ul className="space-y-4">
                                                                {experience.responsibilities.map((responsibility, responsibilityIndex) => (
                                                                    <li key={responsibilityIndex} className="flex gap-3">
                                                                        <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 flex-shrink-0 bg-[var(--portfolio-accent)]" />
                                                                        <span>{responsibility}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </section>
                                                    )}

                                                    {experience.projects?.length > 0 && (
                                                        <section className="mt-8 space-y-5 border-t border-border pt-7">
                                                            <h4 className="section-eyebrow text-xs">
                                                                Projects ({experience.projects.length})
                                                            </h4>
                                                            {experience.projects.map((project, projectIndex) => (
                                                                <article key={projectIndex} className="border border-border bg-muted/30 p-5 shadow-[3px_3px_0_var(--border)] sm:p-6">
                                                                    <h3 className="font-semibold leading-7 text-foreground">{project.description}</h3>

                                                                    {project.tech_used?.length > 0 && (
                                                                        <div className="mt-3">
                                                                            <p className="section-eyebrow mb-2">Technologies</p>
                                                                            <div className="flex flex-wrap gap-2">
                                                                                {project.tech_used.map((tech, techIndex) => {
                                                                                    const name = tech.trim().toLowerCase();
                                                                                    const icon = technologyIcons[name] ?? skillIcons.get(name);
                                                                                    return (
                                                                                        <span key={techIndex} className="flex items-center gap-2 rounded bg-muted px-3 py-1.5 text-sm leading-5 text-foreground">
                                                                                            {icon ? <i aria-hidden="true" className={icon} /> : <Code2 aria-hidden="true" className="h-4 w-4 shrink-0" />}
                                                                                            <span>{tech}</span>
                                                                                        </span>
                                                                                    );
                                                                                })}
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    {project.highlights?.length > 0 && (
                                                                        <div className="mt-4">
                                                                            <p className="section-eyebrow mb-2">Responsibilities &amp; impact</p>
                                                                            <ul className="space-y-4">
                                                                                {project.highlights.map((highlight, highlightIndex) => (
                                                                                    <li key={highlightIndex} className="flex gap-3">
                                                                                        <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 flex-shrink-0 bg-[var(--portfolio-accent)]" />
                                                                                        <span>{highlight}</span>
                                                                                    </li>
                                                                                ))}
                                                                            </ul>
                                                                        </div>
                                                                    )}
                                                                </article>
                                                            ))}
                                                        </section>
                                                    )}
                                                  </div>
                                                </div>
                                            </SheetContent>
                                        </Sheet>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
