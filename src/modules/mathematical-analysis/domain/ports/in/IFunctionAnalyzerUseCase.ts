import { FunctionAnalysis } from '../../models/Analysis';

export interface IFunctionAnalyzerUseCase {
  analyze(expression: string, domainStr?: string): Promise<FunctionAnalysis>;
  validateExpression(expression: string): boolean;
  getExampleFunctions(): string[];
}
