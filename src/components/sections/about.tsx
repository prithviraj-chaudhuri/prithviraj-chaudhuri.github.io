import * as React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
    data: {
        name: string;
        title: string;
        bio: string;
        location: string;
        email: string;
        linkedin: string;
        avatar: string;
        resume: string;
    };
}

export default function About({ data }: AboutProps) {
    return (
        <section aria-labelledby="intro-heading" className="hero-panel relative overflow-hidden rounded-3xl border p-6 sm:p-10 lg:p-12">
            <div className="relative grid min-w-0 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
                <div className="min-w-0 max-w-3xl">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
                        {data.title} <span aria-hidden="true">/</span> {data.location}
                    </p>
                    <h1 id="intro-heading" className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                        {data.name}
                    </h1>
                    <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed sm:text-xl">
                        Building reliable applications, AI-powered tools, and developer experiences.
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                        {data.bio}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Button asChild size="lg" className="portfolio-primary h-11">
                            <a href="#selected-work">View selected work <ArrowDown aria-hidden="true" /></a>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="h-11">
                            <a href={data.resume} download>Download résumé <Download aria-hidden="true" /></a>
                        </Button>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-2"><MapPin aria-hidden="true" className="size-4" />{data.location}</span>
                        <a className="portfolio-link inline-flex items-center gap-2" href={`mailto:${data.email}`}>
                            <Mail aria-hidden="true" className="size-4" /> {data.email}
                        </a>
                        <a className="portfolio-link inline-flex items-center gap-1" href={data.linkedin} target="_blank" rel="noopener noreferrer">
                            LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" />
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </div>
                </div>
                <Avatar
                    className="row-start-1 inline-flex size-28 shrink-0 overflow-hidden rounded-full border-4 border-background/70 shadow-lg sm:size-36 md:row-auto md:size-48 lg:size-56"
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
