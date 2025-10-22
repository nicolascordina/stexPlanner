import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header>
      <div class="container">
        <h1>STEX Planner</h1>
        <nav>
          <a routerLink="/teachers">Professeurs</a>
          <a routerLink="/teachers/unavailability">Indisponibilités</a>
          <a routerLink="/lessons">Leçons</a>
        </nav>
      </div>
    </header>
    <div class="container">
      <router-outlet />
    </div>
  `
})
export class AppComponent {}
