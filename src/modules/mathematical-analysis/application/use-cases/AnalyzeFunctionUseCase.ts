import { FunctionAnalysis } from "../../domain/models/Analysis";
import { MathFunction } from "../../domain/models/Function";
import type { IFunctionAnalyzerUseCase } from "../../domain/ports/in/IFunctionAnalyzerUseCase";
import type { IFunctionParser } from "../../domain/ports/out/IFunctionParser";
import { FunctionClassification } from "../../domain/value-objects/FunctionClassification";
import { Interval } from "../../domain/value-objects/Interval";

export class AnalyzeFunctionUseCase implements IFunctionAnalyzerUseCase {
  constructor(
    private readonly parser: IFunctionParser
  ) {}

  async analyze(expression: string, domainStr?: string): Promise<FunctionAnalysis> {
    // Validar expresión
    if (!this.validateExpression(expression)) {
      throw new Error('Expresión matemática inválida');
    }

    // Parsear función
    const normalizedExpression = this.parser.parse(expression);

    // Detectar restricciones
    const restrictions = this.parser.detectRestrictions(expression);

    // Crear dominio considerando restricciones
    const domain = this.parseDomain(domainStr, restrictions);

    // Crear función matemática
    const mathFunction = MathFunction.create(
      expression,
      normalizedExpression,
      domain
    );

    // Analizar imagen
    const image = this.analyzeImage(mathFunction);

    // Clasificar función
    const classification = this.classifyFunction(mathFunction, image);

    // Encontrar puntos críticos
    const criticalPoints = await this.findCriticalPoints(mathFunction);

    // Información adicional
    const additionalInfo = this.gatherAdditionalInfo(mathFunction);

    return new FunctionAnalysis(
      mathFunction,
      image,
      classification,
      restrictions,
      criticalPoints,
      additionalInfo
    );
  }

  validateExpression(expression: string): boolean {
    return this.parser.isValid(expression);
  }

  getExampleFunctions(): string[] {
    return [
      'x^2',
      'x^3 - 3*x',
      'sin(x)',
      'cos(x)',
      'exp(x)',
      'log(x)',
      '1/x',
      '1/(x-1)',
      'sqrt(x)',
      'x^2 + 2*x + 1',
      'abs(x)'
    ];
  }

  private parseDomain(domainStr?: string, restrictions: string[] = []): Interval {
    let baseDomain: Interval;

    if (!domainStr || domainStr === 'R' || domainStr === 'ℝ') {
      baseDomain = Interval.realNumbers();
    } else {
      // Parse interval notation like [-5, 5]
      const match = domainStr.match(/^[\[\(](-?\d+\.?\d*),\s*(-?\d+\.?\d*)[\]\)]$/);
      if (match) {
        const min = parseFloat(match[1]);
        const max = parseFloat(match[2]);
        const isOpenLeft = domainStr[0] === '(';
        const isOpenRight = domainStr[domainStr.length - 1] === ')';
        baseDomain = new Interval(min, max, isOpenLeft, isOpenRight);
      } else {
        baseDomain = Interval.realNumbers();
      }
    }

    // Aplicar restricciones detectadas
    const excludedPoints: number[] = [];

    restrictions.forEach(restriction => {
      // Extraer puntos excluidos de restricciones como "x ≠ 5 (división por cero)"
      const excludeMatch = restriction.match(/x\s*≠\s*(-?\d+\.?\d*)/);
      if (excludeMatch) {
        const excludedPoint = parseFloat(excludeMatch[1]);
        if (!excludedPoints.includes(excludedPoint)) {
          excludedPoints.push(excludedPoint);
        }
      }

      // Para ahora, las restricciones de intervalo se mostrarán solo en las restricciones
      // TODO: Implementar dominio como unión de intervalos para casos como x ≤ -3 o x ≥ 3
    });

    // Crear nuevo intervalo con puntos excluidos
    if (excludedPoints.length > 0) {
      return new Interval(
        baseDomain.min,
        baseDomain.max,
        baseDomain.isOpenLeft,
        baseDomain.isOpenRight,
        excludedPoints
      );
    }

    return baseDomain;
  }

