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

// const display = document.querySelector('.display');
// const allButtons = Array.from(document.querySelectorAll('.btn'));
