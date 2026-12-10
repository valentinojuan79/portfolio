import { TOOLKIT_PILLS } from "@/data/projects";

export type SynergyDef = {
  id: string;
  pair: [string, string];
  label: string;
};

export const SYNERGIES: SynergyDef[] = [
  {
    id: "type-safe",
    pair: ["Next.js", "TypeScript"],
    label: "TYPE-SAFE ARCHITECTURE",
  },
  {
    id: "expressive-ui",
    pair: ["React", "Tailwind CSS"],
    label: "EXPRESSIVE UI",
  },
  {
    id: "backend-engine",
    pair: ["Node.js", "Express.js"],
    label: "BACKEND ENGINE",
  },
  {
    id: "data-layer",
    pair: ["PostgreSQL", "Supabase"],
    label: "DATA LAYER",
  },
];

type PillBody = {
  index: number;
  name: string;
  accent: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  omega: number;
  width: number;
  height: number;
  radius: number;
  halfLen: number;
  mass: number;
  invMass: number;
  inertia: number;
  invInertia: number;
  dragging: boolean;
  impactFlash: number;
  synergyFlash: number;
  driftPhase: number;
};

type RippleFX = {
  x: number;
  y: number;
  age: number;
  duration: number;
  maxRadius: number;
  kind: "shockwave" | "synergy";
  sparks?: Array<{ angle: number; speed: number; length: number }>;
};

type DragState = {
  bodyIndex: number;
  pointerId: number;
  targetX: number;
  targetY: number;
  localX: number;
  localY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  throwVx: number;
  throwVy: number;
};

export type SynergyEventPayload = {
  label: string;
  count: number;
  discoveredIds: string[];
  timestamp: number;
};

const WALL_PAD = 10;
const GRAVITY_ACCEL = 1180;
const MAX_SPEED = 1650;
const MAX_OMEGA = 10;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function findSynergy(nameA: string, nameB: string): SynergyDef | undefined {
  return SYNERGIES.find(
    (s) =>
      (s.pair[0] === nameA && s.pair[1] === nameB) ||
      (s.pair[1] === nameA && s.pair[0] === nameB)
  );
}

/**
 * Exact closest points between two 2D line segments P1->Q1 and P2->Q2
 * (Christer Ericson, Real-Time Collision Detection §5.1.9)
 */
function closestPointsSegments(
  p1x: number,
  p1y: number,
  q1x: number,
  q1y: number,
  p2x: number,
  p2y: number,
  q2x: number,
  q2y: number
) {
  const d1x = q1x - p1x;
  const d1y = q1y - p1y;
  const d2x = q2x - p2x;
  const d2y = q2y - p2y;
  const rx = p1x - p2x;
  const ry = p1y - p2y;

  const a = d1x * d1x + d1y * d1y;
  const e = d2x * d2x + d2y * d2y;
  const f = d2x * rx + d2y * ry;

  let s = 0;
  let t = 0;
  const EPS = 1e-6;

  if (a <= EPS && e <= EPS) {
    return { c1x: p1x, c1y: p1y, c2x: p2x, c2y: p2y };
  }
  if (a <= EPS) {
    t = clamp(f / e, 0, 1);
  } else {
    const c = d1x * rx + d1y * ry;
    if (e <= EPS) {
      s = clamp(-c / a, 0, 1);
    } else {
      const b = d1x * d2x + d1y * d2y;
      const denom = a * e - b * b;
      s = denom !== 0 ? clamp((b * f - c * e) / denom, 0, 1) : 0;
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        s = clamp(-c / a, 0, 1);
      } else if (t > 1) {
        t = 1;
        s = clamp((b - c) / a, 0, 1);
      }
    }
  }

  return {
    c1x: p1x + d1x * s,
    c1y: p1y + d1y * s,
    c2x: p2x + d2x * t,
    c2y: p2y + d2y * t,
  };
}

function getCapsuleEndpoints(body: PillBody) {
  const cos = Math.cos(body.angle);
  const sin = Math.sin(body.angle);
  const dx = cos * body.halfLen;
  const dy = sin * body.halfLen;
  return {
    ax: body.x - dx,
    ay: body.y - dy,
    bx: body.x + dx,
    by: body.y + dy,
  };
}

