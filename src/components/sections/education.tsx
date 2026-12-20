import * as React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
    CardTitle,
} from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

interface EducationItem {
    id?: string;
    title?: string;
    institution?: string;
    period?: string;
    grade?: string;
    courses?: string[];
    projects?: string[];
}

interface EducationProps {
    data?: EducationItem[];
}

const defaultData: EducationItem[] = [
    {
        id: "1",
        title: "School of Engineering",
        institution: "College of Technology",
        period: "2019-2021",
        grade: "GPA: 3.9/4.0",
        courses: [
            "Advanced Algorithms",
            "Machine Learning",
            "Distributed Systems",
            "Computer Vision"
        ],
        projects: [
            "Distributed Database System",
            "Image Recognition Application"
        ]
    },
    {
        id: "2",
        title: "Bachelor of Science in Computer Science",
        institution: "College of Engineering",
        period: "2015-2019",
        grade: "GPA: 3.8/4.0",
        courses: [
            "Data Structures and Algorithms",
            "Operating Systems",
            "Digital Electronics",
            "Computer Architecture"
        ],
        projects: [
            "Operating System Scheduler",
            "Network Protocol Implementation"
        ]
    },
    {
        id: "3",
        title: "High School Diploma",
        institution: "Example High School",
        period: "2011-2015",
        grade: "GPA: 4.0/4.0",
        courses: [
            "Physics",
            "Chemistry",
            "Mathematics"
        ]
    }
];

export default function Education({ data = defaultData }: EducationProps) {
    return (
        <Card id="education" className="scroll-mt-6">
            <CardHeader>
                <CardTitle asChild className="text-2xl tracking-tight">
                    <h2 className="flex items-center gap-x-2">
                        <GraduationCap aria-hidden="true" className="inline-block h-7 w-7 text-[var(--portfolio-accent)]" />
                        Education
                    </h2>
                </CardTitle>
                <CardDescription className="text-muted-foreground mt-2"></CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple">
                    {data.map((item) => (
                        <AccordionItem key={item.id} value={item.id || ""}>
                            <AccordionTrigger>
                                <span className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-4 gap-y-2">
                                    <span className="min-w-0">
                                        <span className="text-base font-bold">{item.title}</span>
                                        <br />
                                        <span className="text-sm font-normal text-muted-foreground">{item.institution}</span>
                                    </span>
                                    <span className="rounded bg-muted px-2 py-1 text-xs">
                                        {item.period}
                                    </span>
                                </span>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-3 text-sm leading-7">
                                    <p className="font-semibold text-foreground/90">{item.grade}</p>
                                    {item.courses && (
                                        <>
                                            <p className="font-medium mt-2">Key Courses:</p>
                                            <ul className="ml-4 list-inside list-disc space-y-1 text-muted-foreground">
                                                {item.courses.map((course, index) => (
                                                    <li key={index}>{course}</li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                    {item.projects && item.projects.length > 0 && (
                                        <>
                                            <p className="font-medium mt-2">Projects:</p>
                                            <ul className="ml-4 list-inside list-disc space-y-1 text-muted-foreground">
                                                {item.projects.map((project, index) => (
                                                    <li key={index}>{project}</li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}