import * as React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
    githubUsername: string;
    data: {
        name: string;
        title: string;
        email: string;
        linkedin: string;
        avatar: string;
        resume: string;
    };
}

export default function About({ data, githubUsername }: AboutProps) {
    return (
        <section aria-labelledby="intro-heading" className="hero-panel tui-panel relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="relative grid min-w-0 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
                <div className="min-w-0 max-w-3xl">
                    <p className="terminal-prompt mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
                        <span aria-hidden="true">$ </span>{data.title}
                    </p>
                    <h1 id="intro-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                        {data.name}
                    </h1>
                    <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed sm:text-xl">
                        Building reliable applications, AI-powered tools, and developer experiences.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Button asChild variant="outline" size="lg" className="h-11">
                            <a href={data.resume} download>Download résumé <Download aria-hidden="true" /></a>
                        </Button>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
                        <a className="portfolio-link inline-flex items-center gap-2" href={`mailto:${data.email}`}>
                            <Mail aria-hidden="true" className="size-4" /> {data.email}
                        </a>
                        <a className="portfolio-link inline-flex items-center gap-1" href={data.linkedin} target="_blank" rel="noopener noreferrer">
                            LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" />
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                        <a className="portfolio-link inline-flex items-center gap-1" href={`https://github.com/${githubUsername}`} target="_blank" rel="noopener noreferrer">
                            GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </div>
                </div>
                <Avatar
                    className="tui-avatar inline-flex size-28 shrink-0 overflow-hidden border border-[var(--portfolio-accent)] sm:size-36 md:size-48 lg:size-56"
                    style={{ maxWidth: "14rem", maxHeight: "14rem", aspectRatio: "1 / 1" }}
                >
                    <AvatarImage src={data.avatar} alt={data.name} className="h-full w-full object-cover" />
                    <AvatarFallback className="flex h-full w-full items-center justify-center bg-muted text-3xl">
                        {data.name.split(" ").map(word => word[0]).join("").toUpperCase()}
                    </AvatarFallback>
                </Avatar>
            </div>
        </section>
    );
}
