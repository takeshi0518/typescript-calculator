import { Calculator } from './calculator';

export class CalculatorUI {
  private calculator: Calculator;
  private display: HTMLElement;
  private operatorDisplay: HTMLElement;

  constructor(calculator: Calculator) {
    this.calculator = calculator;
    this.display = document.querySelector('.display') as HTMLElement;
    this.operatorDisplay = document.querySelector(
      '.operator-display'
    ) as HTMLElement;
    this.init();
  }
  private init(): void {
    this.attachEventListners();
    this.updateDisplay();
  }

  private attachEventListners(): void {
    const allButtons: HTMLElement[] = Array.from(
      document.querySelectorAll('.btn')
    );
    allButtons.forEach((btn: HTMLElement) => {
      btn.addEventListener('click', (e: MouseEvent) => {
        this.handleButtonClick(e, btn);
      });
    });
  }

  private handleButtonClick(e: MouseEvent, btn: HTMLElement): void {
    const target = e.currentTarget as HTMLElement;
    const value = target.dataset.value;

    if (!value) return;

    if (btn.classList.contains('btn-number')) {
      this.calculator.inputNumber(value);
      this.updateOperatorDisplay();
      this.updateDisplay();
    } else if (btn.classList.contains('btn-operator')) {
      this.calculator.inputOperator(value);
      this.updateOperatorDisplay();
    } else if (btn.classList.contains('btn-equal')) {
      this.calculator.calculate();
      this.updateDisplay();
      this.updateOperatorDisplay();
    } else if (btn.classList.contains('btn-clear')) {
      this.calculator.clear();
      this.updateDisplay();
      this.updateOperatorDisplay();
    }
  }

  private updateDisplay(): void {
    this.display.textContent = this.calculator.getDisplayValue();
  }
  private updateOperatorDisplay(): void {
    this.operatorDisplay.textContent = this.calculator.getOperatorValue();
  }
}
