/** -1 scrolls to the left, 1 to the right. */
export type MarqueeDirection = -1 | 1;

export type TechLogo = {
    logo: ImageMetadata;
    name: string;
};

export type MarqueeRowConfig = {
    id: string;
    logos: TechLogo[];
    direction: MarqueeDirection;
    /** Cruise speed in px/s. */
    speed: number;
};
