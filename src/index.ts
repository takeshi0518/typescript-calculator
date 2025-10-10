import './style.css';
import { CalculatorLayout } from './calculatorLayout';
import { Calculator } from './calculator';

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