export class SandboxPhysicsEngine {
  private arena: HTMLDivElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private getPillEls: () => Array<HTMLButtonElement | null>;
  private onSynergy: (payload: SynergyEventPayload) => void;
  private onReady: () => void;

  private bodies: PillBody[] = [];
  private fx: RippleFX[] = [];
  private drag: DragState | null = null;
  private gravity = false;
  private reducedMotion: boolean;
  private width = 0;
  private height = 0;
  private rafId = 0;
  private lastTime = 0;
  private elapsed = 0;
  private revealed = false;
  private resizeObserver: ResizeObserver;
  private synergyCooldown = new Map<string, number>();
  private discovered = new Set<string>();

  constructor(opts: {
    arena: HTMLDivElement;
    canvas: HTMLCanvasElement;
    getPillEls: () => Array<HTMLButtonElement | null>;
    onSynergy: (payload: SynergyEventPayload) => void;
    onReady: () => void;
  }) {
    this.arena = opts.arena;
    this.canvas = opts.canvas;
    this.ctx = opts.canvas.getContext("2d");
    this.getPillEls = opts.getPillEls;
    this.onSynergy = opts.onSynergy;
    this.onReady = opts.onReady;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.syncCanvasSize();
    this.buildInitialBodies();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.arena);

    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  public destroy() {
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
  }

  public setGravity(enabled: boolean) {
    this.gravity = enabled;
    for (const body of this.bodies) {
      if (enabled) {
        body.vx += (Math.random() - 0.5) * 90;
        body.omega += (Math.random() - 0.5) * 1.4;
      } else {
        body.vy -= 140 + Math.random() * 140;
        body.vx += (Math.random() - 0.5) * 110;
        body.omega += (Math.random() - 0.5) * 1.2;
      }
    }
  }

  public pulseCenter() {
    this.emitShockwave(
      this.width * 0.5,
      this.height * 0.52,
      960,
      Math.max(this.width, 520)
    );
  }

  public reset() {
    this.drag = null;
    this.buildInitialBodies();
    if (this.gravity) {
      for (const body of this.bodies) {
        body.vy = -40;
      }
    }
  }

