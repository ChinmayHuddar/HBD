import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FRIENDSHIP_SHOWS } from './show-catalog';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene shows-library-scene">
      <header class="shows-library-heading">
        <p class="friends-original">SOUKHYA ORIGINALS · YOUR COLLECTION</p>
        <h1>Pick a <em>show.</em></h1>
        <p>Five little shows about us, told one photo or video at a time.</p>
      </header>
      <div class="shows-library-grid">
        <a class="shows-library-card" *ngFor="let show of shows" [routerLink]="['/shows', show.id]">
          <div class="shows-library-art">
            <video *ngIf="show.id === 'big-boss'" class="shows-library-cover-video"
              [src]="show.episodes[0].video" [muted]="true" autoplay loop playsinline preload="metadata"
              (loadedmetadata)="syncVideoOrientation($event, show.episodes[0].videoRotation)"
              [attr.aria-label]="show.title + ' cover video'"></video>
            <img *ngIf="show.id !== 'big-boss'" [src]="show.heroImage" [alt]="show.title + ' cover photo'" />
            <span class="shows-library-shade" aria-hidden="true"></span>
            <span class="shows-library-copy">
              <span class="shows-library-label">A SOUKHYA ORIGINAL SERIES</span>
              <span class="shows-library-title">{{ show.title }}</span>
              <span class="shows-library-meta">SEASON 01 · {{ show.episodes.length }} EPISODES</span>
            </span>
            <span class="shows-library-play" aria-hidden="true">▶</span>
          </div>
          <span class="shows-library-description">{{ show.description }}</span>
        </a>
      </div>
      <a class="button button-bright shows-library-next" routerLink="/birthday">
        CONTINUE TO THE BIRTHDAY <span aria-hidden="true">→</span>
      </a>
    </section>
  `,
})
export class ShowsCatalogPage {
  readonly shows = FRIENDSHIP_SHOWS;

  syncVideoOrientation(event: Event, rotation: 90 | undefined): void {
    const video = event.target;
    if (video instanceof HTMLVideoElement) {
      video.classList.toggle('friends-video-rotated', rotation === 90 && video.videoWidth > video.videoHeight);
    }
  }
}
