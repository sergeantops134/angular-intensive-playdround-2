import { Directive, inject, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appRandomlyShow]'
})
export class RandomlyShow implements OnChanges {
  @Input() public customTemplate!: TemplateRef<any>;

  @Input() public set forceCondition(condition: boolean) {
    this.condition = condition;
    this.render();
  };

  public condition = Math.random() > 0.5;
  private readonly viewContainerRef: ViewContainerRef = inject(ViewContainerRef);
  private readonly templateRef: TemplateRef<any> = inject(TemplateRef);

  constructor() {
    this.viewContainerRef.createEmbeddedView(this.customTemplate);

    this.render();

    setInterval(() => {
      this.condition = Math.random() > 0.5
      this.render();
    }, 1000);
  }

  ngOnChanges(changes: SimpleChanges): void {
        // throw new Error("Method not implemented.");
  }

  private render(): void {
    this.condition
      ? this.viewContainerRef.createEmbeddedView(this.templateRef)
      : this.viewContainerRef.clear();
  }
}
