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
  // private previousValue: string = '';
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

  clear(): void {
    this.currentValue = '0';
    // this.currentValue = '';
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

    //ボタンの種類で処理を分岐
    if (btn.classList.contains('btn-number')) {
      calculator.inputNumber(value);
      display.textContent = calculator.getDisplayValue();
    } else if (btn.classList.contains('btn-operator')) {
    } else if (btn.classList.contains('btn-equal')) {
    } else if (btn.classList.contains('btn-clear')) {
      calculator.clear();
      display.textContent = calculator.getDisplayValue();
    }
  });
});
