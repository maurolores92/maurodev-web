export interface PipelineStep {
    id: string;
    label: string;
    tech: string;
    description: string;
    icon: string;
    color: string;
}

export interface Scenario {
    id: string;
    title: string;
    badge: string;
    triggerLabel: string;
    steps: PipelineStep[];
    logs: {
        time: string;
        step: string;
        message: string;
        level: "info" | "success" | "warn";
    }[];
}
