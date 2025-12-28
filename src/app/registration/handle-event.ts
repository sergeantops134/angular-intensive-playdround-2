import { Directive, ElementRef, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHandleEvent]'
})
export class HandleEvent implements OnChanges {
  @Input() public appHandleEvent!: string;
  @Output() public appHandleEventChange!: EventEmitter<string>;
  private readonly elementRef: ElementRef<HTMLElement> = inject(ElementRef);

  public handler: () => void = () => {
    this.appHandleEventChange.emit(this.appHandleEvent);
  };

  public ngOnChanges({ appHandleEvent: type }: SimpleChanges): void {
    if (type.previousValue === type.currentValue) {
      return;
    }

    this.elementRef.nativeElement.removeEventListener(type.previousValue, this.handler);

    this.elementRef.nativeElement.addEventListener(type.currentValue, this.handler);
  }
}
