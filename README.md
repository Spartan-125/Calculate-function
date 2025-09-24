# 📊 Mathematical Function Analyzer

A comprehensive web application for analyzing mathematical functions, built with Vue 3, TypeScript, and Bootstrap 5. Perfect for calculus students and educators who need detailed function analysis with an intuitive, responsive interface.

![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Features

### 🔬 Mathematical Analysis
- **Complete Function Analysis**: Automatically analyzes domain, codomain, image (range), critical points, and function classification
- **Function Types Support**: Polynomial, trigonometric, exponential, logarithmic, rational, and radical functions
- **Critical Points Detection**: Automatic calculation of roots and zeros
- **Function Properties**: Injective, surjective, bijective classification with reasoning
- **Advanced Coefficients**: Detailed breakdown for polynomial functions

### 🎯 User Experience
- **Interactive Examples**: Quick-access buttons for common mathematical functions
- **Real-time Validation**: Input validation with helpful error messages
- **Loading States**: Beautiful skeleton screens and progress indicators
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Dark/Light Mode**: Full theme support with system preference detection and persistence

### 🎨 Modern Interface
- **Clean UI/UX**: Professional interface with smooth animations and hover effects
- **Bootstrap 5**: Modern component library with responsive grid system
- **Glass Morphism**: Subtle backdrop blur effects for modern appearance
- **Interactive Cards**: Hover effects and smooth transitions
- **Organized Results**: Color-coded cards for different types of analysis

## 🛠️ Tech Stack

### Frontend Framework
- **Vue 3** (3.5.18) - Progressive JavaScript framework with Composition API
- **TypeScript** (~5.8.0) - Type-safe JavaScript with enhanced developer experience
- **Vite** (^7.0.6) - Fast build tool and development server

### UI & Styling
- **Bootstrap** (^5.3.3) - Modern CSS framework with responsive design
- **Bootstrap Icons** (^1.11.3) - Comprehensive icon library
- **Custom CSS** - Enhanced dark mode and animations

### State Management & Data
- **Pinia** (^3.0.3) - Modern state management for Vue
- **Pinia Persistence** (^4.5.0) - Automatic state persistence
- **MathJS** (^14.7.0) - Mathematical expression evaluation and analysis

### Development Tools
- **Vue TSC** (^3.0.4) - TypeScript compiler for Vue
- **ESLint** (^9.31.0) - Code linting and formatting
- **Vue DevTools** (^8.0.0) - Enhanced debugging capabilities

## 🏗️ Architecture

This project follows **Clean Architecture** principles with **Domain-Driven Design (DDD)** to ensure maintainability, testability, and scalability.

### Project Structure

```
calculo-program/
├── public/                          # Static assets
├── src/
│   ├── components/                  # Reusable Vue components
│   │   ├── AnalysisResults.vue     # Analysis results display
│   │   ├── AnalysisSkeleton.vue    # Loading skeleton component
│   │   ├── FunctionInput.vue       # Function input form
│   │   ├── NavigationHeader.vue    # App navigation
│   │   └── QuickExamples.vue       # Example functions grid
│   │
│   ├── views/                       # Page-level components
│   │   ├── HomeView.vue            # Main application page
│   │   └── AboutView.vue           # About page
│   │
│   ├── stores/                      # Pinia state management
│   │   └── themeStore.ts           # Theme management store
│   │
│   ├── modules/                     # Business logic modules
│   │   └── mathematical-analysis/   # Mathematical analysis domain
│   │       ├── domain/             # Domain layer (business rules)
│   │       │   ├── models/         # Domain entities
│   │       │   │   ├── Analysis.ts
│   │       │   │   ├── Function.ts
│   │       │   │   └── Variable.ts
│   │       │   ├── ports/          # Interface definitions
│   │       │   │   ├── in/         # Input ports (use cases)
│   │       │   │   └── out/        # Output ports (repositories)
│   │       │   └── value-objects/  # Domain value objects
│   │       │       ├── FunctionClassification.ts
│   │       │       └── Interval.ts
│   │       │
│   │       ├── application/         # Application layer (use cases)
│   │       │   └── use-cases/
│   │       │       └── AnalyzeFunctionUseCase.ts
│   │       │
│   │       └── infrastructure/      # Infrastructure layer (adapters)
│   │           ├── adapters/        # External service adapters
│   │           │   └── parsers/
│   │           │       └── MathJSFunctionParser.ts
│   │           └── config/          # Dependency injection
│   │               └── DependencyInjection.ts
│   │
│   ├── presentation/                # Presentation layer utilities
│   │   ├── composables/            # Vue composables
│   │   │   └── useFunctionAnalyzer.ts
│   │   └── store/                  # Legacy store (if any)
│   │
│   ├── router/                      # Vue Router configuration
│   │   └── index.ts
│   │
│   ├── assets/                      # Styles and static assets
│   │   └── main.css                # Global styles and theme
│   │
│   ├── types/                       # TypeScript type definitions
│   │   └── pinia-persistedstate.d.ts
│   │
│   ├── App.vue                      # Root component
│   └── main.ts                      # Application entry point
│
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                  # Vite build configuration
├── eslint.config.ts                # ESLint configuration
└── README.md                       # This file
```

### 🏛️ Clean Architecture Layers

#### 1. **Domain Layer** (`src/modules/mathematical-analysis/domain/`)
Contains the core business logic and rules, completely independent of external frameworks:

- **Entities**: Core business objects (`Function`, `Analysis`, `Variable`)
- **Value Objects**: Immutable objects representing concepts (`Interval`, `FunctionClassification`)
- **Ports**: Interface definitions for external dependencies
- **Business Rules**: Pure functions and domain logic

#### 2. **Application Layer** (`src/modules/mathematical-analysis/application/`)
Orchestrates the domain logic and defines use cases:

- **Use Cases**: Application-specific business rules (`AnalyzeFunctionUseCase`)
- **DTOs**: Data transfer objects for communication between layers
- **Application Services**: Coordinate domain objects to fulfill use cases

#### 3. **Infrastructure Layer** (`src/modules/mathematical-analysis/infrastructure/`)
Implements external concerns and adapters:

- **Adapters**: Implementations of domain ports (`MathJSFunctionParser`)
- **External Libraries**: Integration with MathJS and other external services
- **Dependency Injection**: Configuration and wiring of dependencies

#### 4. **Presentation Layer** (`src/components/`, `src/views/`, `src/presentation/`)
Handles user interface and user interactions:

- **Components**: Vue.js reactive components
- **Composables**: Reusable Vue composition functions
- **Stores**: State management with Pinia
- **Views**: Page-level components and routing

### 🔄 Data Flow

```
User Input → Vue Component → Composable/Store → Use Case → Domain Service → Domain Entity → Infrastructure Adapter → External Library (MathJS) → Response flows back through the layers
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 20.19.0+ or 22.12.0+
- **npm** (comes with Node.js)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/mathematical-function-analyzer.git
cd mathematical-function-analyzer
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:5173` (or the port shown in terminal)

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run type-check` | Run TypeScript type checking |
| `npm run lint` | Run ESLint with auto-fix |

## 📱 Responsive Design

### Breakpoints and Layouts

| Screen Size | Breakpoint | Layout | Examples Grid |
|-------------|------------|--------|---------------|
| **Mobile** | < 576px | Single column, stacked cards | 2 columns |
| **Tablet** | 576px - 768px | Two-column grids | 3 columns |
| **Desktop** | 768px - 992px | Multi-column layouts | 4 columns |
| **Large** | 992px+ | Full multi-column layouts | 4 columns |

### Mobile Optimizations
- Touch-friendly button sizes (min 44px)
- Collapsible navigation
- Optimized text sizes and spacing
- Swipe-friendly card interactions
- Bottom navigation indicators

## 🌙 Dark Mode Implementation

### Theme System
- **Bootstrap Native**: Uses Bootstrap 5's `data-bs-theme` attribute
- **System Detection**: Automatically detects OS theme preference
- **Persistence**: Saves user choice in localStorage
- **Smooth Transitions**: Animated theme switching

### Theme Features
- **Dynamic Colors**: All UI elements adapt automatically
- **Consistent Branding**: Maintains visual hierarchy in both themes
- **Accessibility**: Proper contrast ratios in both modes
- **Performance**: CSS-only implementation, no JavaScript color calculations

### Implementation Details
```typescript
// Theme Store (Pinia)
export const useThemeStore = defineStore('theme', () => {
  const isDarkMode = ref(false)

  const applyTheme = () => {
    const html = document.documentElement
    html.setAttribute('data-bs-theme', isDarkMode.value ? 'dark' : 'light')
  }

  const toggleDarkMode = () => {
    isDarkMode.value = !isDarkMode.value
    localStorage.setItem('dark-mode', isDarkMode.value.toString())
    applyTheme()
  }

  return { isDarkMode, toggleDarkMode, initializeTheme }
})
```

## 🔧 Function Analysis Capabilities

### Supported Function Types

#### Polynomial Functions
- **Linear**: `f(x) = mx + b`
- **Quadratic**: `f(x) = ax² + bx + c`
- **Cubic**: `f(x) = ax³ + bx² + cx + d`
- **Higher Degree**: Any polynomial degree

#### Transcendental Functions
- **Trigonometric**: `sin(x)`, `cos(x)`, `tan(x)`, `sec(x)`, `csc(x)`, `cot(x)`
- **Inverse Trigonometric**: `arcsin(x)`, `arccos(x)`, `arctan(x)`
- **Exponential**: `e^x`, `a^x`, `exp(x)`
- **Logarithmic**: `ln(x)`, `log(x)`, `log_a(x)`

#### Special Functions
- **Rational**: `f(x) = P(x)/Q(x)` where P, Q are polynomials
- **Radical**: `√x`, `∛x`, `x^(1/n)`
- **Absolute Value**: `|x|`, `|f(x)|`
- **Piecewise**: Functions defined on different intervals

### Analysis Results

#### Core Properties
- **Domain**: Set of all valid input values
- **Codomain**: Set of all possible output values
- **Image/Range**: Set of actual output values
- **Restrictions**: Domain limitations and explanations

#### Advanced Analysis
- **Critical Points**: Zeros, roots, and x-intercepts
- **Function Classification**:
  - Injective (one-to-one)
  - Surjective (onto)
  - Bijective (one-to-one correspondence)
- **Coefficients**: Detailed breakdown for polynomial functions
- **Intervals**: Sign analysis and behavior intervals

#### Mathematical Notation
- **Proper Formatting**: Uses mathematical symbols (∞, ℝ, ∈, ∪, ∩)
- **Interval Notation**: `[a, b]`, `(a, b)`, `(-∞, ∞)`
- **Set Notation**: `{x ∈ ℝ : condition}`

## 🎨 UI Components Deep Dive

### NavigationHeader
- **Responsive Navbar**: Bootstrap 5 navbar with collapse functionality
- **Theme Toggle**: Sun/moon icon with smooth transitions
- **Dropdown Menus**: Settings and information panels
- **Brand Logo**: Mathematical emoji with gradient background

### FunctionInput
- **Enhanced Form**: Large input fields with mathematical symbols
- **Real-time Validation**: Instant feedback on invalid expressions
- **Placeholder Examples**: Helpful input suggestions
- **Domain Input**: Optional domain specification
- **Action Buttons**: Primary analyze and secondary clear actions

### QuickExamples
- **Interactive Grid**: Responsive button grid (2-4 columns)
- **Hover Effects**: Smooth animations and visual feedback
- **Mathematical Notation**: Proper superscripts and symbols
- **Touch Friendly**: Optimized for mobile interactions

### AnalysisResults
- **Card-based Layout**: Organized information in distinct cards
- **Color Coding**: Different colors for different analysis types
- **Progressive Disclosure**: Expandable sections for detailed information
- **Mathematical Formatting**: Proper notation and symbols
- **Responsive Cards**: Adaptive layout for all screen sizes

### AnalysisSkeleton
- **Loading States**: Shimmer animations during analysis
- **Realistic Placeholders**: Mimic actual content structure
- **Progress Indicators**: Visual feedback during processing
- **Smooth Transitions**: Fade in/out animations

## 🔄 State Management with Pinia

### Store Architecture
```typescript
// Theme Store
interface ThemeState {
  isDarkMode: boolean
}

// Function Store (if implemented)
interface FunctionState {
  currentAnalysis: FunctionAnalysis | null
  isAnalyzing: boolean
  error: string | null
}
```

### Benefits of Pinia
- **Type Safety**: Full TypeScript support
- **DevTools**: Excellent debugging capabilities
- **Persistence**: Automatic state persistence
- **Composition**: Works perfectly with Vue 3 Composition API

## 🚀 Deployment

### Build Process
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Production build
npm run build

# Preview build
npm run preview
```

### Deployment Targets
- **Vercel**: Optimal for Vue/Vite applications
- **Netlify**: Easy static site deployment
- **GitHub Pages**: Free hosting for public repositories
- **AWS S3 + CloudFront**: Scalable cloud hosting

## 📈 Performance Optimizations

### Bundle Optimization
- **Tree Shaking**: Automatic dead code elimination
- **Code Splitting**: Lazy loading of routes
- **Asset Optimization**: Image and CSS minification

### Runtime Performance
- **Vue 3 Composition API**: Better performance and tree-shaking
- **Reactive State**: Minimal re-renders with fine-grained reactivity
- **Bootstrap CSS**: Utility-first CSS for smaller bundle size

### Loading Performance
- **Skeleton Screens**: Perceived performance improvement
- **Progressive Loading**: Load critical content first
- **Caching**: Browser caching of static assets

## 🛡️ Security Considerations

### Input Validation
- **Mathematical Expression Parsing**: Safe evaluation with MathJS
- **XSS Prevention**: Proper HTML escaping
- **Input Sanitization**: Clean user inputs

### Data Privacy
- **Local Storage**: Theme preferences stored locally only
- **No External APIs**: All computation done client-side
- **No User Tracking**: Privacy-focused implementation

## 🤝 Contributing

### Development Workflow
1. **Fork** the repository
2. **Clone** your fork
3. **Create** a feature branch
4. **Make** your changes following the established patterns
5. **Test** your changes
6. **Submit** a pull request

### Code Standards
- **TypeScript**: Strict mode enabled
- **ESLint**: Consistent code formatting
- **Vue Style Guide**: Following official Vue.js style guide
- **Clean Architecture**: Maintain layer separation

### Pull Request Guidelines
- **Clear Description**: Explain what and why
- **Small Changes**: Keep PRs focused and reviewable
- **Tests**: Include tests for new functionality
- **Documentation**: Update README if needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### MIT License Summary
- ✅ **Commercial Use**: Use for commercial projects
- ✅ **Modification**: Modify and distribute
- ✅ **Private Use**: Use for private projects
- ✅ **Distribution**: Share with others
- ❗ **Liability**: No warranty provided
- ❗ **Attribution**: Include original license

## 🙏 Acknowledgments

### Dependencies
- **[Vue.js](https://vuejs.org/)** - Progressive JavaScript framework
- **[TypeScript](https://www.typescriptlang.org/)** - Typed JavaScript
- **[Bootstrap](https://getbootstrap.com/)** - CSS framework
- **[Vite](https://vitejs.dev/)** - Build tool
- **[Pinia](https://pinia.vuejs.org/)** - State management
- **[MathJS](https://mathjs.org/)** - Mathematical computations

### Icons and Assets
- **[Bootstrap Icons](https://icons.getbootstrap.com/)** - Icon library
- **Mathematical Symbols**: Unicode mathematical operators

### Inspiration
- **Modern Web Design**: Contemporary UI/UX patterns
- **Educational Tools**: Focus on learning and accessibility
- **Clean Code**: Robert C. Martin's Clean Architecture principles

## 📞 Support

### Getting Help
- **Issues**: [Report bugs and request features](https://github.com/yourusername/mathematical-function-analyzer/issues)
- **Discussions**: [Community discussions and questions](https://github.com/yourusername/mathematical-function-analyzer/discussions)
- **Documentation**: This README and inline code comments

---

**⭐ Star this repository** if you find it useful!

**🔗 Live Demo**: [Add your deployment URL here]
**📚 Documentation**: [Add documentation URL here]
**🐛 Report Issues**: [GitHub Issues](https://github.com/yourusername/mathematical-function-analyzer/issues)

---

*Built with ❤️ using Vue 3, TypeScript, and Clean Architecture principles.*
