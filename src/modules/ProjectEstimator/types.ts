export interface ProjectType {
    id: string;
    title: string;
    subtitle: string;
    baseWeeks: number;
    recommendedStack: string[];
    icon: string;
}

export interface FeatureOption {
    id: string;
    label: string;
    description: string;
    addedWeeks: number;
}
