import { fieldShape, type SlotKind } from "./fieldShapes";

const data = { projects: 20, roles: [[0, 0.2], [0.5, 0.5]] as [number, number][], topics: [12, 3, 5], packages: 34 };
const kinds: SlotKind[] = ["cloud", "work", "roles", "topics", "code", "block"];

describe("fieldShape", () => {
  it.each(kinds)("gives every point a finite target for %s", (kind) => {
    for (const n of [800, 1500]) {
      const points = fieldShape(kind, n, data);
      expect(points).toHaveLength(n);
      expect(points.flat().every(Number.isFinite)).toBe(true);
    }
  });

  it("keeps the data shapes inside their slot", () => {
    for (const kind of kinds.filter((k) => k !== "cloud")) {
      const values = fieldShape(kind, 1500, data).flat();
      expect(Math.min(...values), kind).toBeGreaterThanOrEqual(0);
      expect(Math.max(...values), kind).toBeLessThanOrEqual(1.0001);
    }
  });

  it("draws one square per project", () => {
    const squares = new Set(fieldShape("work", 1500, data).map(([x, y]) => `${Math.floor(x * 5)},${Math.floor(y * 4)}`));
    expect(squares.size).toBe(20);
  });

  it("puts each role in its own row, over its own dates", () => {
    for (const [x, y] of fieldShape("roles", 1500, data)) {
      const [start, length] = data.roles[y < 0.5 ? 0 : 1];
      expect(x).toBeGreaterThanOrEqual(start);
      expect(x).toBeLessThanOrEqual(start + length);
    }
  });
});
