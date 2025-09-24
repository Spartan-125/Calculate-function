// Mathematical Analysis Module Configuration

import { DIContainer } from './infrastructure/config/DependencyInjection';
import type { IFunctionAnalyzerUseCase } from './domain/ports/in/IFunctionAnalyzerUseCase';

/**
 * Configure and initialize the Mathematical Analysis module
 * @returns Configured dependency injection container
 */
export function configureMathematicalAnalysisModule(): DIContainer {
  const container = new DIContainer();

  // All dependencies are registered within the DIContainer
  // This provides a clean interface for module initialization

  return container;
}

/**
 * Get the function analyzer use case from the configured module
 * @returns IFunctionAnalyzerUseCase instance
 */
export function getFunctionAnalyzer(): IFunctionAnalyzerUseCase {
  const container = configureMathematicalAnalysisModule();
  return container.getFunctionAnalyzer();
}

/**
 * Module metadata
 */
export const moduleInfo = {
  name: 'mathematical-analysis',
  version: '1.0.0',
  description: 'Mathematical function analysis with clean architecture'
} as const;