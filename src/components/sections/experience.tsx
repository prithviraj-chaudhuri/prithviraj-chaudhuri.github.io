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
import { ArrowRight, Briefcase } from "lucide-react";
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
}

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

export default function Experience({ data = defaultExperienceData }: ExperienceProps) {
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
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-bold text-base">{experience.title}</h3>
                                        <span className="text-xs bg-muted px-2 py-1 rounded">{experience.time}</span>
                                    </div>
                                    <p
                                        className="text-muted-foreground font-medium mt-1"
                                        dangerouslySetInnerHTML={{ __html: experience.role }}
                                    />
                                    <p className="mt-2 line-clamp-3 text-sm leading-6">{experience.description}</p>
                                    <div className="mt-3">
                                        <Sheet>
                                            <SheetTrigger asChild>
                                                <Button variant="outline" size="sm" aria-label={`Read more about ${experience.title}`} className="h-8 border-[var(--portfolio-accent)] text-xs font-semibold text-[var(--portfolio-accent)]">
                                                    Read more
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </Button>
                                            </SheetTrigger>
                                            <SheetContent
                                                className="w-[92vw] overflow-hidden rounded-none border-l border-border p-0 sm:w-[800px] sm:max-w-[800px]"
                                            >
                                                <SheetHeader className="border-b border-border bg-muted/40 pr-12">
                                                    <p className="section-eyebrow">experience record</p>
                                                    <SheetTitle className="text-xl">{experience.title}</SheetTitle>
                                                    <SheetDescription>
                                                        <span className="font-medium text-foreground">{experience.role}</span>
                                                        <span className="mx-2">•</span>
                                                        {experience.time}
                                                    </SheetDescription>
                                                </SheetHeader>
                                                <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-8">
                                                    <section className="space-y-3">
                                                        <h4 className="section-eyebrow text-xs">Description</h4>
                                                        <p className="text-sm leading-6 text-foreground">{experience.description}</p>
                                                    </section>

                                                    {experience.responsibilities?.length > 0 && (
                                                        <section className="mt-6 space-y-3">
                                                            <h4 className="section-eyebrow text-xs">Responsibilities</h4>
                                                            <ul className="space-y-2 text-sm leading-6 text-foreground">
                                                                {experience.responsibilities.map((responsibility, responsibilityIndex) => (
                                                                    <li key={responsibilityIndex} className="flex gap-2">
                                                                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-[var(--portfolio-accent)]" />
                                                                        <span>{responsibility}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </section>
                                                    )}

                                                    {experience.projects?.length > 0 && (
                                                        <section className="mt-8 space-y-4">
                                                            <h4 className="section-eyebrow text-xs">
                                                                Projects ({experience.projects.length})
                                                            </h4>
                                                            {experience.projects.map((project, projectIndex) => (
                                                                <article key={projectIndex} className="border border-border bg-card p-5 shadow-[3px_3px_0_var(--border)]">
                                                                    <h3 className="font-semibold leading-6 text-foreground">{project.description}</h3>

                                                                    {project.tech_used?.length > 0 && (
                                                                        <div className="mt-3">
                                                                            <p className="section-eyebrow mb-2 text-[0.65rem]">Technologies</p>
                                                                            <div className="flex flex-wrap gap-2">
                                                                                {project.tech_used.map((tech, techIndex) => (
                                                                                    <span key={techIndex} className="border border-border bg-muted px-2 py-1 text-xs font-medium text-foreground">
                                                                                        {tech}
                                                                                    </span>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    {project.highlights?.length > 0 && (
                                                                        <div className="mt-4">
                                                                            <p className="section-eyebrow mb-2 text-[0.65rem]">Responsibilities &amp; impact</p>
                                                                            <ul className="space-y-2 text-sm leading-6 text-foreground">
                                                                                {project.highlights.map((highlight, highlightIndex) => (
                                                                                    <li key={highlightIndex} className="flex gap-2">
                                                                                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-[var(--portfolio-accent)]" />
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
