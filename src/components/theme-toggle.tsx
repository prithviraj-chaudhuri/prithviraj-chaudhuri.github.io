"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = resolvedTheme === "dark";
    const label = mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle color theme";

    return (
        <Button
            type="button"
            variant="outline"
            className="terminal-theme-button h-8 rounded-none px-3"
            aria-label={label}
            disabled={!mounted}
            onClick={() => setTheme(isDark ? "light" : "dark")}
        >
            {mounted && isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            {mounted ? `${isDark ? "Light" : "Dark"} mode` : "Theme"}
        </Button>
    );
}
