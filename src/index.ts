import './style.css';
import { CalculatorLayout } from './calculatorLayout';

new CalculatorLayout({
  selectors: {
    calculator: '.calculator',
    buttonsWrapper: '.buttons-wrapper',
    horizontalWrapper: '.buttons-wrapper-horizontal',
    numbersGroup: '.numbers-group',
    operatorsGroup: '.operators-group',
    numberButtons: '.btn-number',
    operatorButtons: '.btn-equal, .btn-operator, .btn-clear',
    allButtons: '.btn',
  },
});

class Calculator {
  private currentValue: string = '0';
  private previousValue: string = '';
  private opelator: string | null = null;
  private shouldResetDisplay: boolean = false;

  inputNumber(num: string): void {
    if (this.shouldResetDisplay) {
      this.currentValue = num;
      this.shouldResetDisplay = false;
    } else {
      this.currentValue =
        this.currentValue === '0' ? num : this.currentValue + num;
    }
  }

  inputOperator(op: string): void {
    this.previousValue = this.currentValue;
    this.opelator = op;
    this.shouldResetDisplay = true;
  }

  calculate(): void {
    if (this.opelator === null) return;

    const current = parseFloat(this.currentValue);
    const prev = parseFloat(this.previousValue);
    let result: number = 0;

    switch (this.opelator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '✕':
        result = prev * current;
        break;
      case '÷':
        result = current === 0 ? 0 : prev / current;
        break;
      default:
        return;
    }

    this.currentValue = String(result);
    this.opelator = null;
    this.shouldResetDisplay = true;
  }

  clear(): void {
    this.currentValue = '0';
    this.currentValue = '';
    this.opelator = null;
    this.shouldResetDisplay = false;
  }

  getDisplayValue(): string {
    return this.currentValue;
  }
}

const calculator = new Calculator();

const display = document.querySelector('.display') as HTMLElement;

const allButtons: HTMLElement[] = Array.from(document.querySelectorAll('.btn'));
allButtons.forEach((btn: HTMLElement) => {
  btn.addEventListener('click', (e: MouseEvent) => {
    const target = e.currentTarget as HTMLElement;
    const value = target.dataset.value;

    if (!value) return;

    if (btn.classList.contains('btn-number')) {
      calculator.inputNumber(value);
      display.textContent = calculator.getDisplayValue();
    } else if (btn.classList.contains('btn-operator')) {
      calculator.inputOperator(value);
    } else if (btn.classList.contains('btn-equal')) {
      calculator.calculate();
      display.textContent = calculator.getDisplayValue();
    } else if (btn.classList.contains('btn-clear')) {
      calculator.clear();
      display.textContent = calculator.getDisplayValue();
    }
  });
});
