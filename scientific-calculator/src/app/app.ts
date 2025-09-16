import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  display = signal('0');
  equation = signal('');
  private expression = '';
  private justCalculated = false;
  private waitingForOperand = true;

  inputNumber(num: string) {
    if (this.justCalculated) {
      this.clear();
      this.justCalculated = false;
    }
    
    const currentDisplay = this.display();
    
    // Handle decimal point
    if (num === '.') {
      const parts = this.expression.split(/[+\-×÷]/);
      const lastPart = parts[parts.length - 1];
      if (lastPart.includes('.')) return; // Prevent multiple decimals
      
      if (this.waitingForOperand || currentDisplay === '0') {
        this.display.set('0.');
        this.expression = this.expression + '0.';
      } else {
        this.display.set(currentDisplay + '.');
        this.expression = this.expression + '.';
      }
    } else {
      // Handle regular numbers
      if (this.waitingForOperand || currentDisplay === '0') {
        this.display.set(num);
        if (this.waitingForOperand && this.expression.length > 0) {
          this.expression = this.expression + num;
        } else {
          this.expression = num;
        }
      } else {
        this.display.set(currentDisplay + num);
        this.expression = this.expression + num;
      }
    }
    
    this.waitingForOperand = false;
    this.updateEquation();
  }

  inputOperator(op: string) {
    if (this.justCalculated) {
      this.justCalculated = false;
      this.expression = this.display();
    }
    
    if (!this.waitingForOperand) {
      // If we're not waiting for an operand, calculate current result first
      this.calculateInternal();
    }
    
    this.expression = this.expression + ' ' + op + ' ';
    this.waitingForOperand = true;
    this.updateEquation();
  }

  inputFunction(func: string) {
    if (this.justCalculated) {
      this.clear();
      this.justCalculated = false;
    }
    
    // Handle opening parentheses and functions
    if (func === '(' || func.includes('(')) {
      if (this.waitingForOperand || this.display() === '0') {
        this.expression = this.expression + func;
        this.display.set(func);
      } else {
        this.expression = this.expression + ' × ' + func;
        this.display.set(func);
      }
      this.waitingForOperand = func.includes('(');
    } else if (func === ')') {
      this.expression = this.expression + func;
      this.display.set(this.expression);
      this.waitingForOperand = false;
    }
    
    this.updateEquation();
  }

  inputConstant(constant: string) {
    if (this.justCalculated) {
      this.clear();
      this.justCalculated = false;
    }
    
    let value = '';
    switch (constant) {
      case 'π':
        value = 'π';
        break;
      case 'e':
        value = 'e';
        break;
    }
    
    if (this.waitingForOperand || this.display() === '0') {
      this.display.set(value);
      this.expression = this.expression + value;
    } else {
      this.display.set(this.display() + ' × ' + value);
      this.expression = this.expression + ' × ' + value;
    }
    
    this.waitingForOperand = false;
    this.updateEquation();
  }

  clear() {
    this.display.set('0');
    this.equation.set('');
    this.expression = '';
    this.justCalculated = false;
    this.waitingForOperand = true;
  }

  backspace() {
    if (this.justCalculated) {
      this.clear();
      return;
    }
    
    if (this.expression.length > 0) {
      this.expression = this.expression.slice(0, -1);
      
      if (this.expression.length === 0) {
        this.display.set('0');
        this.waitingForOperand = true;
      } else {
        // Find the last number/operand to display
        const parts = this.expression.split(/\s*[+\-×÷]\s*/);
        const lastPart = parts[parts.length - 1];
        this.display.set(lastPart || '0');
      }
      
      this.updateEquation();
    }
  }

  calculate() {
    this.calculateInternal();
    this.justCalculated = true;
    this.equation.set('');
  }

  private calculateInternal() {
    try {
      if (!this.expression.trim()) return;
      
      let expression = this.expression;
      
      // Replace display symbols with JavaScript operators
      expression = expression.replace(/×/g, '*');
      expression = expression.replace(/÷/g, '/');
      expression = expression.replace(/π/g, Math.PI.toString());
      expression = expression.replace(/e/g, Math.E.toString());
      
      // Handle power operator
      expression = expression.replace(/\^/g, '**');
      
      // Handle scientific functions
      expression = this.replaceMathFunctions(expression);
      
      const result = this.evaluateExpression(expression);
      
      if (isNaN(result) || !isFinite(result)) {
        this.display.set('Error');
        this.expression = '';
      } else {
        const formattedResult = this.formatResult(result);
        this.display.set(formattedResult);
        this.expression = formattedResult;
      }
      
      this.waitingForOperand = true;
    } catch (error) {
      this.display.set('Error');
      this.expression = '';
      this.waitingForOperand = true;
    }
  }

  private replaceMathFunctions(expression: string): string {
    // Replace mathematical functions with JavaScript Math equivalents
    expression = expression.replace(/sin\(/g, 'Math.sin(');
    expression = expression.replace(/cos\(/g, 'Math.cos(');
    expression = expression.replace(/tan\(/g, 'Math.tan(');
    expression = expression.replace(/log\(/g, 'Math.log10(');
    expression = expression.replace(/ln\(/g, 'Math.log(');
    expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');
    
    return expression;
  }

  private evaluateExpression(expression: string): number {
    // Simple expression evaluator using Function constructor
    // Note: In production, you'd want to use a proper math expression parser
    try {
      return Function(`"use strict"; return (${expression})`)();
    } catch {
      throw new Error('Invalid expression');
    }
  }

  private formatResult(result: number): string {
    // Format result to avoid floating point precision issues
    if (Math.abs(result) < 1e-10) return '0';
    if (Math.abs(result) > 1e15 || Math.abs(result) < 1e-6) {
      return result.toExponential(6);
    }
    return parseFloat(result.toPrecision(12)).toString();
  }

  private updateEquation() {
    // Update the equation display for better user experience
    this.equation.set(this.expression);
  }
}