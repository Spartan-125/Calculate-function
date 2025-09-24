export interface IFunctionParser {
  parse(expression: string): string;
  evaluate(expression: string, x: number): number;
  isValid(expression: string): boolean;
  detectRestrictions(expression: string): string[];
}
