import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  HostListener,
  inject,
  OnInit,
  ViewChild
} from '@angular/core';
import { Registration } from '../registration/registration/registration';
import { FormsModule } from '@angular/forms';
import { FormatTokenPipe } from './format-token-pipe';
import { AsyncPipe, DatePipe, JsonPipe, LowerCasePipe, NgForOf, NgIf } from '@angular/common';
import { TodosApiService } from './todos-api.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, map, Observable, tap } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-smart',
  standalone: true,
  imports: [
    Registration,
    FormsModule,
    FormatTokenPipe,
    LowerCasePipe,
    JsonPipe,
    DatePipe,
    NgForOf,
    AsyncPipe,
    NgIf
  ],
  templateUrl: './smart.html',
  styleUrl: './smart.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Smart implements OnInit {
  @ViewChild(Registration) public registration: Registration | undefined;

  public todos: unknown[] = [];
  public randomNumber$: Observable<number> | null = null;
  public todos$: Observable<unknown[]> | null = null;

  public token: string = 'asd123';
  public someObject = {
    someProperty: 'someValue'
  };
  public date = new Date();

  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly todosApiService = inject(TodosApiService);
  private readonly activateRoute: ActivatedRoute = inject(ActivatedRoute);
  private readonly router: Router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    this.activateRoute.paramMap.subscribe(params => console.log(params.get('productId')));
    this.activateRoute.queryParams.subscribe(console.log);

    // just a demo, shouldn't happen in the onInit
    void this.router.navigate(['../', 'anotherProductId'], { relativeTo: this.activateRoute });

    console.log(this.activateRoute.snapshot.queryParams); // you are going to read filtering state from the example tight there

    this.todosApiService.getTodos()
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(todos => {
        this.todos = todos;
        this.cdr.markForCheck();
      });

    this.todos$ = this.todosApiService.getTodos()
      .pipe(
        tap(() => console.log('todos$ side effect')),
      );

    interval(1000)
      .pipe(
        map(() => Math.random()),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(randomNumber => {
        // this.globalService.setRandomNumber(randomNumber);
        // affects some child components (and these components are not triggering CD by themselves)
        this.cdr.detectChanges();
      });

    this.randomNumber$ = interval(1000)
      .pipe(
        map(() => Math.random())
      );
  }

  public onRegistrationSuccess(event?: MouseEvent): void {
    // this is just a heavy logic inside smart component
    this.registration?.register();
  }

  @HostListener('window:resize', ['$event.target.innerWidth', '$event.target.innerHeight'])
  public handleResize([innerWidth, innerHeight]: [number, number]): void {
    console.log(innerWidth, innerHeight);
    this.token = `${innerWidth}x${innerHeight}`;
  }

  get formattedToken(): string {
    return this.token.toUpperCase();
  }

  public formatToken(): void {
    this.token = this.token.toLowerCase();
  }
}
