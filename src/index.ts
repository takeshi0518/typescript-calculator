import './style.css';

let originalButtonsArray: Element[] = [];

function createHorizontalLayout(): void {
  const calculator = document.querySelector('.calculator') as HTMLDivElement;
  const buttonsWrapper = document.querySelector(
    '.buttons-wrapper'
  ) as HTMLDivElement;

  if (originalButtonsArray.length === 0) {
    originalButtonsArray = Array.from(buttonsWrapper.querySelectorAll('.btn'));
  }

  const numberButtons = buttonsWrapper.querySelectorAll('.btn-number');
  const operatorButtons = buttonsWrapper.querySelectorAll(
    '.btn-equal, .btn-operator, .btn-clear'
  );

  const horizontalWrapper = document.createElement('div');
  horizontalWrapper.classList.add('buttons-wrapper-horizontal');

  const numbersGroup = document.createElement('div');
  numbersGroup.classList.add('numbers-group');

  const operatorsGroup = document.createElement('div');
  operatorsGroup.classList.add('operators-group');

  numberButtons.forEach((btn) => numbersGroup.appendChild(btn));
  operatorButtons.forEach((btn) => operatorsGroup.appendChild(btn));

  horizontalWrapper.appendChild(numbersGroup);
  horizontalWrapper.appendChild(operatorsGroup);

  buttonsWrapper.style.display = 'none';
  calculator.appendChild(horizontalWrapper);
}

function restoreVerticalLayout(): void {
  const buttonsWrapper = document.querySelector(
    '.buttons-wrapper'
  ) as HTMLDivElement;
  const horizontalWrapper = document.querySelector(
    '.buttons-wrapper-horizontal'
  ) as HTMLDivElement;

  if (!horizontalWrapper) return;

  originalButtonsArray.forEach((btn) => buttonsWrapper.appendChild(btn));

  horizontalWrapper.remove();
  buttonsWrapper.style.display = 'grid';
}

function handleLayout(): void {
  const isWideScreen = window.innerWidth >= 1200;
  const horizontalExists =
    document.querySelector('.buttons-wrapper-horizontal') !== null;

  if (isWideScreen && !horizontalExists) {
    createHorizontalLayout();
  } else if (!isWideScreen && horizontalExists) {
    restoreVerticalLayout();
  }
}

addEventListener('resize', handleLayout);
addEventListener('DOMContentLoaded', handleLayout);
