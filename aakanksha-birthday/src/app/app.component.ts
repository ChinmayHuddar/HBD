import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `<main class="app-shell">
    <div class="floating-stars" aria-hidden="true"><span *ngFor="let star of stars">✦</span></div>
    <header class="topbar"><span class="tiny-brand">A LITTLE BIRTHDAY SURPRISE</span><span class="step-count">Aakanksha's day ✦</span></header>
    <router-outlet></router-outlet>
    <footer class="footer">Made for a wonderful friend ✦ Aakanksha</footer>
  </main>`,
})
export class AppComponent { stars=[1,2,3,4,5,6,7,8]; }
