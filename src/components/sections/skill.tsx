import * as React from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Wrench } from "lucide-react";
import SkillIcon from "@/components/skill-icon";

interface SkillItem {
    skill?: string;
    ranking?: number;
    icon?: string;
    tag?: string;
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
                tag: "frameworks",
                icon: "devicon-spring-plain"
            },
            {
                skill: "Alfresco Document Management",
                tag: "platforms",
                icon: "devicon-java-plain"
            },
            {
                skill: "OpenMP",
                tag: "frameworks",
                icon: "devicon-c-plain"
            },
            {
                skill: "MPI",
                tag: "frameworks",
                icon: "devicon-cplusplus-plain"
            },
            {
                skill: "CUDA",
                tag: "platforms",
                icon: "lucide-cpu"
            },
            {
                skill: "R",
                tag: "languages",
                icon: "devicon-r-plain"
            },
            {
                skill: "PHP",
                tag: "languages",
                icon: "devicon-php-plain"
            },
            {
                skill: "C#",
                tag: "languages",
                icon: "devicon-csharp-plain"
            },
            {
                skill: "ASP.NET",
                tag: "frameworks",
                icon: "devicon-dot-net-plain"
            }
        ]
    }
];

export default function Skill({ data = skillsData }: SkillProps) {
    const skills = data.flatMap((category) => category.list ?? [])
        .sort((a, b) => (a.ranking ?? Infinity) - (b.ranking ?? Infinity));
    const categories = [
        { tag: "languages", label: "Languages" },
        { tag: "frameworks", label: "Frameworks" },
        { tag: "tools", label: "Tools" },
        { tag: "platforms", label: "Platforms" },
    ];
    const knownTags = new Set(categories.map((category) => category.tag));
    const uncategorized = skills.filter((skill) => !skill.tag || !knownTags.has(skill.tag));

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
                {[...categories.map((category) => ({
                    label: category.label,
                    items: skills.filter((skill) => skill.tag === category.tag),
                })), { label: "Other", items: uncategorized }]
                    .filter((category) => category.items.length > 0)
                    .map((category) => (
                        <section key={category.label}>
                            <h3 className="mb-4 border-b border-border pb-3 text-sm font-semibold">{category.label}</h3>
                            <div className="flex flex-wrap gap-x-2 gap-y-3">
                                {category.items.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2 rounded bg-muted px-3 py-1.5 text-sm leading-5">
                                        <SkillIcon icon={item.icon} />
                                        <span>{item.skill}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
            </CardContent>
        </Card>
    );
}