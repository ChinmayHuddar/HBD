import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BackgroundMusicService } from './background-music.service';
import { FRIENDSHIP_SHOWS } from './show-catalog';
import { MemoryShow, ShowEpisode } from './show-types';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene friends-show-scene">
      <ng-container *ngIf="currentShow as current">
      <ng-container *ngIf="watchingEpisode; else seriesPage">
        <section class="friends-watch" aria-labelledby="friends-watch-title">
          <button class="friends-back" type="button" (click)="closeEpisode()">
            <span aria-hidden="true">←</span> ALL EPISODES
          </button>
          <figure class="friends-watch-photo" [class.friends-watch-photo-portrait]="current.id === 'big-boss'">
            <video *ngIf="selectedEpisode.video" #episodeVideo class="friends-watch-video"
              [class.friends-video-rotated]="videoNeedsRotation"
              [src]="selectedEpisode.video" [muted]="videoMuted" [attr.aria-label]="selectedEpisode.title"
              autoplay playsinline preload="metadata"
              (loadedmetadata)="syncVideoDuration($event)"
              (timeupdate)="syncVideoTime($event)"
              (play)="onVideoPlay()"
              (pause)="onVideoPause()"
              (error)="onVideoError()"
              (ended)="onVideoEnded()"></video>
            <img *ngIf="selectedEpisode.image" [src]="selectedEpisode.image" [alt]="selectedEpisode.title" />
          </figure>
          <div *ngIf="selectedEpisode.video" class="friends-video-controls">
            <div class="friends-video-actions">
              <button class="friends-video-action" type="button"
                [attr.aria-label]="videoPaused ? 'Play video' : 'Pause video'"
                (click)="toggleVideoPlayback()">
                {{ videoPaused ? 'PLAY' : 'PAUSE' }}
              </button>
              <button class="friends-video-action" type="button"
                [attr.aria-label]="videoMuted ? 'Unmute video audio' : 'Mute video audio'"
                (click)="videoMuted = !videoMuted">
                {{ videoMuted ? 'UNMUTE VIDEO' : 'MUTE VIDEO' }}
              </button>
            </div>
            <label class="friends-video-seek">
              <span class="friends-video-time">{{ formatTime(videoCurrentTime) }}</span>
              <input type="range" min="0" [max]="videoDuration" step="0.1"
                [value]="videoCurrentTime" [disabled]="videoDuration === 0"
                [attr.aria-label]="'Seek ' + selectedEpisode.title"
                (input)="seekVideo($event)" />
              <span class="friends-video-time">{{ formatTime(videoDuration) }}</span>
            </label>
            <p *ngIf="videoError" class="friends-video-error" role="alert">{{ videoError }}</p>
          </div>
          <div class="friends-watch-copy">
            <p class="friends-watch-meta">
              {{ current.title | uppercase }} · SEASON 01 · EPISODE {{ selectedEpisode.number | number:'2.0' }}
              OF {{ current.episodes.length }}
            </p>
            <h1 id="friends-watch-title">{{ selectedEpisode.title }}</h1>
            <p>{{ selectedEpisode.description }}</p>
            <div class="friends-watch-actions">
              <button *ngIf="selectedEpisode.number < current.episodes.length" class="button button-bright"
                type="button" (click)="playNextEpisode()">
                NEXT EPISODE <span aria-hidden="true">→</span>
              </button>
              <a *ngIf="selectedEpisode.number === current.episodes.length" class="button button-bright"
                routerLink="/shows">
                BACK TO ALL SHOWS <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </ng-container>

      <ng-template #seriesPage>
        <div class="friends-series">
          <a class="friends-back friends-shows-back" routerLink="/shows">
            <span aria-hidden="true">←</span> ALL SHOWS
          </a>
          <header class="friends-hero">
            <div *ngIf="selectedEpisode.video" class="friends-hero-video-frame" aria-hidden="true">
              <video class="friends-hero-image friends-hero-video"
                [src]="selectedEpisode.video" [muted]="true" autoplay loop playsinline preload="metadata"
                (loadedmetadata)="syncVideoOrientation($event, selectedEpisode.videoRotation)"></video>
            </div>
            <img *ngIf="selectedEpisode.image" class="friends-hero-image" [src]="selectedEpisode.image" alt="" />
            <span class="friends-hero-shade" aria-hidden="true"></span>
            <div class="friends-hero-copy">
              <p class="friends-original">A SOUKHYA ORIGINAL SERIES</p>
              <h1 class="friends-title" [class.friends-title-long]="current.id === 'better-call-chinmay'">
                {{ current.title }}
              </h1>
              <p class="friends-series-meta">
                SEASON 01 <span>•</span> {{ current.episodes.length }} EPISODES <span>•</span> {{ current.subtitle }}
              </p>
              <p class="friends-logline">{{ current.description }}</p>
              <div class="friends-featured" aria-live="polite">
                <p>NOW FEATURED · EPISODE {{ selectedEpisode.number | number:'2.0' }}</p>
                <h2>{{ selectedEpisode.title }}</h2>
                <p>{{ selectedEpisode.description }}</p>
              </div>
              <div class="friends-hero-actions">
                <button class="button button-bright" type="button" (click)="openEpisode()">
                  <span aria-hidden="true">▶</span> PLAY EPISODE
                </button>
                <button class="button button-outline" type="button" (click)="scrollToEpisodes(episodeList)">
                  EPISODES <span aria-hidden="true">↓</span>
                </button>
              </div>
            </div>
          </header>

          <section class="friends-episodes" #episodeList aria-labelledby="friends-episodes-title">
            <div class="friends-episodes-heading">
              <div>
                <p class="friends-section-kicker">SEASON 01</p>
                <h2 id="friends-episodes-title">Episodes</h2>
              </div>
              <span>{{ current.episodes.length }} EPISODES · ONE FRIENDSHIP</span>
            </div>
            <div class="friends-episode-list">
              <article class="friends-episode-entry" *ngFor="let episode of current.episodes">
                <button class="friends-episode-card" type="button"
                  [class.friends-episode-selected]="selectedEpisode.id === episode.id"
                  [attr.aria-pressed]="selectedEpisode.id === episode.id"
                  [attr.aria-label]="'Play episode ' + episode.number + ': ' + episode.title"
                  (click)="selectEpisode(episode)">
                  <span class="friends-episode-thumbnail">
                    <video *ngIf="episode.video" [src]="episode.video" muted preload="metadata"
                      playsinline aria-hidden="true"
                      (loadedmetadata)="syncVideoOrientation($event, episode.videoRotation)"></video>
                    <img *ngIf="episode.image" [src]="episode.image" alt="" loading="lazy" />
                    <span class="friends-episode-number">{{ episode.number | number:'2.0' }}</span>
                    <span class="friends-episode-play" aria-hidden="true">▶</span>
                  </span>
                  <span class="friends-episode-content">
                    <span class="friends-episode-title-row">
                      <span class="friends-episode-title">{{ episode.title }}</span>
                      <span class="friends-episode-code">S01:E{{ episode.number | number:'2.0' }}</span>
                    </span>
                    <span class="friends-episode-description">{{ episode.description }}</span>
                  </span>
                </button>
              </article>
            </div>

            <blockquote class="camera-roll-note" *ngIf="current.id === 'friends'">
              <span>THE CAMERA ROLL TRUTH</span>
              <p>We’ve all got those “best” photos someone made us pose for. But our real memories live in the candid, blurry, gloriously bad photos and videos—the ones from our terrible low-quality camera, back when we had high-quality time together.</p>
              <cite>Terrible camera. High-quality time.</cite>
            </blockquote>
            <a class="button button-bright friends-birthday-link" routerLink="/shows">
              BACK TO ALL SHOWS <span aria-hidden="true">→</span>
            </a>
          </section>
        </div>
      </ng-template>
      </ng-container>
    </section>
  `,
})
export class FriendsShowPage implements OnDestroy {
  readonly shows = FRIENDSHIP_SHOWS;
  currentShow: MemoryShow = this.shows[0];
  selectedEpisode: ShowEpisode = this.currentShow.episodes[0];
  watchingEpisode = false;
  videoCurrentTime = 0;
  videoDuration = 0;
  videoPaused = true;
  videoMuted = false;
  videoError = '';
  videoNeedsRotation = false;
  readonly music = inject(BackgroundMusicService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  @ViewChild('episodeVideo') private episodeVideo?: ElementRef<HTMLVideoElement>;

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const currentShow = this.shows.find((show) => show.id === params.get('showId'));
      if (!currentShow) {
        void this.router.navigateByUrl('/shows', { replaceUrl: true });
        return;
      }

      this.music.resumeAfterVideo();
      this.currentShow = currentShow;
      this.selectedEpisode = currentShow.episodes[0];
      this.watchingEpisode = false;
      this.videoCurrentTime = 0;
      this.videoDuration = 0;
      this.videoPaused = true;
      this.videoMuted = false;
      this.videoError = '';
      this.videoNeedsRotation = false;
    });
  }

  selectEpisode(episode: ShowEpisode): void {
    this.selectedEpisode = episode;
    this.openEpisode();
  }

  openEpisode(): void {
    this.videoCurrentTime = 0;
    this.videoDuration = 0;
    this.videoPaused = true;
    this.videoMuted = false;
    this.videoError = '';
    this.videoNeedsRotation = false;
    this.watchingEpisode = true;
    if (this.selectedEpisode.video) {
      this.music.pauseForVideo();
    } else {
      this.music.resumeAfterVideo();
    }
  }

  playNextEpisode(): void {
    const nextEpisode = this.currentShow.episodes.find((episode) => episode.number === this.selectedEpisode.number + 1);
    if (nextEpisode) {
      this.selectEpisode(nextEpisode);
    }
  }

  closeEpisode(): void {
    this.watchingEpisode = false;
    this.videoCurrentTime = 0;
    this.videoDuration = 0;
    this.videoPaused = true;
    this.videoError = '';
    this.videoNeedsRotation = false;
    this.music.resumeAfterVideo();
  }

  toggleVideoPlayback(): void {
    const video = this.episodeVideo?.nativeElement;
    if (!video) {
      return;
    }

    if (video.paused) {
      if (video.ended) {
        video.currentTime = 0;
      }

      this.videoError = '';
      this.music.pauseForVideo();
      void video.play().catch(() => {
        this.videoError = 'This video could not be played in this browser.';
        this.music.resumeAfterVideo();
      });
    } else {
      video.pause();
    }
  }

  onVideoPlay(): void {
    this.videoPaused = false;
    this.videoError = '';
    this.music.pauseForVideo();
  }

  onVideoPause(): void {
    this.videoPaused = true;
  }

  onVideoError(): void {
    this.videoPaused = true;
    this.videoError = 'This video could not be played in this browser.';
    this.music.resumeAfterVideo();
  }

  syncVideoDuration(event: Event): void {
    const video = event.target;
    if (video instanceof HTMLVideoElement) {
      this.videoNeedsRotation = this.selectedEpisode.videoRotation === 90
        && video.videoWidth > video.videoHeight;
      if (Number.isFinite(video.duration)) {
        this.videoDuration = video.duration;
      }
    }
  }

  syncVideoOrientation(event: Event, rotation: ShowEpisode['videoRotation']): void {
    const video = event.target;
    if (video instanceof HTMLVideoElement) {
      video.classList.toggle('friends-video-rotated', rotation === 90 && video.videoWidth > video.videoHeight);
    }
  }

  syncVideoTime(event: Event): void {
    const video = event.target;
    if (video instanceof HTMLVideoElement) {
      this.videoCurrentTime = video.currentTime;
    }
  }

  seekVideo(event: Event): void {
    const slider = event.target;
    const video = this.episodeVideo?.nativeElement;
    if (slider instanceof HTMLInputElement && video && this.videoDuration > 0) {
      video.currentTime = Number(slider.value);
      this.videoCurrentTime = video.currentTime;
    }
  }

  formatTime(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return '0:00';
    }

    const totalSeconds = Math.floor(seconds);
    return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`;
  }

  onVideoEnded(): void {
    this.videoPaused = true;
    this.music.resumeAfterVideo();
  }

  scrollToEpisodes(episodeList: HTMLElement): void {
    episodeList.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  ngOnDestroy(): void {
    this.music.resumeAfterVideo();
  }
}