  private analyzeImage(func: MathFunction): Interval {
    const expr = func.normalizedExpression.toLowerCase();

    if (expr.includes('x^2')) {
      return Interval.leftOpen(0, Number.POSITIVE_INFINITY);
    } else if (expr.includes('x^3')) {
      return Interval.realNumbers();
    } else if (expr.includes('sin') || expr.includes('cos')) {
      return Interval.closed(-1, 1);
    } else if (expr.includes('exp')) {
      return Interval.open(0, Number.POSITIVE_INFINITY);
    } else if (expr.includes('sqrt')) {
      return Interval.leftOpen(0, Number.POSITIVE_INFINITY);
    } else if (expr.includes('log') || expr.includes('ln')) {
      return Interval.realNumbers();
    } else if (expr.match(/1\/\s*\(\s*x\s*[-+]\s*\d+\s*\)/) || expr.match(/1\/\s*x\s*[-+]\s*\d+/)) {
      // Función del tipo 1/(x-a) - la imagen es ℝ\{0}
      return new Interval(Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, true, true, [0]);
    } else if (expr.includes('1/x')) {
      // Función 1/x - la imagen es ℝ\{0}
      return new Interval(Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, true, true, [0]);
    }

    return Interval.realNumbers();
  }

  private classifyFunction(func: MathFunction, image: Interval): FunctionClassification {
    const expr = func.normalizedExpression.toLowerCase();

    let isInjective = false;
    let isSurjective = false;
    let injectiveReason = '';
    let surjectiveReason = '';

    // Análisis de inyectividad
    if (expr.includes('x^2')) {
      isInjective = false;
      injectiveReason = 'Las funciones cuadráticas no son inyectivas en ℝ (f(x) = f(-x))';
    } else if (expr.includes('x^3')) {
      isInjective = true;
      injectiveReason = 'Las funciones cúbicas son inyectivas (estrictamente monótonas)';
    } else if (expr.includes('sin') || expr.includes('cos')) {
      isInjective = false;
      injectiveReason = 'Las funciones trigonométricas son periódicas, no inyectivas';
    } else if (expr.includes('exp')) {
      isInjective = true;
      injectiveReason = 'La función exponencial es estrictamente creciente';
    } else if (expr.includes('log') || expr.includes('ln')) {
      isInjective = true;
      injectiveReason = 'La función logarítmica es estrictamente creciente';
    } else if (expr.match(/1\/\s*\(\s*x\s*[-+]\s*\d+\s*\)/) || expr.match(/1\/\s*x\s*[-+]\s*\d+/) || expr.includes('1/x')) {
      isInjective = true;
      injectiveReason = 'Las funciones racionales del tipo 1/(x-a) son inyectivas en cada componente de su dominio';
    } else {
      injectiveReason = 'Requiere análisis de la derivada para determinar';
    }

    // Análisis de sobreyectividad
    if (image.isComplete()) {
      isSurjective = true;
      surjectiveReason = 'La imagen cubre todo el codominio ℝ';
    } else {
      isSurjective = false;
      if (image.excludedPoints.length > 0) {
        surjectiveReason = `La imagen excluye algunos valores (${image.excludedPoints.join(', ')}) del codominio`;
      } else {
        surjectiveReason = 'La imagen es un subconjunto propio del codominio';
      }
    }

    return new FunctionClassification(
      isInjective,
      isSurjective,
      injectiveReason,
      surjectiveReason
    );
  }

  private async findCriticalPoints(func: MathFunction): Promise<number[]> {
    const expr = func.normalizedExpression.toLowerCase();
    const criticalPoints: number[] = [];

    // Para funciones cuadráticas, calcular raíces
    if (expr.includes('x^2')) {
      const roots = this.calculateQuadraticRoots(func.expression);
      criticalPoints.push(...roots);
    }

    return criticalPoints;
  }

  private calculateQuadraticRoots(expression: string): number[] {
    // Parsear coeficientes de ax^2 + bx + c = 0
    const coefficients = this.parseQuadraticCoefficients(expression);
    if (!coefficients) return [];

    const { a, b, c } = coefficients;

    // Calcular discriminante
    const discriminant = b * b - 4 * a * c;

    if (discriminant < 0) {
      return []; // No hay raíces reales
    } else if (discriminant === 0) {
      return [-b / (2 * a)]; // Una raíz doble
    } else {
      const sqrtDiscriminant = Math.sqrt(discriminant);
      return [
        (-b + sqrtDiscriminant) / (2 * a),
        (-b - sqrtDiscriminant) / (2 * a)
      ].sort((a, b) => a - b); // Ordenar de menor a mayor
    }
  }

