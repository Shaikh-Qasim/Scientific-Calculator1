# Scientific Calculator

## Overview

This is a scientific calculator web application built with Angular 20.3.0. The calculator provides basic arithmetic operations along with advanced scientific functions including trigonometric calculations, logarithms, square roots, and exponential operations. It features a modern, gradient-styled interface with a comprehensive button layout for mathematical computations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: Angular 20.3.0 with standalone components
- **Component Structure**: Single-component application (`App` component) using Angular's new standalone API
- **State Management**: Angular signals for reactive state management
- **Styling**: Component-scoped CSS with modern gradient design and grid layout
- **Build System**: Angular CLI with Vite bundler for fast development and optimized production builds

### Component Design
- **App Component**: Main calculator component containing all calculator logic and UI
- **Signal-based State**: Uses Angular signals for `display`, `equation`, and internal expression tracking
- **Event-driven Architecture**: Button clicks trigger methods that update calculator state
- **Responsive Layout**: CSS Grid layout for button arrangement with mobile-friendly design

### Calculator Logic
- **Expression Handling**: Maintains internal expression string separate from display
- **State Tracking**: Manages calculation states (waiting for operand, just calculated, etc.)
- **Scientific Functions**: Supports trigonometric functions (sin, cos, tan), logarithms (log, ln), square root, and power operations
- **Mathematical Constants**: Includes π (pi) and e (Euler's number) constants
- **Input Validation**: Prevents invalid operations like multiple decimal points

### Build Configuration
- **TypeScript Configuration**: Strict mode enabled with experimental decorators
- **Angular Compiler**: Strict templates and injection parameters enabled
- **Development Tools**: Hot reload, source maps, and debugging support
- **Testing Setup**: Jasmine and Karma configured for unit testing

## External Dependencies

### Core Framework Dependencies
- **@angular/core**: Core Angular framework (v20.3.0)
- **@angular/common**: Common Angular utilities and directives
- **@angular/platform-browser**: Browser-specific Angular platform
- **@angular/router**: Angular routing (configured but not used)
- **@angular/forms**: Angular forms module
- **rxjs**: Reactive Extensions for JavaScript (v7.8.0)
- **zone.js**: Zone.js for change detection (v0.15.0)
- **tslib**: TypeScript runtime library

### Development Dependencies
- **@angular/cli**: Angular Command Line Interface (v20.3.1)
- **@angular/build**: Angular build system
- **@angular/compiler-cli**: Angular template compiler
- **TypeScript**: TypeScript compiler (v5.9.2)
- **Jasmine**: Testing framework (v5.9.0)
- **Karma**: Test runner (v6.4.0)
- **Karma plugins**: Chrome launcher, coverage reporter, and HTML reporter

### Build Tools
- **Vite**: Fast build tool integrated with Angular
- **Prettier**: Code formatting with custom configuration for Angular templates
- **VS Code**: Editor configuration with Angular extension recommendations

No external APIs, databases, or third-party services are currently integrated. The application runs entirely in the browser with no backend requirements.