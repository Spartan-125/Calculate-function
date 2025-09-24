import { Interval } from '../value-objects/Interval';
import { Variable } from './Variable';

export class MathFunction {
  constructor(
    public readonly expression: string,
    public readonly normalizedExpression: string,
    public readonly domain: Interval,
    public readonly codomain: Interval,
    public readonly variables: Variable[]
  ) {}

  static create(expression: string, normalizedExpression: string, domain?: Interval, codomain?: Interval): MathFunction {
    return new MathFunction(
      expression,
      normalizedExpression,
      domain || Interval.realNumbers(),
      codomain || Interval.realNumbers(),
      [
        new Variable('x', 'independent'),
        new Variable('f(x)', 'dependent')
      ]
    );
  }
  
  hasRestrictions(): boolean {
    return !this.domain.isComplete();
  }
}
