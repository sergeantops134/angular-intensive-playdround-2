import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Registration } from './registration/registration/registration';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Registration, RouterLinkActive, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-intensive-2');

  private readonly router: Router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  public redirectUserToRegistration(): void {
    void this.router.navigate(['/registration'], { relativeTo: this.activatedRoute });
  }
}
