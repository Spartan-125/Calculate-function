import { AnalyzeFunctionUseCase } from "../../application/use-cases/AnalyzeFunctionUseCase";
import { MathJSFunctionParser } from "../adapters/parsers/MathJSFunctionParser";
import type { IFunctionAnalyzerUseCase } from "../../domain/ports/in/IFunctionAnalyzerUseCase";

export class DIContainer {
  private static instance: DIContainer;
  private services = new Map<string, unknown>();

  constructor() {
    this.registerServices();
  }

  static getInstance(): DIContainer {
    if (!DIContainer.instance) {
      DIContainer.instance = new DIContainer();
    }
    return DIContainer.instance;
  }

  private registerServices(): void {
    // Register parsers
    const parser = new MathJSFunctionParser();
    this.services.set('IFunctionParser', parser);

    // Register use cases
    const analyzeFunctionUseCase = new AnalyzeFunctionUseCase(parser);
    this.services.set('AnalyzeFunctionUseCase', analyzeFunctionUseCase);
  }

  get<T>(serviceName: string): T {
    const service = this.services.get(serviceName);
    if (!service) {
      throw new Error(`Service ${serviceName} not found`);
    }
    return service as T;
  }

  getFunctionAnalyzer(): IFunctionAnalyzerUseCase {
    return this.get<IFunctionAnalyzerUseCase>('AnalyzeFunctionUseCase');
  }
}
