import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { BackgroundMusicService } from './background-music.service';
import { SoukhyaState } from './soukhya-state.service';

const stepByRoute: Record<string, number> = {
  welcome: 1,
  loading: 2,
  wrapped: 2,
  shows: 3,
  birthday: 4,
  cake: 5,
  roses: 6,
  keepsakes: 7,
  letter: 8,
  ending: 9,
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  template: `
    <main class="site-shell">
      <div class="grain" aria-hidden="true"></div>
      <header class="topbar">
        <a class="brand" routerLink="/welcome" aria-label="Soukhya's birthday story home">
          <span class="brand-mark">S</span>
          <span>SOUKHYA ORIGINALS</span>
        </a>
        <a *ngIf="state.unlocked && currentStep >= 4" class="shows-shortcut" routerLink="/shows">
          VIEW ALL SHOWS <span aria-hidden="true">→</span>
        </a>
        <aside class="music-control" *ngIf="state.unlocked">
          <button class="music-mute" type="button" [attr.aria-pressed]="music.muted"
            [attr.aria-label]="music.muted ? 'Unmute background music' : 'Mute background music'"
            (click)="music.toggleMute()">
            <span class="music-note" aria-hidden="true">♫</span>
            <span>{{ music.muted ? 'UNMUTE MUSIC' : 'MUTE MUSIC' }}</span>
          </button>
          <p class="music-error" *ngIf="music.error" role="alert">{{ music.error }}</p>
        </aside>
        <span class="step-count">A STORY IN NINE MOMENTS <b>{{ currentStep }}/9</b></span>
      </header>
      <div class="progress-track" aria-hidden="true">
        <span [style.width.%]="currentStep / 9 * 100"></span>
      </div>
      <router-outlet></router-outlet>
      <audio #backgroundMusic preload="none" loop aria-hidden="true">
        <source src="private-media/background-music-licensed.mp3" type="audio/mpeg" />
      </audio>
      <footer class="site-footer">
        <span>AN ORIGINAL STORY FOR SOUKHYA</span>
        <span>Some friendships stay, even when life gets loud. <b>✳</b></span>
      </footer>
    </main>
  `,
})
export class AppComponent implements AfterViewInit {
  currentStep = 1;
  readonly state = inject(SoukhyaState);
  readonly music = inject(BackgroundMusicService);
  private readonly router = inject(Router);
  @ViewChild('backgroundMusic', { static: true }) private backgroundAudio!: ElementRef<HTMLAudioElement>;

  constructor() {
    this.updateStep(this.router.url);
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.updateStep(event.urlAfterRedirects));
  }

  ngAfterViewInit(): void {
    this.music.attach(this.backgroundAudio.nativeElement);
  }

  private updateStep(url: string): void {
    const segments = url.split(/[?#]/)[0].split('/').filter(Boolean);
    const route = segments[0] ?? 'welcome';
    this.currentStep = stepByRoute[route] ?? 1;
  }
}
