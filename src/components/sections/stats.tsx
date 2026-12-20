import * as React from "react";
import { GitBranch, ExternalLink } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter,
} from "@/components/ui/card";
import { getGithubContributions } from "@/lib/github";
import Link from "next/link";

const dateFormatter = new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
});
const monthFormatter = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export default async function Github({ username }: { username: string }) {
    const contributions = await getGithubContributions(username);
    const total = contributions?.reduce((sum, day) => sum + day.count, 0);
    const firstWeekday = contributions ? new Date(`${contributions[0].date}T00:00:00Z`).getUTCDay() : 0;
    const weeks = contributions ? Array.from(
        { length: Math.ceil((contributions.length + firstWeekday) / 7) },
        (_, week) => Array.from({ length: 7 }, (_, day) => contributions[week * 7 + day - firstWeekday])
    ) : [];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="col-span-full min-w-0">
                <CardHeader>
                    <CardTitle asChild className="flex items-center gap-2">
                        <h2>
                            <GitBranch aria-hidden="true" className="h-5 w-5 text-[var(--portfolio-accent)]" />
                            GitHub Contributions
                        </h2>
                    </CardTitle>
                </CardHeader>
                <CardContent className="min-w-0">
                    {contributions && total !== undefined ? (
                        <div className="space-y-3">
                            <p className="text-sm font-medium">{total.toLocaleString("en")} contributions in the last year</p>
                            <div
                                className="contribution-scroll"
                                role="region"
                                aria-label="Contribution calendar, scroll horizontally to see all dates"
                                tabIndex={0}
                            >
                                <div
                                    className="contribution-calendar"
                                    role="img"
                                    aria-label={`${total.toLocaleString("en")} contributions from ${dateFormatter.format(new Date(`${contributions[0].date}T00:00:00Z`))} through ${dateFormatter.format(new Date(`${contributions[contributions.length - 1].date}T00:00:00Z`))}.`}
                                >
                                    <div className="contribution-weekdays" aria-hidden="true">
                                        <span>Mon</span><span>Wed</span><span>Fri</span>
                                    </div>
                                    <div className="contribution-weeks" aria-hidden="true">
                                        {weeks.map((week, index) => {
                                            const monthStart = week.find((day) => day?.date.endsWith("-01"));
                                            const monthDay = monthStart ?? (
                                                index === 0 && !weeks[1]?.some((day) => day?.date.endsWith("-01"))
                                                    ? week.find(Boolean)
                                                    : undefined
                                            );
                                            return (
                                                <div className="contribution-week" key={index}>
                                                    <span className="contribution-month">
                                                        {monthDay ? monthFormatter.format(new Date(`${monthDay.date}T00:00:00Z`)) : ""}
                                                    </span>
                                                    {week.map((day, weekday) => day ? (
                                                        <span
                                                            className={`contribution-cell contribution-level-${day.level}`}
                                                            key={day.date}
                                                            title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${dateFormatter.format(new Date(`${day.date}T00:00:00Z`))}`}
                                                        />
                                                    ) : <span key={weekday} />)}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground" aria-label="Color scale: fewer to more contributions">
                                <span>Less</span>
                                {[0, 1, 2, 3, 4].map((level) => <span key={level} aria-hidden="true" className={`contribution-cell contribution-level-${level}`} />)}
                                <span>More</span>
                            </div>
                            <details className="text-sm">
                                <summary className="portfolio-link w-fit cursor-pointer">View daily contributions</summary>
                                <table className="mt-3 w-full text-left">
                                    <caption className="sr-only">Daily GitHub contributions</caption>
                                    <thead>
                                        <tr>
                                            <th scope="col" className="pb-2 pr-4">Date</th>
                                            <th scope="col" className="pb-2">Contributions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {contributions.map((day) => (
                                            <tr key={day.date}>
                                                <th scope="row" className="pr-4 font-normal">
                                                    <time dateTime={day.date}>{dateFormatter.format(new Date(`${day.date}T00:00:00Z`))}</time>
                                                </th>
                                                <td>{day.count.toLocaleString("en")}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </details>
                        </div>
                    ) : (
                        <p className="py-6 text-sm text-muted-foreground">Unable to load GitHub contributions. Visit the profile to see the calendar.</p>
                    )}
                </CardContent>
                <CardFooter className="justify-end">
                    <Link
                        href={`https://github.com/${username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View GitHub profile in a new tab"
                        className="portfolio-link flex items-center text-sm"
                    >
                        View GitHub Profile <ExternalLink className="ml-1 h-4 w-4" />
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}
