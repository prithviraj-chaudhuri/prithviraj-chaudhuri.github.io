import { parse } from "node-html-parser";

export interface Contribution {
    date: string;
    count: number;
    level: number;
}

export async function getGithubContributions(username: string): Promise<Contribution[] | null> {
    try {
        if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username)) {
            throw new Error("Invalid GitHub username");
        }

        const response = await fetch(`https://github.com/users/${username}/contributions`, {
            headers: { "Accept-Language": "en" },
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`GitHub returned ${response.status} ${response.statusText}`);
        }

        const document = parse(await response.text());
        const tooltips = new Map(
            document.querySelectorAll("tool-tip[for]").map((tooltip) => [
                tooltip.getAttribute("for"),
                tooltip.textContent.trim(),
            ])
        );
        const contributions = document.querySelectorAll("td[data-date][data-level]").map((cell) => {
            const date = cell.getAttribute("data-date");
            const level = Number(cell.getAttribute("data-level"));
            const id = cell.getAttribute("id");
            const label = id ? tooltips.get(id) : undefined;
            const match = label?.match(/^(No|[\d,]+) contributions? on /i);

            if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isInteger(level) || level < 0 || level > 4 || !match) {
                throw new Error("GitHub contribution calendar has an unexpected format");
            }

            const count = match[1].toLowerCase() === "no" ? 0 : Number(match[1].replaceAll(",", ""));
            if (!Number.isSafeInteger(count) || (count === 0) !== (level === 0)) {
                throw new Error("GitHub contribution calendar contains invalid counts");
            }
            return { date, count, level };
        }).sort((a, b) => a.date.localeCompare(b.date));

        if (contributions.length < 365 || contributions.length > 371 || contributions.some((day, index) => {
            const time = Date.parse(`${day.date}T00:00:00Z`);
            return !Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== day.date || (index > 0 && time - Date.parse(`${contributions[index - 1].date}T00:00:00Z`) !== 86400000);
        })) {
            throw new Error("GitHub contribution calendar is incomplete");
        }

        return contributions;
    } catch (error) {
        console.error(`Unable to load GitHub contributions for ${username}:`, error);
        return null;
    }
}
