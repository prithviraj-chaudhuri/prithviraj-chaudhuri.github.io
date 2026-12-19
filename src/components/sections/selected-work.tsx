import { ArrowDown } from "lucide-react";

interface SelectedWorkItem {
    id: string;
    category: string;
    title: string;
    description: string;
    tags: string[];
}

export default function SelectedWork({ data }: { data: SelectedWorkItem[] }) {
    return (
        <section id="selected-work" aria-labelledby="selected-work-heading" className="@container min-w-0 scroll-mt-6">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="section-eyebrow">A closer look</p>
                    <h2 id="selected-work-heading" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Selected work</h2>
                </div>
                <a href="#projects" className="portfolio-link inline-flex items-center gap-1 text-sm font-medium">
                    All projects <ArrowDown aria-hidden="true" className="size-4" />
                </a>
            </div>
            <div className="grid grid-cols-1 gap-4 @lg:grid-cols-2 @3xl:grid-cols-3">
                {data.map(({ id, category, title, description, tags }) => (
                    <article key={id} className="featured-card flex h-full flex-col rounded-2xl border p-5">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--portfolio-accent)]">{category}</p>
                        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
                        <div aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                            {tags.map(tag => <span key={tag} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">{tag}</span>)}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
