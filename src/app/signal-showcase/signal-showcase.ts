import { Component, computed, input, linkedSignal, OnInit, output, signal, viewChild } from '@angular/core';
import { interval, timer } from 'rxjs';

@Component({
  selector: 'app-signal-showcase',
  imports: [],
  templateUrl: './signal-showcase.html',
  styleUrl: './signal-showcase.scss',
})
export class SignalShowcase implements OnInit {
  public userParagraph = viewChild('userParagraph');
  public greetingClass = input.required<string>();
  public logOutClicked = output();

  public condition = signal(true);

  public user = signal({
    name: 'Andrew',
    age: 22
  });

  public users = computed(
    () => [
      this.user(),
      { name: 'John', age: 23 }
    ])

  public greeting = computed(() => {
    return `Hi, ${this.user().name}!`;
  });

  public formattedAge = computed(() => {
    return this.user().age.toString();
  });

  public internalGreetingClass = linkedSignal(() => {
    return this.greetingClass();
  });

  public ngOnInit(): void {

    this.user.update(v => v);
    timer(60000)
      .subscribe(() => {
        this.internalGreetingClass.set('red');
      });
  }

  public logOut(): void {
    console.log(this.user());
    console.log(this.formattedAge());
    this.logOutClicked.emit();
  }
}
