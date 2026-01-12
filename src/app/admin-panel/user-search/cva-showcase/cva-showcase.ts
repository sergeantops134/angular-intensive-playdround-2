import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cva-showcase',
  imports: [
    ReactiveFormsModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CvaShowcase),
      multi: true
    }
  ],
  templateUrl: './cva-showcase.html',
  styleUrl: './cva-showcase.scss',
})
export class CvaShowcase implements ControlValueAccessor, OnInit {
  public onChange: (value: any) => void = () => {};
  public onTouched: () => void = () => {};

  public writeValue(obj: string): void {
    this.showcaseControl.setValue(obj);
  }
  public registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  public registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  public showcaseControl = new FormControl();

  public ngOnInit(): void {
    this.showcaseControl.valueChanges.subscribe(this.onChange);

    this.onChange('random value'); // just a showcase of the fact it may be called anywhere
  }
}
