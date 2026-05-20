export default class AggregateError extends Error {
  errors: unknown[];

  constructor(errors: Iterable<unknown>, message = "Multiple errors occurred") {
    super(message);
    this.name = "AggregateError";
    this.errors = Array.from(errors);

    Object.setPrototypeOf(this, AggregateError.prototype);
  }
}