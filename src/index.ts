import './style.css';

// let isHorizontalLayout = false;

// function createHorizontalLayout(): void {
//   const calculator = document.querySelector('.calculator') as HTMLDivElement;
//   const buttonsWrapper = document.querySelector(
//     '.buttons-wrapper'
//   ) as HTMLDivElement;

//   const numberButtons = document.querySelectorAll('.btn-number');
//   const operatorButtons = document.querySelectorAll(
//     '.btn-equal, .btn-operator, .btn-clear'
//   );

//   const horizontalWrapper = document.createElement('div');
//   horizontalWrapper.classList.add('buttons-wrapper-horizontal');

//   const numbersGroup = document.createElement('div');
//   numbersGroup.classList.add('numbers-group');

//   const operatorsGroup = document.createElement('div');
//   operatorsGroup.classList.add('operators-group');

//   numberButtons.forEach((btn) => numbersGroup.appendChild(btn));
//   operatorButtons.forEach((btn) => operatorsGroup.appendChild(btn));

//   horizontalWrapper.appendChild(numbersGroup);
//   horizontalWrapper.appendChild(operatorsGroup);

//   buttonsWrapper.style.display = 'none';
//   calculator.appendChild(horizontalWrapper);
// }

// function restoreVerticalLayout() {
//   const buttonsWrapper = document.querySelector(
//     '.buttons-wrapper'
//   ) as HTMLDivElement;
//   const horizontalWrapper = document.querySelector(
//     '.horizontalWrapper'
//   ) as HTMLDivElement;

//   const allButtons = horizontalWrapper.querySelectorAll('.btn');
//   allButtons.forEach((btn) => buttonsWrapper.appendChild(btn));

//   horizontalWrapper.remove();
//   buttonsWrapper.style.display = 'grid';
// }
