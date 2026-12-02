import { captureTextPoints, montrealTime, playSeal, sha256Hex, shortHash } from "./sealEffect";

describe("sha256Hex", () => {
  it("returns the standard SHA-256 digest", async () => {
    expect(await sha256Hex("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  });
});

describe("shortHash", () => {
  it("keeps the first and last four hex digits", () => {
    expect(shortHash("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad")).toBe("0xba78…15ad");
  });
});

describe("montrealTime", () => {
  it("formats the time in Montreal as 24-hour HH:MM", () => {
    // 18:05 UTC on a winter date is 13:05 in Montreal (UTC-5)
    expect(montrealTime(new Date("2026-01-15T18:05:00Z"))).toBe("13:05");
  });
});

describe("playSeal", () => {
  it("snaps straight away when there is nothing to animate", async () => {
    const onSnap = vi.fn();
    const el = document.createElement("div");
    await playSeal({ container: el, points: new Float32Array(), slot: el, onSnap });
    expect(onSnap).toHaveBeenCalledTimes(1);
  });

  it("captures no points when the browser has no 2D canvas", () => {
    const form = document.createElement("form");
    const input = document.createElement("input");
    form.appendChild(input);
    document.body.appendChild(form);
    expect(captureTextPoints(form, [{ el: input, text: "Ana" }])).toHaveLength(0);
    form.remove();
  });
});
