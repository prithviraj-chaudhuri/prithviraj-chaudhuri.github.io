import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { parse } from "node-html-parser";
import ts from "typescript";

const dirname = path.dirname(fileURLToPath(import.meta.url));

function loadTypeScript(relativePath, overrides = {}) {
    const filename = path.resolve(dirname, "..", relativePath);
    const source = fs.readFileSync(filename, "utf8");
    const compiled = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText;
    const loaded = new Module(filename);
    loaded.filename = filename;
    loaded.paths = Module._nodeModulePaths(path.dirname(filename));
    const originalRequire = loaded.require.bind(loaded);
    loaded.require = (id) => Object.hasOwn(overrides, id) ? overrides[id] : originalRequire(id);
    loaded._compile(compiled, filename);
    return loaded.exports;
}

const { getGithubContributions } = loadTypeScript("src/lib/github.ts");

function calendar(length, start = "2025-01-05") {
    const startTime = Date.parse(`${start}T00:00:00Z`);
    return Array.from({ length }, (_, index) => {
        const date = new Date(startTime + index * 86400000).toISOString().slice(0, 10);
        return { date, count: index % 2, level: index % 2 };
    });
}

function calendarHtml(days) {
    return days.map((day, index) => (
        `<td id="day-${index}" data-date="${day.date}" data-level="${day.level}"></td>` +
        `<tool-tip for="day-${index}">${day.count === 0 ? "No" : day.count} contributions on ${day.date}</tool-tip>`
    )).join("");
}

async function loadCalendar(days) {
    const originalFetch = global.fetch;
    const originalError = console.error;
    global.fetch = async () => ({ ok: true, text: async () => calendarHtml(days) });
    console.error = () => {};
    try {
        return await getGithubContributions("example");
    } finally {
        global.fetch = originalFetch;
        console.error = originalError;
    }
}

test("accepts complete calendars including GitHub week padding", async () => {
    for (const length of [365, 366, 371]) {
        const days = calendar(length);
        assert.deepEqual(await loadCalendar(days), days);
    }
});

test("rejects incomplete, discontinuous, and malformed calendars", async () => {
    const gap = calendar(366);
    gap.splice(100, 1);
    const impossibleDate = calendar(365, "2025-03-02");
    impossibleDate[0].date = "2025-02-30";
    const invalidCount = calendar(365);
    invalidCount[0].count = 1;
    for (const days of [calendar(364), calendar(372), gap, impossibleDate, invalidCount]) {
        assert.equal(await loadCalendar(days), null);
    }
});

test("renders daily dates and counts in a native disclosure table", async () => {
    const days = [
        { date: "2025-01-05", count: 0, level: 0 },
        { date: "2025-01-06", count: 2, level: 1 },
    ];
    const card = ({ children }) => React.createElement("div", null, children);
    const cards = Object.fromEntries(["Card", "CardContent", "CardHeader", "CardTitle", "CardFooter"].map((name) => [name, card]));
    const Github = loadTypeScript("src/components/sections/stats.tsx", {
        "@/components/ui/card": cards,
        "@/lib/github": { getGithubContributions: async () => days },
        "next/link": ({ children, ...props }) => React.createElement("a", props, children),
    }).default;
    const html = renderToStaticMarkup(await Github({ username: "example" }));
    const document = parse(html);
    const details = document.querySelector("details");
    assert.equal(details.querySelector("summary").textContent, "View daily contributions");
    assert.equal(details.querySelector("caption").textContent, "Daily GitHub contributions");
    assert.deepEqual(details.querySelectorAll("tbody tr").map((row) => [
        row.querySelector("time").getAttribute("datetime"),
        row.querySelector("td").textContent,
    ]), [["2025-01-05", "0"], ["2025-01-06", "2"]]);
});
