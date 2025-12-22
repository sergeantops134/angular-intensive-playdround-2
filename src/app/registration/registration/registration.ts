import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild
} from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-registration',
  imports: [],
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class Registration implements OnInit {
  @ViewChild('registrationDescription') public registrationDescription: ElementRef<HTMLParagraphElement> | undefined;

  @Input() public registrationToken: string = '';
  // @Input() public registrationHandler: () => void = () => {}; possible, yet it is wrong.
  @Output() public registrationCompleted = new EventEmitter<void>();

  public form!: FormGroup;

  // constructor(private readonly router: Router) { } This is not relevant any more, please use better alternative that we will cover in Lesson about DI

  public ngOnInit(): void {
    this.form = new FormGroup({});
  }

  public register(): void {
    console.log(this.registrationDescription?.nativeElement.innerText);
    this.registrationCompleted.emit();
    // this.registrationHandler();
  }
}
