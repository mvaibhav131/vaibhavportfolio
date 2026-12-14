import { formatDuration, formatPeriod, yearsSince } from "./format";

const now = new Date(Date.UTC(2026, 11, 14));

describe("format helpers", () => {
  it("formats a closed period", () => {
    expect(formatPeriod("2023-06", "2025-12", now)).toBe("Jun 2023 — Dec 2025");
  });

  it("treats 'present' as an open-ended period ending today", () => {
    expect(formatPeriod("2025-12", "present", now)).toBe("Dec 2025 — Present");
    expect(formatDuration("2025-12", "present", now)).toBe("1 yr");
  });

  it("formats durations with years and months", () => {
    expect(formatDuration("2023-06", "2025-12", now)).toBe("2 yrs 6 mos");
    expect(formatDuration("2022-10", "2023-05", now)).toBe("7 mos");
  });

  it("never reports a zero-length duration", () => {
    expect(formatDuration("2016-11", "2016-11", now)).toBe("1 mo");
  });

  it("counts whole years and rolls over on the anniversary month", () => {
    expect(yearsSince("2020-12", now)).toBe(6);
    expect(yearsSince("2020-12", new Date(Date.UTC(2027, 10, 30)))).toBe(6);
    expect(yearsSince("2020-12", new Date(Date.UTC(2027, 11, 1)))).toBe(7);
  });
});
