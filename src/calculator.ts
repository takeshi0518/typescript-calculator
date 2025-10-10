export class Calculator {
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
