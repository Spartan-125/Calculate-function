// Mathematical Analysis Module - Clean Architecture Barrel Export

// Domain Exports
export { MathFunction } from './domain/models/Function';
export { FunctionAnalysis } from './domain/models/Analysis';
export { Variable } from './domain/models/Variable';
export { Interval } from './domain/value-objects/Interval';
export { FunctionClassification } from './domain/value-objects/FunctionClassification';

// Ports
export type { IFunctionAnalyzerUseCase } from './domain/ports/in/IFunctionAnalyzerUseCase';
export type { IFunctionParser } from './domain/ports/out/IFunctionParser';

// Application Services
export { AnalyzeFunctionUseCase } from './application/use-cases/AnalyzeFunctionUseCase';

// Infrastructure
export { MathJSFunctionParser } from './infrastructure/adapters/parsers/MathJSFunctionParser';
export { DIContainer } from './infrastructure/config/DependencyInjection';

// Module Configuration
export * from './module-config';