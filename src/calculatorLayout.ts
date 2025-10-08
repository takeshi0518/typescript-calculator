interface CalculatorLayoutConfig {
  selectors: {
    calculator: string;
    buttonsWrapper: string;
    horizontalWrapper: string;
    numbersGroup: string;
    operatorsGroup: string;
    numberButtons: string;
    operatorButtons: string;
    allButtons: string;
  };
  breakpoint?: number;
}

export class CalculatorLayout {
  private originalButtonsArray: Element[] = [];
  private readonly config: CalculatorLayoutConfig;
  private readonly BREAKPOINT: number;

  constructor(config: CalculatorLayoutConfig) {
    this.config = config;
    this.BREAKPOINT = config.breakpoint || 1200;
    this.init();
  }

  private init(): void {
    this.handleLayout();
    addEventListener('resize', () => this.handleLayout());
  }

  private createHorizontalLayout(): void {
    const calculator = document.querySelector(
      this.config.selectors.calculator
    ) as HTMLDivElement;
    const buttonsWrapper = document.querySelector(
      this.config.selectors.buttonsWrapper
    ) as HTMLDivElement;

    if (this.originalButtonsArray.length === 0) {
      this.originalButtonsArray = Array.from(
        buttonsWrapper.querySelectorAll(this.config.selectors.allButtons)
      );
    }

    const numberButtons = buttonsWrapper.querySelectorAll(
      this.config.selectors.numberButtons
    );
    const operatorButtons = buttonsWrapper.querySelectorAll(
      this.config.selectors.operatorButtons
    );

    const horizontalWrapper = document.createElement('div');
    horizontalWrapper.classList.add(
      this.config.selectors.horizontalWrapper.replace('.', '')
    );

    const numbersGroup = document.createElement('div');
    numbersGroup.classList.add(
      this.config.selectors.numbersGroup.replace('.', '')
    );

    const operatorsGroup = document.createElement('div');
    operatorsGroup.classList.add(
      this.config.selectors.operatorsGroup.replace('.', '')
    );

    numberButtons.forEach((btn) => numbersGroup.appendChild(btn));
    operatorButtons.forEach((btn) => operatorsGroup.appendChild(btn));

    horizontalWrapper.appendChild(numbersGroup);
    horizontalWrapper.appendChild(operatorsGroup);

    buttonsWrapper.style.display = 'none';
    calculator.appendChild(horizontalWrapper);
  }

  private restoreVerticalLayout(): void {
    const buttonsWrapper = document.querySelector(
      this.config.selectors.buttonsWrapper
    ) as HTMLDivElement;
    const horizontalWrapper = document.querySelector(
      this.config.selectors.horizontalWrapper
    ) as HTMLDivElement;

    if (!horizontalWrapper) return;

    this.originalButtonsArray.forEach((btn) => buttonsWrapper.appendChild(btn));

    horizontalWrapper.remove();
    buttonsWrapper.style.display = 'grid';
  }

  private handleLayout(): void {
    const isWideScreen = window.innerWidth >= this.BREAKPOINT;
    const horizontalExists =
      document.querySelector(this.config.selectors.horizontalWrapper) !== null;

    if (isWideScreen && !horizontalExists) {
      this.createHorizontalLayout();
    } else if (!isWideScreen && horizontalExists) {
      this.restoreVerticalLayout();
    }
  }
}