  private calculateQuadraticVertex(expression: string): { x: number; y: number } | null {
    const coefficients = this.parseQuadraticCoefficients(expression);
    if (!coefficients) return null;

    const { a, b, c } = coefficients;

    // Coordenada x del vértice: x = -b/(2a)
    const x = -b / (2 * a);

    // Coordenada y del vértice: y = f(x) = ax^2 + bx + c
    const y = a * x * x + b * x + c;

    return { x, y };
  }

  private parseQuadraticCoefficients(expression: string): { a: number; b: number; c: number } | null {
    // Normalizar la expresión
    const expr = expression.toLowerCase()
      .replace(/\s+/g, '');

    // Patrones para identificar coeficientes
    let a = 0, b = 0, c = 0;

    // Buscar término cuadrático (ax^2)
    const quadraticMatch = expr.match(/([-+]?\d*\.?\d*)x(\^2|\*\*2)/);
    if (quadraticMatch) {
      let coeff = quadraticMatch[1];
      if (coeff === '' || coeff === '+') coeff = '1';
      if (coeff === '-') coeff = '-1';
      a = parseFloat(coeff);
    }

    // Buscar término lineal (bx)
    // Primero remover el término cuadrático para evitar confusiones
    const exprWithoutQuadratic = expr.replace(/([-+]?\d*\.?\d*)x(\^2|\*\*2)/, '');
    const linearMatch = exprWithoutQuadratic.match(/([-+]?\d*\.?\d*)\*?x(?![\^*])/);
    if (linearMatch) {
      let coeff = linearMatch[1];
      if (coeff === '' || coeff === '+') coeff = '1';
      if (coeff === '-') coeff = '-1';
      b = parseFloat(coeff);
    }

    // Buscar término constante
    // Remover todos los términos con x
    const exprWithoutX = expr.replace(/([-+]?\d*\.?\d*)\*?x(\^?\d+|\*\*\d+)?/g, '');
    if (exprWithoutX) {
      const constantMatch = exprWithoutX.match(/([-+]?\d+\.?\d*)/);
      if (constantMatch) {
        c = parseFloat(constantMatch[1]);
      }
    }

    // Verificar que tenemos una función cuadrática válida
    if (a === 0) return null;

    return { a, b, c };
  }

  private analyzeQuadraticIntervals(roots: number[], a: number): Array<{interval: string, sign: string, description: string}> {
    const intervals = [];

    if (roots.length === 1) {
      // Una raíz doble
      const root = roots[0];
      const sign = a > 0 ? 'positiva' : 'negativa';

      intervals.push({
        interval: `(-∞, ${root})`,
        sign: sign,
        description: `f(x) ${a > 0 ? '>' : '<'} 0`
      });

      intervals.push({
        interval: `(${root}, +∞)`,
        sign: sign,
        description: `f(x) ${a > 0 ? '>' : '<'} 0`
      });

    } else if (roots.length === 2) {
      // Dos raíces distintas
      const [r1, r2] = roots.sort((a, b) => a - b);

      // Para una parábola que abre hacia arriba (a > 0):
      // f(x) > 0 en (-∞, r1) y (r2, +∞)
      // f(x) < 0 en (r1, r2)

      // Para una parábola que abre hacia abajo (a < 0):
      // f(x) < 0 en (-∞, r1) y (r2, +∞)
      // f(x) > 0 en (r1, r2)

      const outerSign = a > 0 ? 'positiva' : 'negativa';
      const innerSign = a > 0 ? 'negativa' : 'positiva';
      const outerSymbol = a > 0 ? '>' : '<';
      const innerSymbol = a > 0 ? '<' : '>';

      intervals.push({
        interval: `(-∞, ${r1})`,
        sign: outerSign,
        description: `f(x) ${outerSymbol} 0`
      });

      intervals.push({
        interval: `(${r1}, ${r2})`,
        sign: innerSign,
        description: `f(x) ${innerSymbol} 0`
      });

      intervals.push({
        interval: `(${r2}, +∞)`,
        sign: outerSign,
        description: `f(x) ${outerSymbol} 0`
      });
    }

    return intervals;
  }

