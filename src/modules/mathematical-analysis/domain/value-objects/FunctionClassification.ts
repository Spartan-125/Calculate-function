export class FunctionClassification {
  constructor(
    public readonly isInjective: boolean,
    public readonly isSurjective: boolean,
    public readonly injectiveReason: string,
    public readonly surjectiveReason: string
  ) {}

  isBijective(): boolean {
    return this.isInjective && this.isSurjective;
  }

  getClassificationTypes(): string[] {
    const types: string[] = [];
    if (this.isInjective) types.push('Inyectiva');
    if (this.isSurjective) types.push('Sobreyectiva');
    if (this.isBijective()) types.push('Biyectiva');
    if (types.length === 0) types.push('No clasificada');
    return types;
  }
}
