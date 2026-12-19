import * as React from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Wrench } from "lucide-react";

interface SkillItem {
    skill?: string;
    icon?: string;
}

interface SkillCategory {
    type?: string;
    list?: SkillItem[];
}

interface SkillProps {
    data?: SkillCategory[];
}

const skillsData: SkillCategory[] = [
    {
        type: "Intermediate",
        list: [
            {
                skill: "Java Spring Boot",
                icon: "devicon-spring-plain"
            },
            {
                skill: "Alfresco Document Management",
                icon: "devicon-java-plain"
            },
            {
                skill: "OpenMP",
                icon: "devicon-c-plain"
            },
            {
                skill: "MPI",
                icon: "devicon-cplusplus-plain"
            },
            {
                skill: "CUDA",
                icon: "devicon-nvidia-plain"
            },
            {
                skill: "R",
                icon: "devicon-r-plain"
            },
            {
                skill: "PHP",
                icon: "devicon-php-plain"
            },
            {
                skill: "C#",
                icon: "devicon-csharp-plain"
            },
            {
                skill: "ASP.NET",
                icon: "devicon-dot-net-plain"
            }
        ]
    }
];

export default function Skill({ data = skillsData }: SkillProps) {
    return (
        <Card className="">
            <CardHeader>
                <CardTitle asChild className="flex items-center gap-2">
                    <h2>
                        <Wrench aria-hidden="true" className="h-5 w-5 text-[var(--portfolio-accent)]" />
                        Skills
                    </h2>
                </CardTitle>
            </CardHeader>
            <CardContent>
                {data.map((category) => (
                    <div key={category.type} className="mb-4">
                        <div className="border-b border-border pb-2 mb-2">
                            <span className="font-medium">
                                {category.type}
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {category.list?.slice(0, 6).map((item, index) => (
                                <div key={index} className="flex items-center gap-1.5 text-sm bg-muted px-2 py-1 rounded">
                                    {item.icon && <i aria-hidden="true" className={item.icon}></i>}
                                    <span>{item.skill}</span>
                                </div>
                            ))}
                        </div>
                        {(category.list?.length ?? 0) > 6 && (
                            <details className="mt-3">
                                <summary className="portfolio-link w-fit cursor-pointer text-sm font-medium">
                                    Show all {category.type?.toLowerCase()} skills
                                </summary>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {category.list?.slice(6).map((item, index) => (
                                        <div key={index} className="flex items-center gap-1.5 rounded bg-muted px-2 py-1 text-sm">
                                            {item.icon && <i aria-hidden="true" className={item.icon}></i>}
                                            <span>{item.skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </details>
                        )}
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}