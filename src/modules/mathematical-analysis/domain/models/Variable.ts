export type VariableType = 'independent' | 'dependent';

export class Variable {
  constructor(
    public readonly name: string,
    public readonly type: VariableType
  ) {}

  isIndependent(): boolean {
    return this.type === 'independent';
  }

  isDependent(): boolean {
    return this.type === 'dependent';
  }
}
