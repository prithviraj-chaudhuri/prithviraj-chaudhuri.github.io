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
    ranking?: number;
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
            <CardContent className="space-y-7">
                {data.map((category) => (
                    <div key={category.type}>
                        <div className="mb-4 border-b border-border pb-3">
                            <span className="text-sm font-semibold">
                                {category.type}
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-x-2 gap-y-3">
                            {[...(category.list ?? [])]
                                .sort((a, b) => (a.ranking ?? Infinity) - (b.ranking ?? Infinity))
                                .map((item, index) => (
                                <div key={index} className="flex items-center gap-2 rounded bg-muted px-3 py-1.5 text-sm leading-5">
                                    {item.icon && <i aria-hidden="true" className={item.icon}></i>}
                                    <span>{item.skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}