  private gatherAdditionalInfo(func: MathFunction): Map<string, unknown> {
    const info = new Map<string, unknown>();
    const expr = func.normalizedExpression.toLowerCase();

    // Tipo de función
    if (expr.includes('x^2')) {
      info.set('type', 'Polinomial cuadrática');
      info.set('degree', 2);
      info.set('properties', ['Parábola', 'Tiene vértice', 'Simétrica']);

      // Calcular raíces
      const roots = this.calculateQuadraticRoots(func.expression);
      if (roots.length > 0) {
        const formattedRoots = roots.map(root => root.toFixed(4)).join(', x = ');
        info.set('roots', `x = ${formattedRoots}`);
      } else {
        info.set('roots', 'No tiene raíces reales');
      }

      // Calcular vértice
      const vertex = this.calculateQuadraticVertex(func.expression);
      if (vertex) {
        info.set('vertex', {
          x: parseFloat(vertex.x.toFixed(4)),
          y: parseFloat(vertex.y.toFixed(4))
        });
      }

      // Determinar si abre hacia arriba o abajo
      const coefficients = this.parseQuadraticCoefficients(func.expression);
      if (coefficients) {
        info.set('coefficients', {
          a: coefficients.a,
          b: coefficients.b,
          c: coefficients.c
        });
        info.set('concavity', coefficients.a > 0 ? 'Cóncava hacia arriba' : 'Cóncava hacia abajo');
        info.set('discriminant', parseFloat((coefficients.b * coefficients.b - 4 * coefficients.a * coefficients.c).toFixed(4)));

        // Análisis de intervalos basado en raíces
        if (roots.length > 0) {
          const intervals = this.analyzeQuadraticIntervals(roots, coefficients.a);
          info.set('intervals', intervals);
        } else {
          // Si no hay raíces reales
          const sign = coefficients.a > 0 ? 'positiva' : 'negativa';
          info.set('intervals', [{
            interval: '(-∞, +∞)',
            sign: sign,
            description: `La función es ${sign} en todo ℝ`
          }]);
        }
      }
    } else if (expr.includes('x^3')) {
      info.set('type', 'Polinomial cúbica');
      info.set('degree', 3);
      info.set('properties', ['Puede tener puntos de inflexión']);
    } else if (expr.includes('sin') || expr.includes('cos')) {
      info.set('type', 'Trigonométrica');
      info.set('period', '2π');
      info.set('properties', ['Periódica', 'Acotada']);
    } else if (expr.includes('exp')) {
      info.set('type', 'Exponencial');
      info.set('properties', ['Crecimiento exponencial', 'Siempre positiva']);
    } else if (expr.match(/1\/\s*\(\s*x\s*[-+]\s*\d+\s*\)/) || expr.match(/1\/\s*x\s*[-+]\s*\d+/) || expr.includes('1/x')) {
      info.set('type', 'Función racional');
      info.set('properties', ['Tiene asíntotas', 'Hipérbola', 'Discontinua']);

      // Detectar asíntotas verticales
      const verticalAsymptotes: string[] = [];
      if (expr.includes('1/x')) {
        verticalAsymptotes.push('x = 0');
      }

      const matches = expr.match(/\/\s*\(\s*x\s*[-+]\s*(\d+)\s*\)/g) || expr.match(/\/\s*x\s*[-+]\s*(\d+)/g);
      if (matches) {
        matches.forEach(match => {
          const valueMatch = match.match(/x\s*([-+])\s*(\d+)/);
          if (valueMatch) {
            const sign = valueMatch[1];
            const value = valueMatch[2];
            const asymptoteValue = sign === '-' ? value : `-${value}`;
            verticalAsymptotes.push(`x = ${asymptoteValue}`);
          }
        });
      }

      if (verticalAsymptotes.length > 0) {
        info.set('verticalAsymptotes', verticalAsymptotes);
      }

      info.set('horizontalAsymptote', 'y = 0');
    }

    return info;
  }
}
