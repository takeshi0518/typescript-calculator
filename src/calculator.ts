export class Calculator {
  private currentOperatorValue = '';
  private currentValue: string = '0';
  private previousValue: string = '';
  private operator: string | null = null;
  private shouldResetDisplay: boolean = false;
  private isAfterCalculation: boolean = false;

  inputNumber(num: string): void {
    if (this.isAfterCalculation) {
      this.currentOperatorValue = '';
      this.isAfterCalculation = false;
    }
    if (this.shouldResetDisplay) {
      this.currentValue = num;
      this.shouldResetDisplay = false;
    } else {
      this.currentValue =
        this.currentValue === '0' ? num : this.currentValue + num;
    }
  }

  inputOperator(op: string): void {
    if (this.operator !== null && !this.shouldResetDisplay) {
      this.calculate();
    }
    this.isAfterCalculation = false;
    this.previousValue = this.currentValue;
    this.operator = op;
    this.currentOperatorValue = op;
    this.shouldResetDisplay = true;
  }

  calculate(): void {
    if (this.operator === null) return;

    this.isAfterCalculation = true;
    this.currentOperatorValue = '=';
    const current = parseFloat(this.currentValue);
    const prev = parseFloat(this.previousValue);
    let result: number = 0;

    switch (this.operator) {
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
    this.operator = null;
    this.currentOperatorValue = '=';
    this.shouldResetDisplay = true;
  }

  clear(): void {
    this.currentValue = '0';
    this.previousValue = '';
    this.operator = null;
    this.currentOperatorValue = '';
    this.shouldResetDisplay = false;
  }

  getDisplayValue(): string {
    return this.currentValue;
  }
  getOperatorValue(): string {
    return this.currentOperatorValue;
  }
}