  public emitShockwave(cx: number, cy: number, strength = 820, maxRadius = 340) {
    this.fx.push({
      x: cx,
      y: cy,
      age: 0,
      duration: 0.56,
      maxRadius: Math.min(maxRadius * 0.62, 220),
      kind: "shockwave",
    });

    for (const body of this.bodies) {
      if (body.dragging) continue;
      const dx = body.x - cx;
      const dy = body.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < maxRadius) {
        const falloff = 1 - dist / maxRadius;
        const nx = dist > 1 ? dx / dist : Math.cos(body.index * 1.3);
        const ny = dist > 1 ? dy / dist : Math.sin(body.index * 1.3);
        const impulse = strength * (0.35 + 0.65 * falloff) * body.invMass;
        body.vx = clamp(body.vx + nx * impulse, -MAX_SPEED, MAX_SPEED);
        body.vy = clamp(body.vy + ny * impulse, -MAX_SPEED, MAX_SPEED);
        body.omega = clamp(
          body.omega + (Math.random() - 0.5) * 4.2 * falloff,
          -MAX_OMEGA,
          MAX_OMEGA
        );
        body.impactFlash = Math.max(body.impactFlash, 0.55 * falloff);
      }
    }
  }

  public startDrag(idx: number, pointerId: number, clientX: number, clientY: number) {
    const body = this.bodies[idx];
    if (!body) return;
    const rect = this.arena.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    const dx = px - body.x;
    const dy = py - body.y;
    const cos = Math.cos(-body.angle);
    const sin = Math.sin(-body.angle);
    const localX = dx * cos - dy * sin;
    const localY = dx * sin + dy * cos;

    body.dragging = true;
    this.drag = {
      bodyIndex: idx,
      pointerId,
      targetX: px,
      targetY: py,
      localX: clamp(localX, -body.width * 0.4, body.width * 0.4),
      localY: clamp(localY, -body.height * 0.35, body.height * 0.35),
      lastX: px,
      lastY: py,
      lastTime: performance.now(),
      throwVx: 0,
      throwVy: 0,
    };
  }

  public moveDrag(idx: number, pointerId: number, clientX: number, clientY: number) {
    const drag = this.drag;
    if (!drag || drag.bodyIndex !== idx || drag.pointerId !== pointerId) return;

    const rect = this.arena.getBoundingClientRect();
    const px = clamp(clientX - rect.left, WALL_PAD, rect.width - WALL_PAD);
    const py = clamp(clientY - rect.top, WALL_PAD, rect.height - WALL_PAD);
    const now = performance.now();
    const dt = Math.max(0.004, (now - drag.lastTime) / 1000);

    const instVx = (px - drag.lastX) / dt;
    const instVy = (py - drag.lastY) / dt;

    drag.throwVx = drag.throwVx * 0.45 + instVx * 0.55;
    drag.throwVy = drag.throwVy * 0.45 + instVy * 0.55;
    drag.targetX = px;
    drag.targetY = py;
    drag.lastX = px;
    drag.lastY = py;
    drag.lastTime = now;
  }

  public endDrag(idx: number, pointerId: number) {
    const drag = this.drag;
    const body = this.bodies[idx];
    if (!drag || drag.bodyIndex !== idx || drag.pointerId !== pointerId) return;

    if (body) {
      body.dragging = false;
      const staleMs = performance.now() - drag.lastTime;
      const flingScale = staleMs > 90 ? 0.25 : 0.92;
      body.vx = clamp(drag.throwVx * flingScale, -MAX_SPEED, MAX_SPEED);
      body.vy = clamp(drag.throwVy * flingScale, -MAX_SPEED, MAX_SPEED);
    }
    this.drag = null;
  }

  private syncCanvasSize() {
    this.width = this.arena.clientWidth;
    this.height = this.arena.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(this.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(this.height * dpr));
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  private handleResize() {
    const prevW = this.width;
    const prevH = this.height;
    this.syncCanvasSize();

    if (this.bodies.length === 0) {
      this.buildInitialBodies();
      return;
    }

    const els = this.getPillEls();
    for (const body of this.bodies) {
      const el = els[body.index];
      if (el) {
        body.width = el.offsetWidth;
        body.height = el.offsetHeight;
        body.radius = body.height / 2;
        body.halfLen = Math.max(0, (body.width - body.height) / 2);
        body.mass = Math.max(0.8, (body.width * body.height) / 4200);
        body.invMass = 1 / body.mass;
        body.inertia =
          (body.mass * (body.width * body.width + body.height * body.height)) / 8.5;
        body.invInertia = 1 / body.inertia;
      }
      if (prevW > 0 && prevH > 0) {
        body.x = clamp(
          (body.x / prevW) * this.width,
          WALL_PAD + body.radius,
          this.width - WALL_PAD - body.radius
        );
        body.y = clamp(
          (body.y / prevH) * this.height,
          WALL_PAD + body.radius,
          this.height - WALL_PAD - body.radius
        );
      }
    }
  }

  private buildInitialBodies() {
    const els = this.getPillEls();
    const width = this.width;
    const height = this.height;
    const bottomPad = width < 768 ? 18 : WALL_PAD;

    const bodies: PillBody[] = TOOLKIT_PILLS.map((pill, idx) => {
      const el = els[idx];
      const w = el ? el.offsetWidth : 150;
      const h = el ? el.offsetHeight : 52;
      const radius = h / 2;
      const halfLen = Math.max(0, (w - h) / 2);
      const mass = Math.max(0.8, (w * h) / 4200);
      const inertia = (mass * (w * w + h * h)) / 8.5;

      const usableW = Math.max(40, width - w - WALL_PAD * 2);
      const usableH = Math.max(40, height - h - WALL_PAD - bottomPad);
      const normX = clamp(pill.x / 80, 0.04, 0.96);
      const normY = clamp(pill.y / 72, 0.08, 0.9);
      const x = WALL_PAD + w / 2 + normX * usableW;
      const y = WALL_PAD + h / 2 + normY * usableH;

      return {
        index: idx,
        name: pill.name,
        accent: pill.accent,
        x,
        y,
        vx: (Math.random() - 0.5) * 28,
        vy: (Math.random() - 0.5) * 24,
        angle: (pill.rotate * Math.PI) / 180,
        omega: (Math.random() - 0.5) * 0.14,
        width: w,
        height: h,
        radius,
        halfLen,
        mass,
        invMass: 1 / mass,
        inertia,
        invInertia: 1 / inertia,
        dragging: false,
        impactFlash: 0,
        synergyFlash: 0,
        driftPhase: idx * 1.15,
      };
    });

    // Separate initial overlapping pills cleanly
    for (let pass = 0; pass < 8; pass++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const A = bodies[i];
          const B = bodies[j];
          const eA = getCapsuleEndpoints(A);
          const eB = getCapsuleEndpoints(B);
          const { c1x, c1y, c2x, c2y } = closestPointsSegments(
            eA.ax,
            eA.ay,
            eA.bx,
            eA.by,
            eB.ax,
            eB.ay,
            eB.bx,
            eB.by
          );
          const dx = c2x - c1x;
          const dy = c2y - c1y;
          const dist = Math.hypot(dx, dy);
          const minDist = A.radius + B.radius + 6;
          if (dist < minDist) {
            const nx = dist > 1e-4 ? dx / dist : 1;
            const ny = dist > 1e-4 ? dy / dist : 0;
            const push = (minDist - dist) * 0.5;
            A.x = clamp(
              A.x - nx * push,
              WALL_PAD + A.width / 2,
              width - WALL_PAD - A.width / 2
            );
            A.y = clamp(
              A.y - ny * push,
              WALL_PAD + A.height / 2,
              height - bottomPad - A.height / 2
            );
            B.x = clamp(
              B.x + nx * push,
              WALL_PAD + B.width / 2,
              width - WALL_PAD - B.width / 2
            );
            B.y = clamp(
              B.y + ny * push,
              WALL_PAD + B.height / 2,
              height - bottomPad - B.height / 2
            );
          }
        }
      }
    }

    this.bodies = bodies;
  }

  private triggerSynergyEvent(
    synergy: SynergyDef,
    cx: number,
    cy: number,
    bodyA: PillBody,
    bodyB: PillBody
  ) {
    const now = performance.now();
    const prev = this.synergyCooldown.get(synergy.id) ?? 0;
    if (now - prev < 950) return;
    this.synergyCooldown.set(synergy.id, now);

    bodyA.synergyFlash = 1;
    bodyB.synergyFlash = 1;

    const sparks = Array.from({ length: 10 }, (_, idx) => ({
      angle: (idx / 10) * Math.PI * 2 + (Math.random() - 0.5) * 0.25,
      speed: 75 + Math.random() * 65,
      length: 8 + Math.random() * 7,
    }));

    this.fx.push({
      x: cx,
      y: cy,
      age: 0,
      duration: 0.65,
      maxRadius: 92,
      kind: "synergy",
      sparks,
    });

    this.discovered.add(synergy.id);
    const discoveredIds = Array.from(this.discovered);
    this.onSynergy({
      label: synergy.label,
      count: discoveredIds.length,
      discoveredIds,
      timestamp: now,
    });
  }

  private resolveWall(
    body: PillBody,
    px: number,
    py: number,
    nx: number,
    ny: number,
    pen: number
  ) {
    if (pen <= 0) return;

    body.x += nx * pen * 0.85;
    body.y += ny * pen * 0.85;

    const rx = px - body.x;
    const ry = py - body.y;
    const vpx = body.vx - body.omega * ry;
    const vpy = body.vy + body.omega * rx;
    const vn = vpx * nx + vpy * ny;

    if (vn < 0) {
      const restitution = this.gravity ? (Math.abs(vn) < 55 ? 0 : 0.36) : 0.68;
      const rCrossN = rx * ny - ry * nx;
      const denom = body.invMass + rCrossN * rCrossN * body.invInertia;
      const j = (-(1 + restitution) * vn) / denom;

      body.vx += j * nx * body.invMass;
      body.vy += j * ny * body.invMass;
      body.omega += rCrossN * j * body.invInertia;

      const tx = -ny;
      const ty = nx;
      const vt = vpx * tx + vpy * ty;
      const rCrossT = rx * ty - ry * tx;
      const denomT = body.invMass + rCrossT * rCrossT * body.invInertia;
      const mu = this.gravity ? 0.32 : 0.08;
      const jt = clamp(-vt / denomT, -Math.abs(j) * mu, Math.abs(j) * mu);

      body.vx += jt * tx * body.invMass;
      body.vy += jt * ty * body.invMass;
      body.omega += rCrossT * jt * body.invInertia;

      if (Math.abs(vn) > 220) {
        body.impactFlash = Math.max(
          body.impactFlash,
          clamp(Math.abs(vn) / 650, 0.25, 0.85)
        );
      }
    }
  }

  private stepPhysics(dt: number) {
    const bodies = this.bodies;
    const isGravity = this.gravity;
    const drag = this.drag;
    const substeps = 2;
    const subDt = dt / substeps;

    for (let sub = 0; sub < substeps; sub++) {
      for (const body of bodies) {
        if (body.dragging && drag && drag.bodyIndex === body.index) {
          const cos = Math.cos(body.angle);
          const sin = Math.sin(body.angle);
          const worldGrabX = body.x + drag.localX * cos - drag.localY * sin;
          const worldGrabY = body.y + drag.localX * sin + drag.localY * cos;

          const errX = drag.targetX - worldGrabX;
          const errY = drag.targetY - worldGrabY;

          const k = 32;
          body.vx = clamp(errX * k, -MAX_SPEED, MAX_SPEED);
          body.vy = clamp(errY * k, -MAX_SPEED, MAX_SPEED);

          const leverX = worldGrabX - body.x;
          const leverY = worldGrabY - body.y;
          const torque = (leverX * errY - leverY * errX) * 0.0022;
          body.omega = clamp(body.omega * 0.84 + torque, -5, 5);
        } else if (isGravity) {
          body.vy += GRAVITY_ACCEL * subDt;
          body.vx *= Math.pow(0.985, subDt * 60);
          body.vy *= Math.pow(0.992, subDt * 60);
          body.omega *= Math.pow(0.94, subDt * 60);
        } else {
          if (!this.reducedMotion) {
            const ax = Math.sin(this.elapsed * 0.55 + body.driftPhase) * 14;
            const ay = Math.cos(this.elapsed * 0.48 + body.driftPhase * 1.3) * 12;
            body.vx += ax * subDt;
            body.vy += ay * subDt;
          }
          body.vx *= Math.pow(0.992, subDt * 60);
          body.vy *= Math.pow(0.992, subDt * 60);
          body.omega *= Math.pow(0.982, subDt * 60);

          const targetAngle = (TOOLKIT_PILLS[body.index].rotate * Math.PI) / 180;
          const angleDiff = Math.atan2(
            Math.sin(targetAngle - body.angle),
            Math.cos(targetAngle - body.angle)
          );
          body.omega += angleDiff * 0.42 * subDt;
        }

        body.vx = clamp(body.vx, -MAX_SPEED, MAX_SPEED);
        body.vy = clamp(body.vy, -MAX_SPEED, MAX_SPEED);
        body.omega = clamp(body.omega, -MAX_OMEGA, MAX_OMEGA);

        body.x += body.vx * subDt;
        body.y += body.vy * subDt;
        body.angle += body.omega * subDt;
      }

      const iterations = isGravity ? 5 : 3;
      for (let iter = 0; iter < iterations; iter++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const A = bodies[i];
            const B = bodies[j];
            const eA = getCapsuleEndpoints(A);
            const eB = getCapsuleEndpoints(B);
            const { c1x, c1y, c2x, c2y } = closestPointsSegments(
              eA.ax,
              eA.ay,
              eA.bx,
              eA.by,
              eB.ax,
              eB.ay,
              eB.bx,
              eB.by
            );

            const dx = c2x - c1x;
            const dy = c2y - c1y;
            const dist = Math.hypot(dx, dy);
            const minDist = A.radius + B.radius;
            if (dist >= minDist) continue;

            const nx = dist > 1e-4 ? dx / dist : 1;
            const ny = dist > 1e-4 ? dy / dist : 0;
            const pen = minDist - dist;

            const cx = c1x + nx * (A.radius - pen * 0.5);
            const cy = c1y + ny * (A.radius - pen * 0.5);

            const rAx = cx - A.x;
            const rAy = cy - A.y;
            const rBx = cx - B.x;
            const rBy = cy - B.y;

            const vAx = A.vx - A.omega * rAy;
            const vAy = A.vy + A.omega * rAx;
            const vBx = B.vx - B.omega * rBy;
            const vBy = B.vy + B.omega * rBx;

            const rvx = vBx - vAx;
            const rvy = vBy - vAy;
            const vn = rvx * nx + rvy * ny;

            const invMassA = A.dragging ? A.invMass * 0.12 : A.invMass;
            const invMassB = B.dragging ? B.invMass * 0.12 : B.invMass;
            const invInertiaA = A.dragging ? A.invInertia * 0.12 : A.invInertia;
            const invInertiaB = B.dragging ? B.invInertia * 0.12 : B.invInertia;
            const totalInvMass = invMassA + invMassB;

            if (vn < 0) {
              const impactSpeed = -vn;
              const restitution = isGravity
                ? impactSpeed < 50
                  ? 0
                  : 0.34
                : 0.64;

              const rACrossN = rAx * ny - rAy * nx;
              const rBCrossN = rBx * ny - rBy * nx;
              const denom =
                totalInvMass +
                rACrossN * rACrossN * invInertiaA +
                rBCrossN * rBCrossN * invInertiaB;

              const jImpulse = (-(1 + restitution) * vn) / denom;
              const jx = jImpulse * nx;
              const jy = jImpulse * ny;

              A.vx -= jx * invMassA;
              A.vy -= jy * invMassA;
              A.omega -= rACrossN * jImpulse * invInertiaA;

              B.vx += jx * invMassB;
              B.vy += jy * invMassB;
              B.omega += rBCrossN * jImpulse * invInertiaB;

              const tx = -ny;
              const ty = nx;
              const vt = rvx * tx + rvy * ty;
              const rACrossT = rAx * ty - rAy * tx;
              const rBCrossT = rBx * ty - rBy * tx;
              const denomT =
                totalInvMass +
                rACrossT * rACrossT * invInertiaA +
                rBCrossT * rBCrossT * invInertiaB;
              const mu = isGravity ? 0.28 : 0.12;
              const jt = clamp(
                -vt / denomT,
                -Math.abs(jImpulse) * mu,
                Math.abs(jImpulse) * mu
              );

              A.vx -= jt * tx * invMassA;
              A.vy -= jt * ty * invMassA;
              A.omega -= rACrossT * jt * invInertiaA;

              B.vx += jt * tx * invMassB;
              B.vy += jt * ty * invMassB;
              B.omega += rBCrossT * jt * invInertiaB;

              if (iter === 0) {
                if (impactSpeed > 150) {
                  const flash = clamp(impactSpeed / 560, 0.3, 1);
                  A.impactFlash = Math.max(A.impactFlash, flash);
                  B.impactFlash = Math.max(B.impactFlash, flash);
                }

                const synergy = findSynergy(A.name, B.name);
                if (synergy && (impactSpeed > 45 || A.dragging || B.dragging)) {
                  this.triggerSynergyEvent(synergy, cx, cy, A, B);
                }
              }
            } else if (iter === 0 && (A.dragging || B.dragging)) {
              const synergy = findSynergy(A.name, B.name);
              if (synergy) {
                this.triggerSynergyEvent(synergy, cx, cy, A, B);
              }
            }

            const slop = 0.35;
            const percent = 0.72;
            const corrMag = (Math.max(pen - slop, 0) / totalInvMass) * percent;
            A.x -= nx * corrMag * invMassA;
            A.y -= ny * corrMag * invMassA;
            B.x += nx * corrMag * invMassB;
            B.y += ny * corrMag * invMassB;
          }
        }

        for (const body of bodies) {
          const { ax, ay, bx, by } = getCapsuleEndpoints(body);
          const r = body.radius;

          if (ax - r < WALL_PAD)
            this.resolveWall(body, ax - r, ay, 1, 0, WALL_PAD - (ax - r));
          if (bx - r < WALL_PAD)
            this.resolveWall(body, bx - r, by, 1, 0, WALL_PAD - (bx - r));

          if (ax + r > this.width - WALL_PAD)
            this.resolveWall(
              body,
              ax + r,
              ay,
              -1,
              0,
              ax + r - (this.width - WALL_PAD)
            );
          if (bx + r > this.width - WALL_PAD)
            this.resolveWall(
              body,
              bx + r,
              by,
              -1,
              0,
              bx + r - (this.width - WALL_PAD)
            );

          if (ay - r < WALL_PAD)
            this.resolveWall(body, ax, ay - r, 0, 1, WALL_PAD - (ay - r));
          if (by - r < WALL_PAD)
            this.resolveWall(body, bx, by - r, 0, 1, WALL_PAD - (by - r));

          const bottomPad = this.width < 768 ? 18 : WALL_PAD;
          if (ay + r > this.height - bottomPad)
            this.resolveWall(
              body,
              ax,
              ay + r,
              0,
              -1,
              ay + r - (this.height - bottomPad)
            );
          if (by + r > this.height - bottomPad)
            this.resolveWall(
              body,
              bx,
              by + r,
              0,
              -1,
              by + r - (this.height - bottomPad)
            );
        }
      }
    }
  }

  private drawFX(dt: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.fx.length - 1; i >= 0; i--) {
      const fx = this.fx[i];
      fx.age += dt;
      if (fx.age >= fx.duration) {
        this.fx.splice(i, 1);
        continue;
      }

      const p = fx.age / fx.duration;
      const eased = 1 - Math.pow(1 - p, 3);
      const alpha = Math.pow(1 - p, 1.5);

      if (fx.kind === "shockwave") {
        const r = 10 + eased * fx.maxRadius;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244, 241, 234, ${(alpha * 0.34).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        const rInner = 4 + eased * fx.maxRadius * 0.58;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, rInner, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 59, 29, ${(alpha * 0.48).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        const r1 = 12 + eased * fx.maxRadius;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, r1, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 59, 29, ${(alpha * 0.92).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const r2 = 6 + eased * fx.maxRadius * 0.58;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, r2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244, 241, 234, ${(alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (fx.sparks) {
          ctx.strokeStyle = `rgba(255, 59, 29, ${(alpha * 0.95).toFixed(3)})`;
          ctx.lineWidth = 1.35;
          ctx.lineCap = "round";
          for (const s of fx.sparks) {
            const dist = 10 + eased * s.speed;
            const x1 = fx.x + Math.cos(s.angle) * dist;
            const y1 = fx.y + Math.sin(s.angle) * dist;
            const x2 =
              fx.x + Math.cos(s.angle) * (dist + s.length * (1 - p * 0.6));
            const y2 =
              fx.y + Math.sin(s.angle) * (dist + s.length * (1 - p * 0.6));
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }
      }
    }
  }

  private syncDOM(dt: number) {
    const els = this.getPillEls();
    for (const body of this.bodies) {
      body.impactFlash = Math.max(0, body.impactFlash - dt * 2.8);
      body.synergyFlash = Math.max(0, body.synergyFlash - dt * 1.45);

      const el = els[body.index];
      if (!el) continue;

      const scale = body.dragging ? 1.06 : 1 + body.synergyFlash * 0.04;
      el.style.transform = `translate3d(${(body.x - body.width / 2).toFixed(2)}px, ${(body.y - body.height / 2).toFixed(2)}px, 0) rotate(${body.angle.toFixed(4)}rad) scale(${scale.toFixed(3)})`;
      el.style.zIndex = body.dragging
        ? "30"
        : body.synergyFlash > 0.1
          ? "20"
          : "10";

      const activeState = body.dragging
        ? "drag"
        : body.synergyFlash > 0.15
          ? "synergy"
          : body.impactFlash > 0.2
            ? "impact"
            : "idle";
      if (el.dataset.state !== activeState) {
        el.dataset.state = activeState;
      }
    }
  }

  private tick = (now: number) => {
    if (!this.revealed) {
      this.revealed = true;
      this.onReady();
    }
    const dt = Math.min(0.032, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsed += dt;

    this.stepPhysics(dt);
    this.drawFX(dt);
    this.syncDOM(dt);

    this.rafId = requestAnimationFrame(this.tick);
  };
}
