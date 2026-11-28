type LabelInput = {
  text: string;
  position: readonly [number, number, number];
  /** Higher wins a contested seat. */
  priority: number;
  /** World units; projected, it blocks other labels. */
  radius: number;
  /** Focused taxon only, its aura's colour, so the name matches the body. */
  accent?: string;
};

// Each taxon publishes its own label: only it knows where its tip is.
export const registry = new Map<string, LabelInput>();

// Bearing and offset from the node, not a screen position, so it survives camera moves.
export type Seat = {
  ring: number;
  angle: number;
  /** Eases toward the chosen bearing. */
  dx: number;
  dy: number;
  started: boolean;
  /** Hiding needs a stronger case than showing. */
  shown: boolean;
};

export const seats = new Map<string, Seat>();

// Taxa register in effects of one commit, so notices batch into one render of the layer.
const listeners = new Set<() => void>();
let version = 0;

function publish(): void {
  version += 1;
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function getVersion(): number {
  return version;
}

// Updates in place: re-registering makes React rebuild the pill, and a label kept
// across navigation blinks. Only text and accent re-render; the frame loop reads the rest.
export function setLabel(key: string, input: LabelInput): void {
  const previous = registry.get(key);

  // Back before the sweep: re-parented, not gone.
  pending.delete(key);

  registry.set(key, input);

  if (
    !previous ||
    previous.text !== input.text ||
    previous.accent !== input.accent
  ) {
    publish();
  }
}

// A re-parented taxon unmounts, then mounts under its new ancestor. Removal waits,
// so its pill survives instead of being rebuilt.
const pending = new Set<string>();
let sweeping = 0;

// Outlasts the mount cascade, which arrives a slice per frame; one frame was too short.
const REMOVAL_GRACE = 2500;

// Pending removals have gone, even while their pill is held.
export function drawnTaxa(): string[] {
  return [...registry.keys()].filter((key) => !pending.has(key));
}

// `drawnTaxa` builds a new array each call, so the version is the snapshot.
export { subscribe as subscribeDrawn, getVersion as drawnVersion };

export function isPendingRemoval(key: string): boolean {
  return pending.has(key);
}

function sweep(): void {
  sweeping = 0;

  if (pending.size === 0) {
    return;
  }

  pending.forEach((key) => {
    registry.delete(key);
    // Otherwise bearings pile up: the tree churns through thousands a session.
    seats.delete(key);
  });

  pending.clear();
  publish();
}

// Held hidden until the grace ends; a pending label isn't seated, so nothing stale draws.
export function removeLabel(key: string): void {
  if (!registry.has(key)) {
    return;
  }

  pending.add(key);

  window.clearTimeout(sweeping);
  sweeping = window.setTimeout(sweep, REMOVAL_GRACE);
}

type Projected = {
  key: string;
  text: string;
  accent?: string;
  x: number;
  y: number;
  priority: number;
  radiusPx: number;
  visible: boolean;
};

type Store = {
  projected: Projected[];
  width: number;
  height: number;
};

export const store: Store = { projected: [], width: 0, height: 0 };

// Read by the frame loop, not React: hover moves one pill, not which pills exist.
// A hovered label always gets a seat, since pointing asks for that name.
let hovered: string | null = null;

export function setHovered(nodeId: string | null): void {
  hovered = nodeId;
}

export function getHovered(): string | null {
  return hovered;
}
