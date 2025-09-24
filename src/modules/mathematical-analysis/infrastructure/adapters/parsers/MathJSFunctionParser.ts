import type { IFunctionParser } from '../../../domain/ports/out/IFunctionParser';
import * as math from 'mathjs';

export class MathJSFunctionParser implements IFunctionParser {
  parse(expression: string): string {
    try {
      // Normalizar la expresión paso a paso
      let normalized = expression.toLowerCase();

      // MathJS usa ^ para potencias, NO **, así que mantenemos ^
      // Solo removemos espacios en blanco
      normalized = normalized.replace(/\s+/g, '');

      // Validar con mathjs
      math.parse(normalized);

      return normalized;
    } catch (error) {
      throw new Error(`Error parsing expression: ${error}`);
    }
  }

  evaluate(expression: string, x: number): number {
    try {
      const scope = { x };
      return math.evaluate(expression, scope);
    } catch (error) {
      throw new Error(`Error evaluating expression: ${error}`);
    }
  }

  isValid(expression: string): boolean {
    try {
      math.parse(expression);
      return true;
    } catch {
      return false;
    }
  }

  detectRestrictions(expression: string): string[] {
    const restrictions: string[] = [];
    const expr = expression.toLowerCase();

    if (expr.includes('/x') || expr.includes('1/x')) {
      restrictions.push('x ≠ 0 (división por cero)');
    }

    // Detectar división por expresiones del tipo (x-a)
    const divisionPattern = /\/\s*\(\s*x\s*[-+]\s*\d+\s*\)/g;
    const matches = expr.match(divisionPattern);
    if (matches) {
      matches.forEach(match => {
        // Extraer el valor de la expresión (x-a) o (x+a)
        const innerExpr = match.replace(/\/\s*\(\s*/, '').replace(/\s*\)/, '');
        const valueMatch = innerExpr.match(/x\s*([-+])\s*(\d+)/);
        if (valueMatch) {
          const sign = valueMatch[1];
          const value = valueMatch[2];
          const restrictionValue = sign === '-' ? value : `-${value}`;
          restrictions.push(`x ≠ ${restrictionValue} (división por cero)`);
        }
      });
    }

    // Detectar división por expresiones del tipo x-a sin paréntesis
    const simpleDivisionPattern = /\/\s*x\s*[-+]\s*\d+/g;
    const simpleMatches = expr.match(simpleDivisionPattern);
    if (simpleMatches) {
      simpleMatches.forEach(match => {
        const valueMatch = match.match(/\/\s*x\s*([-+])\s*(\d+)/);
        if (valueMatch) {
          const sign = valueMatch[1];
          const value = valueMatch[2];
          const restrictionValue = sign === '-' ? value : `-${value}`;
          restrictions.push(`x ≠ ${restrictionValue} (división por cero)`);
        }
      });
    }

    // Detectar división por raíz cuadrada que puede ser cero
    // Maneja tanto /sqrt(...) como /(sqrt(...))
    const sqrtDivisionPattern = /\/\s*\(?\s*sqrt\s*\(\s*([^)]+)\s*\)\s*\)?/g;
    const sqrtMatches = expr.match(sqrtDivisionPattern);
    if (sqrtMatches) {
      sqrtMatches.forEach(match => {
        const innerExpr = match.match(/sqrt\s*\(\s*([^)]+)\s*\)/)?.[1];
        if (innerExpr) {
          // Analizar la expresión dentro de la raíz
          const sqrtRestrictions = this.analyzeSqrtExpression(innerExpr);
          restrictions.push(...sqrtRestrictions);
        }
      });
    }

    // Detectar raíz cuadrada general
    if (expr.includes('sqrt')) {
      const generalSqrtPattern = /sqrt\s*\(\s*([^)]+)\s*\)/g;
      const generalSqrtMatches = expr.match(generalSqrtPattern);
      if (generalSqrtMatches) {
        generalSqrtMatches.forEach(match => {
          const innerExpr = match.match(/sqrt\s*\(\s*([^)]+)\s*\)/)?.[1];
          if (innerExpr) {
            // Verificar si está en denominador
            const isInDenominator = expr.includes(`/${match}`) || expr.includes(`/(${match})`);
            if (!isInDenominator) {
              // Solo agregar restricción si no está en denominador (ya se maneja arriba)
              const sqrtOnlyRestrictions = this.analyzeSqrtExpressionForNonNegativity(innerExpr);
              restrictions.push(...sqrtOnlyRestrictions);
            }
          }
        });
      }
    }

    if (expr.includes('log') || expr.includes('ln')) {
      restrictions.push('x > 0 (logaritmo)');
    }

    if (expr.includes('tan')) {
      restrictions.push('x ≠ (2n+1)π/2, n ∈ ℤ (tangente)');
    }

    return restrictions;
  }

  private analyzeSqrtExpression(innerExpr: string): string[] {
    const restrictions: string[] = [];

    // Simplificar la expresión removiendo espacios
    const expr = innerExpr.replace(/\s+/g, '');

    // Detectar expresiones cuadráticas como x^2 - 10*x + 25 = (x-5)^2
    if (this.isQuadraticExpression(expr)) {
      const roots = this.findQuadraticRoots(expr);
      if (roots.length === 1) {
        // Raíz doble - el denominador es cero en ese punto
        restrictions.push(`x ≠ ${roots[0]} (división por cero)`);
      } else if (roots.length === 2) {
        // Para (x-a)(x-b), la raíz es cero cuando x=a o x=b
        restrictions.push(`x ≠ ${roots[0]} y x ≠ ${roots[1]} (división por cero)`);
      } else {
        // Si no hay raíces reales, la expresión es siempre positiva
        // No hay restricciones adicionales
      }
    } else if (expr.includes('x^2') || expr.includes('x**2')) {
      // Si contiene x^2 pero no pudimos analizarla completamente
      restrictions.push('Analizar dominio de la raíz cuadrada');
    }

    return restrictions;
  }

  private analyzeSqrtExpressionForNonNegativity(innerExpr: string): string[] {
    const restrictions: string[] = [];

    // Para raíces que no están en denominador, solo necesitamos que sean ≥ 0
    const expr = innerExpr.replace(/\s+/g, '');

    if (this.isLinearExpression(expr)) {
      // Para expresiones lineales como x-a, necesitamos x ≥ a
      const match = expr.match(/([-+]?\d*\.?\d*)\*?x([-+]\d+\.?\d*)?/);
      if (match) {
        const a = parseFloat(match[1] || '1');
        const b = parseFloat(match[2] || '0');
        const root = -b / a;
        restrictions.push(`x ${a > 0 ? '≥' : '≤'} ${root.toFixed(2)} (raíz cuadrada definida)`);
      }
    } else if (expr.includes('x^2') || expr.includes('x**2')) {
      // Para expresiones cuadráticas, analizar donde son no negativas
      if (this.isQuadraticExpression(expr)) {
        const roots = this.findQuadraticRoots(expr);
        const coefficients = this.extractQuadraticCoefficients(expr);

        if (roots.length === 0) {
          // No hay raíces reales
          if (coefficients.a > 0) {
            restrictions.push('Raíz siempre definida (expresión siempre positiva)');
          } else {
            restrictions.push('Raíz nunca definida (expresión siempre negativa)');
          }
        } else if (roots.length === 1) {
          // Una raíz doble
          const root = roots[0];
          if (coefficients.a > 0) {
            restrictions.push(`x ∈ ℝ (raíz definida, mínimo en x = ${root})`);
          } else {
            restrictions.push(`x = ${root} (raíz definida solo en un punto)`);
          }
        } else if (roots.length === 2) {
          // Dos raíces distintas
          const [r1, r2] = roots.sort((a, b) => a - b);
          if (coefficients.a > 0) {
            // Parábola hacia arriba: positiva fuera de las raíces
            restrictions.push(`x ≤ ${r1} o x ≥ ${r2} (raíz cuadrada definida)`);
          } else {
            // Parábola hacia abajo: positiva entre las raíces
            restrictions.push(`${r1} ≤ x ≤ ${r2} (raíz cuadrada definida)`);
          }
        }
      }
    }

    return restrictions;
  }

  private isQuadraticExpression(expr: string): boolean {
    // Debe contener x^2 y puede tener término lineal o constante
    return /x\^?2/.test(expr) && (
      /[-+]\d*\.?\d*\*?x(?!\^)/.test(expr) || // término lineal
      /[-+]\d+/.test(expr) || // término constante
      expr === 'x^2' || expr === 'x**2' // solo término cuadrático
    );
  }

  private isLinearExpression(expr: string): boolean {
    return /\d*\.?\d*\*?x/.test(expr) && !/x\^?2/.test(expr);
  }

  private findQuadraticRoots(expr: string): number[] {
    // Extraer coeficientes de ax^2 + bx + c
    let a = 0, b = 0, c = 0;

    // Buscar término cuadrático
    const quadMatch = expr.match(/([-+]?\d*\.?\d*)\*?x\^?2/);
    if (quadMatch) {
      let coeff = quadMatch[1];
      if (coeff === '' || coeff === '+') coeff = '1';
      if (coeff === '-') coeff = '-1';
      a = parseFloat(coeff);
    }

    // Buscar término lineal
    const exprWithoutQuad = expr.replace(/([-+]?\d*\.?\d*)\*?x\^?2/, '');
    const linearMatch = exprWithoutQuad.match(/([-+]?\d*\.?\d*)\*?x(?!\^)/);
    if (linearMatch) {
      let coeff = linearMatch[1];
      if (coeff === '' || coeff === '+') coeff = '1';
      if (coeff === '-') coeff = '-1';
      b = parseFloat(coeff);
    }

    // Buscar término constante
    const exprWithoutX = expr.replace(/([-+]?\d*\.?\d*)\*?x(\^?\d+)?/g, '');
    if (exprWithoutX) {
      const constMatch = exprWithoutX.match(/([-+]?\d+\.?\d*)/);
      if (constMatch) {
        c = parseFloat(constMatch[1]);
      }
    }

    if (a === 0) return [];

    const discriminant = b * b - 4 * a * c;
    if (discriminant < 0) return [];
    if (discriminant === 0) return [-b / (2 * a)];

    const sqrt = Math.sqrt(discriminant);
    return [
      (-b + sqrt) / (2 * a),
      (-b - sqrt) / (2 * a)
    ].map(x => parseFloat(x.toFixed(4)));
  }

  private extractQuadraticCoefficients(expr: string): { a: number; b: number; c: number } {
    let a = 0, b = 0, c = 0;

    // Buscar término cuadrático
    const quadMatch = expr.match(/([-+]?\d*\.?\d*)\*?x\^?2/);
    if (quadMatch) {
      let coeff = quadMatch[1];
      if (coeff === '' || coeff === '+') coeff = '1';
      if (coeff === '-') coeff = '-1';
      a = parseFloat(coeff);
    }

    // Buscar término lineal
    const exprWithoutQuad = expr.replace(/([-+]?\d*\.?\d*)\*?x\^?2/, '');
    const linearMatch = exprWithoutQuad.match(/([-+]?\d*\.?\d*)\*?x(?!\^)/);
    if (linearMatch) {
      let coeff = linearMatch[1];
      if (coeff === '' || coeff === '+') coeff = '1';
      if (coeff === '-') coeff = '-1';
      b = parseFloat(coeff);
    }

    // Buscar término constante
    const exprWithoutX = expr.replace(/([-+]?\d*\.?\d*)\*?x(\^?\d+)?/g, '');
    if (exprWithoutX) {
      const constMatch = exprWithoutX.match(/([-+]?\d+\.?\d*)/);
      if (constMatch) {
        c = parseFloat(constMatch[1]);
      }
    }

    return { a, b, c };
  }
}
