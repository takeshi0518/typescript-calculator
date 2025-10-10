import './style.css';
import { CalculatorLayout } from './calculatorLayout';
import { Calculator } from './calculator';
import { CalculatorUI } from './calculatorUI';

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
new CalculatorUI(calculator);
