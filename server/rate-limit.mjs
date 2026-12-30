export class SlidingWindowLimiter {
  constructor({ maxPerMinute = 10, maxPerHour = 40 } = {}) {
    this.maxPerMinute = maxPerMinute;
    this.maxPerHour = maxPerHour;
    this.buckets = new Map();
  }

  check(key, now = Date.now()) {
    const hourAgo = now - 3_600_000;
    const minAgo = now - 60_000;
    const timestamps = (this.buckets.get(key) || []).filter((ts) => ts > hourAgo);

    const lastMinuteCount = timestamps.filter((ts) => ts > minAgo).length;
    if (lastMinuteCount >= this.maxPerMinute || timestamps.length >= this.maxPerHour) {
      this.buckets.set(key, timestamps);
      return { allowed: false, retryAfterSeconds: 60 };
    }

    timestamps.push(now);
    this.buckets.set(key, timestamps);

    // Opportunistic cleanup to keep memory bounded
    if (this.buckets.size > 1000) {
      for (const [k, list] of this.buckets.entries()) {
        if (list.every((ts) => ts <= hourAgo)) {
          this.buckets.delete(k);
        }
      }
    }

    return { allowed: true };
  }
}
