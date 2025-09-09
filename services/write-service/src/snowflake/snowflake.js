class Snowflake {
  constructor(workerId) {
    this.workerId = BigInt(workerId);
    this.sequence = 0n;
    this.lastTimestamp = -1n;

    this.EPOCH = 1609459200000n; // Custom epoch (2021-01-01)
    this.WORKER_BITS = 10n;
    this.SEQUENCE_BITS = 12n;

    this.MAX_WORKER_ID = (1n << this.WORKER_BITS) - 1n;
    this.MAX_SEQUENCE = (1n << this.SEQUENCE_BITS) - 1n;

    this.WORKER_SHIFT = this.SEQUENCE_BITS;
    this.TIMESTAMP_SHIFT = this.SEQUENCE_BITS + this.WORKER_BITS;
  }

  currentTime() {
    return BigInt(Date.now());
  }

  waitNextMillis(lastTimestamp) {
    let ts = this.currentTime();
    while (ts <= lastTimestamp) {
      ts = this.currentTime();
    }
    return ts;
  }

  nextId() {
    let ts = this.currentTime();

    if (ts === this.lastTimestamp) {
      this.sequence = (this.sequence + 1n) & this.MAX_SEQUENCE;
      if (this.sequence === 0n) {
        ts = this.waitNextMillis(this.lastTimestamp);
      }
    } else {
      this.sequence = 0n;
    }

    this.lastTimestamp = ts;

    const id =
      ((ts - this.EPOCH) << this.TIMESTAMP_SHIFT) |
      (this.workerId << this.WORKER_SHIFT) |
      this.sequence;

    return id;
  }
}

export default Snowflake;
