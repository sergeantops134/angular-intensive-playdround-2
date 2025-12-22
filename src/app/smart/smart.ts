import { Component, HostListener, ViewChild } from '@angular/core';
import { Registration } from '../registration/registration/registration';
import { FormsModule } from '@angular/forms';
import { FormatTokenPipe } from './format-token-pipe';
import { DatePipe, JsonPipe, LowerCasePipe } from '@angular/common';

@Component({
  selector: 'app-smart',
  imports: [
    Registration,
    FormsModule,
    FormatTokenPipe,
    LowerCasePipe,
    JsonPipe,
    DatePipe
  ],
  templateUrl: './smart.html',
  styleUrl: './smart.scss',
})
export class Smart {
  @ViewChild(Registration) public registration: Registration | undefined;

  public token: string = 'asd123';
  public someObject = {
    someProperty: 'someValue'
  };
  public date = new Date();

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
