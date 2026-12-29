/**
 * Shapes for the home page point field. Each shape gives every point a target in a unit
 * square, so the same points can turn from a cloud into the data of each chapter.
 */

export type SlotKind = "cloud" | "work" | "roles" | "topics" | "code" | "block";

export type FieldData = {
  projects: number;
  /** Start and length of each role on the career axis, as fractions. */
  roles: [start: number, length: number][];
  /** Evidence behind each topic. */
  topics: number[];
  packages: number;
};

export type Point = [x: number, y: number];

/** A small seeded generator: the field looks the same on every visit. */
export function seededRandom(seed = 7): () => number {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const byIndex = (n: number, at: (i: number) => Point): Point[] => Array.from({ length: n }, (_, i) => at(i));

/** Splits the points evenly over `count` square blocks laid out in columns. */
function blocks(n: number, count: number, columns: number, gap: number): Point[] {
  const rows = Math.ceil(count / columns);
  const per = Math.max(4, Math.floor(n / count));
  const side = Math.ceil(Math.sqrt(per));
  return byIndex(n, (i) => {
    const block = Math.min(count - 1, Math.floor(i / per));
    const j = i % per;
    return [
      ((block % columns) + gap / 2 + ((j % side) / (side - 1)) * (1 - gap)) / columns,
      (Math.floor(block / columns) + gap / 2 + (Math.floor(j / side) / (side - 1)) * (1 - gap)) / rows,
    ];
  });
}

/** One bar per role, four points thick, in the row of that role. */
function bars(n: number, roles: FieldData["roles"]): Point[] {
  const total = roles.reduce((sum, [, length]) => sum + length, 0);
  const points = roles.flatMap(([start, length], row) => {
    const own = Math.max(24, Math.floor(((n * length) / total) * 0.85));
    const columns = Math.ceil(own / 4);
    return byIndex(own, (i) => [start + length * (Math.floor(i / 4) / columns), (row + 0.38 + (i % 4) * 0.08) / roles.length]);
  });
  return byIndex(n, (i) => points[i % points.length]);
}

/** One round cluster per topic; its area follows the evidence behind it. */
function clusters(n: number, counts: number[]): Point[] {
  const random = seededRandom(11);
  const total = counts.reduce((a, b) => a + b, 0);
  const most = Math.max(...counts);
  const owner = counts.flatMap((count, k) => Array<number>(Math.floor((n * count) / total)).fill(k));
  return byIndex(n, (i) => {
    const k = owner[i % owner.length];
    const angle = random() * Math.PI * 2;
    const radius = (Math.sqrt(random()) * 0.46 * Math.sqrt(counts[k] / most)) / counts.length;
    return [(k + 0.5) / counts.length + Math.cos(angle) * radius, 0.5 + Math.sin(angle) * radius * 2.2];
  });
}

/** A dense core with a long tail. */
function cloud(n: number): Point[] {
  const random = seededRandom();
  return byIndex(n, () => {
    const angle = random() * Math.PI * 2;
    const distance = Math.sqrt(-2 * Math.log(random() * 0.98 + 0.01)) * 0.2;
    return [0.5 + Math.cos(angle) * distance * 1.05, 0.5 + Math.sin(angle) * distance];
  });
}

export function fieldShape(kind: SlotKind, n: number, data: FieldData): Point[] {
  switch (kind) {
    case "work":
      return blocks(n, data.projects, 5, 0.22);
    case "code":
      return blocks(n, data.packages, 9, 0.3);
    case "block":
      return blocks(n, 1, 1, 0.02);
    case "roles":
      return bars(n, data.roles);
    case "topics":
      return clusters(n, data.topics);
    default:
      return cloud(n);
  }
}
