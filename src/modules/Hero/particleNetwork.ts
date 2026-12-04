const FORCE_RADIUS = 120;
const ELASTIC_RETURN = 0.05;
const MAX_CONNECT_DISTANCE = 95;
const MAX_MOUSE_DISTANCE = 145;

export type PointerState = { x: number; y: number; isHovering: boolean };

export class Particle {
    x: number;
    y: number;
    originX: number;
    originY: number;
    vx: number;
    vy: number;
    radius: number;
    baseAlpha: number;
    alpha: number;

    constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.originX = this.x;
        this.originY = this.y;
        this.vx = (Math.random() - 0.5) * 0.65;
        this.vy = (Math.random() - 0.5) * 0.65;
        this.radius = Math.random() * 1.2 + 0.6;
        this.baseAlpha = Math.random() * 0.4 + 0.4;
        this.alpha = this.baseAlpha;
    }

    private returnToOrigin() {
        this.x += (this.originX - this.x) * ELASTIC_RETURN;
        this.y += (this.originY - this.y) * ELASTIC_RETURN;
        this.alpha += (this.baseAlpha - this.alpha) * ELASTIC_RETURN;
    }

    update(pointer: PointerState, width: number, height: number) {
        this.x += this.vx;
        this.y += this.vy;
        this.originX += this.vx;
        this.originY += this.vy;

        if (this.x < 0 || this.x > width) {
            this.vx *= -1;
            this.originX = this.x;
        }
        if (this.y < 0 || this.y > height) {
            this.vy *= -1;
            this.originY = this.y;
        }

        if (!pointer.isHovering) {
            this.returnToOrigin();
            return;
        }

        const dx = pointer.x - this.x;
        const dy = pointer.y - this.y;
        const distance = Math.hypot(dx, dy);

        if (distance >= FORCE_RADIUS) {
            this.returnToOrigin();
            return;
        }

        // Repulsion from the cursor, stronger when closer.
        const force = (FORCE_RADIUS - distance) / FORCE_RADIUS;
        const angle = Math.atan2(dy, dx);
        this.x -= Math.cos(angle) * force * 3.5;
        this.y -= Math.sin(angle) * force * 3.5;
        this.alpha = Math.min(0.95, this.baseAlpha + force * 0.45);
    }

    draw(ctx: CanvasRenderingContext2D) {
        // Soft halo instead of shadowBlur, which is very expensive per frame.
        ctx.globalAlpha = this.alpha * 0.18;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

export const getParticlesCount = (width: number) => {
    if (width < 768) return 70;
    if (width < 1200) return 130;
    return 190;
};

const drawLine = (
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    alpha: number
) => {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();
};

/** Draws one frame of the network: links between particles, links to the cursor and the nodes. */
export const drawNetworkFrame = (
    ctx: CanvasRenderingContext2D,
    particles: Particle[],
    pointer: PointerState,
    color: string
) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 0.9;

    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            // Cheap bounding check before the square root.
            if (Math.abs(dx) > MAX_CONNECT_DISTANCE || Math.abs(dy) > MAX_CONNECT_DISTANCE) continue;

            const distance = Math.hypot(dx, dy);
            if (distance >= MAX_CONNECT_DISTANCE) continue;

            drawLine(ctx, p1.x, p1.y, p2.x, p2.y, (1 - distance / MAX_CONNECT_DISTANCE) * 0.22);
        }
    }

    if (pointer.isHovering) {
        ctx.lineWidth = 1.15;
        particles.forEach((particle) => {
            const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
            if (distance >= MAX_MOUSE_DISTANCE) return;

            drawLine(
                ctx,
                particle.x,
                particle.y,
                pointer.x,
                pointer.y,
                (1 - distance / MAX_MOUSE_DISTANCE) * 0.35
            );
        });
    }

    particles.forEach((particle) => particle.draw(ctx));
    ctx.globalAlpha = 1;
};
