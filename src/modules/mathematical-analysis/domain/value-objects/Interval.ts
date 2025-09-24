export class Interval {
  constructor(
    public readonly min: number | typeof Number.NEGATIVE_INFINITY,
    public readonly max: number | typeof Number.POSITIVE_INFINITY,
    public readonly isOpenLeft: boolean = false,
    public readonly isOpenRight: boolean = false,
    public readonly excludedPoints: number[] = []
  ) {}

  static realNumbers(): Interval {
    return new Interval(Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY);
  }

  static closed(min: number, max: number): Interval {
    return new Interval(min, max, false, false);
  }

  static open(min: number, max: number): Interval {
    return new Interval(min, max, true, true);
  }

  static leftOpen(min: number, max: number): Interval {
    return new Interval(min, max, true, false);
  }

  static rightOpen(min: number, max: number): Interval {
    return new Interval(min, max, false, true);
  }

  contains(value: number): boolean {
    const leftOk = this.isOpenLeft ? value > this.min : value >= this.min;
    const rightOk = this.isOpenRight ? value < this.max : value <= this.max;
    const notExcluded = !this.excludedPoints.includes(value);
    return leftOk && rightOk && notExcluded;
  }

  isComplete(): boolean {
    return this.min === Number.NEGATIVE_INFINITY &&
           this.max === Number.POSITIVE_INFINITY &&
           this.excludedPoints.length === 0;
  }

  toString(): string {
    const left = this.isOpenLeft ? '(' : '[';
    const right = this.isOpenRight ? ')' : ']';
    const minStr = this.min === Number.NEGATIVE_INFINITY ? '-∞' : this.min.toString();
    const maxStr = this.max === Number.POSITIVE_INFINITY ? '+∞' : this.max.toString();
    let result = `${left}${minStr}, ${maxStr}${right}`;

    if (this.excludedPoints.length > 0) {
      const excludedStr = this.excludedPoints.map(p => p.toString()).join(', ');
      result += ` \\ {${excludedStr}}`;
    }

    return result;
  }
}
