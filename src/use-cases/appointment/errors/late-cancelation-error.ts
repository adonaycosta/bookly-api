export class LateCancellationError extends Error {
  constructor() {
    super("Appointments can only be cancelled at least 2 hours in advance.");
  }
}
