export const parseTimestampToMs = (value: unknown): number => {
  if (value == null) {
    return Number.POSITIVE_INFINITY;
  }

  const raw = String(value).trim();
  if (!raw) {
    return Number.POSITIVE_INFINITY;
  }

  const hmsMatch = raw.match(/^(\d{1,2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?$/);
  if (hmsMatch) {
    const [, hours, minutes, seconds, milliseconds = "0"] = hmsMatch;
    const totalSeconds = Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
    return totalSeconds * 1000 + Number(milliseconds.padEnd(3, "0"));
  }

  const msMatch = raw.match(/^(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?$/);
  if (msMatch) {
    const [, minutes, seconds, milliseconds = "0"] = msMatch;
    const totalSeconds = Number(minutes) * 60 + Number(seconds);
    return totalSeconds * 1000 + Number(milliseconds.padEnd(3, "0"));
  }

  if (/^\d+(?:\.\d+)?$/.test(raw)) {
    const numericValue = Number(raw);
    return numericValue > 10_000 ? numericValue : numericValue * 1000;
  }

  const date = new Date(raw);
  if (!Number.isNaN(date.getTime())) {
    return date.getTime();
  }

  return Number.POSITIVE_INFINITY;
};

export const compareTimestamps = (a: unknown, b: unknown): number => {
  const timeA = parseTimestampToMs(a);
  const timeB = parseTimestampToMs(b);

  if (timeA === timeB) {
    return 0;
  }

  return timeA - timeB;
};
