import { Component } from '@angular/core';
import { debounceTime, distinctUntilChanged, filter, Observable, of, switchMap, take } from 'rxjs';
import { AsyncPipe, JsonPipe, NgForOf } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CvaShowcase } from './cva-showcase/cva-showcase';
import { SignalShowcase } from '../../signal-showcase/signal-showcase';

@Component({
  selector: 'app-user-search',
  imports: [
    NgForOf,
    AsyncPipe,
    JsonPipe,
    ReactiveFormsModule,
    CvaShowcase,
    SignalShowcase,
  ],
  templateUrl: './user-search.html',
  styleUrl: './user-search.scss',
})
export class UserSearch {
  public searchControl: FormControl<string> = new FormControl('', {
    nonNullable: true,
    validators: [],
    asyncValidators: []
  });
  public emptyGroup: FormGroup<{ firstName: FormControl<string> }> = new FormGroup({
    firstName: new FormControl('', { nonNullable: true }),
  });
  public user$: Observable<{ id: number, name: string }[]> = this.searchControl.valueChanges
    .pipe(
      filter((query: string) => query.length > 2),
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((query: string) => of([
        { id: Math.floor(Math.random() * 100), name: 'John' + query },
        { id: Math.floor(Math.random() * 100), name: 'Jane' + query },
      ]))
    );

  public ngOnInit(): void {
    // this.searchControl = new FormControl();
    // this.user$ = this.searchControl.valueChanges.pipe();

    this.searchControl.valueChanges.pipe(take(3)).subscribe(console.log);
    console.log(this.emptyGroup.controls.firstName.status);
    this.emptyGroup.setValue({ firstName: 'John' });
    this.emptyGroup.patchValue({ firstName: 'John' });
    this.emptyGroup.markAsTouched();
    this.emptyGroup.updateValueAndValidity();
  }

  public updateValidation(): void {
    this.emptyGroup.controls.firstName.setValidators([Validators.required]);
    this.emptyGroup.controls.firstName.updateValueAndValidity();
  }

  public submit(): void {
    if (this.emptyGroup.invalid) {
      this.emptyGroup.markAllAsTouched();

      return;
    }

    // handling the data
  }
}
