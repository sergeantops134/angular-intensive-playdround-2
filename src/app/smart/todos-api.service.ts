import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodosApiService {
  private readonly token = 'asd123';
  private readonly http = inject(HttpClient);

  public getTodos(): Observable<unknown[]> {
    return this.http.get<unknown[]>(`https://jsonplaceholder.typicode.com/todos`);
  }
}
