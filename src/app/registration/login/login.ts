import {
  Component,
  ElementRef,
  Inject,
  inject,
  InjectionToken,
  OnInit,
  Optional,
  Renderer2, Self,
  ViewChild
} from '@angular/core';
import {
  AsyncPipe,
  NgClass,
  NgForOf,
  NgIf,
  NgOptimizedImage,
  NgStyle,
  NgSwitch,
  NgSwitchCase,
  NgTemplateOutlet
} from '@angular/common';
import { RandomlyShow } from '../randomly-show';
import { HandleEvent } from '../handle-event';
import { bufferTime, filter, from, fromEvent, interval, map, Observable, of, switchMap, take, tap, timer } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Registration } from '../registration';

const token = new InjectionToken('My token');

@Component({
  selector: 'app-login',
  imports: [
    NgStyle,
    NgClass,
    NgOptimizedImage,
    NgTemplateOutlet,
    NgSwitchCase,
    NgSwitch,
    NgForOf,
    NgIf,
    RandomlyShow,
    HandleEvent,
    AsyncPipe
  ],
  providers: [
    Registration,
    // { // this is implicitly created provider
    //   provide: Registration,
    //   useClass: Registration
    // }
    {
      provide: token,
      useFactory: () => {
        const condition = Math.random() > 0.5;
        return condition ? Registration : HttpClient;
      }
    }
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  @ViewChild('logInButton') public logInButton!: ElementRef<HTMLButtonElement>;

    public conditionTrue = true;
    public conditionFalse = false;

    public conditionType = 'type1';

    public errors = [
      {
        message: 'Some error message',
        icon: 'error'
      },
      {
        message: 'Another error message',
        icon: 'warning'
      }
    ];

    public http = inject(HttpClient);
    public localRegistration = inject(Registration, { self: true });
    public globalRegistration = inject(Registration, { skipSelf: true });

    constructor(public renderer: Renderer2, @Self() @Optional() @Inject(token) public myDependency: unknown) {
    }

    public ngOnInit(): void {
      interval(100) // observable creation
        .pipe(
          take(3), // 3, 5, 12
          map(() => Math.floor(Math.random() * 42)), // building a pipe to interact with the stream
          switchMap((number) => this.http.get(`https://jsonplaceholder.typicode.com/todos/${number}`)),
        )
        .subscribe(result => console.log(result)); // creating a consumer for the stream

      fromEvent(this.logInButton.nativeElement, 'click')
        .pipe(
          map(event => event.currentTarget),
          bufferTime(1000),
          filter(events => events.length > 10),
          map(events => events.length),
          tap((length) => console.log(length))
        )
        .subscribe(event => {

        }// something complicated
        );
    }

    public getNUmber(): Observable<number> {
      // return new Observable(observer => {
      //   observer.next(42);
      //   observer.complete();
      // });

      return of(42).pipe(tap(console.log));

      // @ts-ignore
      return from([42, 42]);

      return from(Promise.resolve(42))
    }

    public trackByFn(index: number, item: any): any {
      return item.message + item.icon;
    }
}
