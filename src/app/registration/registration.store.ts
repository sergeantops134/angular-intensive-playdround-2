import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RegistrationStore {
  private userNameSubject: BehaviorSubject<any> = new BehaviorSubject({});
  // private token: BehaviorSubject<number> = new BehaviorSubject(0);

  public get userName$() {
    return this.userNameSubject.asObservable().pipe(map(state => state.name));
  }

  public get userName() {
    return this.userNameSubject.value.name;
  }

  public setUserName(name: string): void {
    this.userNameSubject.next({
      ...this.userNameSubject.value,
      name
    });
  }
}
