import { MathFunction } from './Function';
import { Interval } from '../value-objects/Interval';
import { FunctionClassification } from '../value-objects/FunctionClassification';

export class FunctionAnalysis {
  constructor(
    public readonly fun: MathFunction,
    public readonly image: Interval,
    public readonly classification: FunctionClassification,
    public readonly restrictions: string[],
    public readonly criticalPoints: number[],
    public readonly additionalInfo: Map<string, unknown>
  ) {}

  isInjective(): boolean {
    return this.classification.isInjective;
  }

  isSurjective(): boolean {
    return this.classification.isSurjective;
  }

  isBijective(): boolean {
    return this.classification.isBijective();
  }

  getRestrictedDomain(): Interval | null {
    if (this.restrictions.length === 0) {
      return null;
    }
    // Logic to calculate restricted domain based on restrictions
    return this.fun.domain;
  }
}
