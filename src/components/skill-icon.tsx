import {
    Activity,
    ChartLine,
    Code2,
    Cpu,
    Database,
    Link2,
    Network,
    PanelsTopLeft,
    Plug,
    Sparkles,
    Webhook,
    Workflow,
    type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
    "lucide-activity": Activity,
    "lucide-chart-line": ChartLine,
    "lucide-cpu": Cpu,
    "lucide-database": Database,
    "lucide-link": Link2,
    "lucide-network": Network,
    "lucide-panels": PanelsTopLeft,
    "lucide-plug": Plug,
    "lucide-sparkles": Sparkles,
    "lucide-webhook": Webhook,
    "lucide-workflow": Workflow,
};

export default function SkillIcon({ icon }: { icon?: string }) {
    if (icon?.startsWith("devicon-")) {
        return <i aria-hidden="true" className={`${icon} inline-block shrink-0`} />;
    }

    const Icon = icon ? icons[icon] : Code2;
    if (!Icon) {
        console.error(`Unknown skill icon: ${icon}`);
        return <Code2 aria-hidden="true" className="h-4 w-4 shrink-0" />;
    }

    return <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />;
}
