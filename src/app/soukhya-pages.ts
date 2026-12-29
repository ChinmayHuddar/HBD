import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { interval, Subscription, take } from 'rxjs';
import { BackgroundMusicService } from './background-music.service';
import { SoukhyaState, StoryChapter } from './soukhya-state.service';

@Component({
  selector: 'app-confetti-burst',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="confetti-burst" aria-hidden="true">
      <span *ngFor="let piece of pieces; let i = index"
        [style.animationDelay.ms]="(i % 16) * 18"
        [style.backgroundColor]="colors[i % colors.length]"></span>
    </div>
  `,
})
export class ConfettiBurstComponent {
  readonly pieces = Array.from({ length: 88 }, (_, index) => index);
  readonly colors = ['#ad263b', '#d65b63', '#efb1a6', '#d9aa6a', '#f4d8a5', '#8eaa7a', '#fffaf1'];
}

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="scene unlock-scene">
      <p class="kicker"><span class="kicker-dot"></span> A LITTLE SURPRISE, SEALED WITH LOVE</p>
      <div class="mail-art" aria-hidden="true">
        <div class="mail-envelope">
          <span class="mail-letter"></span>
          <span class="mail-fold"></span>
          <span class="mail-flap"></span>
          <span class="mail-seal">♥</span>
        </div>
        <span class="mail-sparkle">✦</span>
      </div>
      <h1>Some stories<br />start with a <em>secret.</em></h1>
      <p class="intro">There’s a birthday present waiting for you.<br />Enter the passcode to open it.</p>
      <div class="passcode-card">
        <label for="passcode">A small clue</label>
        <p class="hint">It’s the year this good soul was born.</p>
        <div class="passcode-row">
          <input #passcode id="passcode" type="password" inputmode="numeric" autocomplete="off" maxlength="4"
            placeholder="YEAR" aria-label="Four digit passcode" (keydown.enter)="open(passcode.value)" />
          <button type="button" class="button button-bright" (click)="open(passcode.value)">
            UNLOCK <span aria-hidden="true">↗</span>
          </button>
        </div>
        <p class="error-message" *ngIf="state.unlockError" role="alert">{{ state.unlockError }}</p>
      </div>
      <p class="tiny-note">Psst… this one is made just for you, Soukhya.</p>
    </section>
  `,
})
export class UnlockPage {
  readonly state = inject(SoukhyaState);
  private readonly music = inject(BackgroundMusicService);
  private readonly router = inject(Router);

  open(passcode: string): void {
    if (this.state.unlock(passcode)) {
      this.music.startMuted();
      void this.router.navigateByUrl('/loading');
    }
  }
}

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="loading-scene" role="status" aria-live="polite">
      <video class="loading-video" autoplay muted [muted]="true" playsinline preload="auto"
        aria-hidden="true"
        (ended)="continueToStory()"
        (error)="videoFailed = true">
        <source src="private-media/soukhya-intro-licensed.mp4" type="video/mp4" />
      </video>
      <div class="loading-shade" aria-hidden="true"></div>
      <div class="loading-content">
        <p class="loading-brand">SOUKHYA ORIGINAL</p>
        <h1>The lights are down.<br /><em>Your story is next.</em></h1>
        <p class="loading-caption" *ngIf="videoFailed" role="alert">
          The intro video could not be loaded. Check public/private-media/soukhya-intro-licensed.mp4.
        </p>
        <button class="loading-skip" type="button" (click)="continueToStory()">
          SKIP INTRO <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  `,
})
export class LoadingPage {
  private readonly router = inject(Router);
  private readonly music = inject(BackgroundMusicService);
  videoFailed = false;
  private continued = false;

  continueToStory(): void {
    if (this.continued) {
      return;
    }

    this.continued = true;
    this.music.beginAfterIntro();
    void this.router.navigateByUrl('/wrapped');
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene wrapped-scene">
      <p class="kicker"><span class="kicker-dot"></span> YOUR FRIENDSHIP, ON REPEAT</p>
      <div class="wrapped-heading">
        <div class="disc" aria-hidden="true"><span>S</span></div>
        <p class="disc-label">SIDE A · THE SOUKHYA YEARS</p>
      </div>
      <h1>Your friendship<br /><em>wrapped.</em></h1>
      <p class="intro">A tiny rewind through a story that’s been playing for seven years.</p>
      <div class="stat-grid">
        <article class="stat-card stat-cream">
          <span class="stat-number">07</span>
          <span class="stat-label">YEARS IN EACH<br />OTHER’S ORBIT</span>
          <span class="stat-icon">♥</span>
        </article>
        <article class="stat-card stat-blush">
          <span class="stat-number stat-words">COLLEGE<br />TO NOW</span>
          <span class="stat-label">THE STORY SO FAR</span>
          <span class="stat-icon">♡</span>
        </article>
        <article class="stat-card stat-rose">
          <span class="stat-number stat-words">FOUND<br />OUR WAY</span>
          <span class="stat-label">A REAL COMEBACK</span>
          <span class="stat-icon">♥</span>
        </article>
      </div>
      <p class="wrapped-caption">Not a scorecard. Just a little reminder of what we’ve made it through—and what still matters.</p>
      <a class="button button-bright" routerLink="/shows">WATCH THE SHOWS <span aria-hidden="true">→</span></a>
    </section>
  `,
})
export class WrappedPage {}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene trailer-scene">
      <p class="kicker"><span class="kicker-dot"></span> A SOUKHYA ORIGINAL · SEASON 01</p>
      <div class="stream-hero">
        <div class="stream-copy">
          <p class="stream-label"><span>♥</span> SOUKHYA ORIGINAL</p>
          <p class="stream-tagline">ONE FRIENDSHIP. SEVEN YEARS. STILL UNWRITTEN.</p>
          <h1>Still us.<br /><em>A story worth rewinding.</em></h1>
          <p class="stream-description">College days, a hard chapter, a way back—and the friendship that keeps finding its place in the story.</p>
          <a class="button button-bright" routerLink="/story/college">
            START SEASON ONE <span aria-hidden="true">→</span>
          </a>
        </div>
        <div class="stream-poster" aria-hidden="true">
          <span class="poster-orbit poster-orbit-one"></span>
          <span class="poster-orbit poster-orbit-two"></span>
          <span class="poster-heart">♥</span>
          <span class="poster-caption">A FRIENDSHIP<br />IN FIVE CHAPTERS</span>
          <span class="poster-season">S · 01</span>
        </div>
      </div>

      <section class="trailer-player" aria-label="Interactive friendship trailer">
        <div class="player-heading">
          <div>
            <p class="player-overline">OFFICIAL FRIENDSHIP TRAILER</p>
            <h2>Previously, in our story…</h2>
          </div>
          <span class="player-episode">S01 · E0{{ selectedIndex + 1 }}</span>
        </div>
        <div class="player-screen" [ngClass]="'film-' + activeChapter.id" [class.player-playing]="isPlaying">
          <span class="screen-grain" aria-hidden="true"></span>
          <span class="screen-chapter">{{ activeChapter.chapter }}</span>
          <span class="screen-heart" aria-hidden="true">♥</span>
          <div class="screen-copy" aria-live="polite">
            <h3>{{ activeChapter.title }}</h3>
            <p>{{ activeChapter.caption }}</p>
          </div>
          <div class="screen-controls">
            <button class="screen-control" (click)="togglePreview()">
              <span aria-hidden="true">{{ isPlaying ? 'Ⅱ' : '▶' }}</span>
              {{ isPlaying ? 'PAUSE PREVIEW' : 'PLAY PREVIEW' }}
            </button>
            <button class="screen-next" (click)="nextChapter()">NEXT SCENE <span aria-hidden="true">→</span></button>
          </div>
          <div class="player-progress" role="progressbar" [attr.aria-valuenow]="selectedIndex + 1"
            aria-valuemin="1" aria-valuemax="5" [attr.aria-label]="'Trailer scene ' + (selectedIndex + 1) + ' of 5'">
            <span *ngFor="let chapter of state.chapters; let i = index" [class.progress-seen]="i <= selectedIndex"
              [class.progress-current]="i === selectedIndex && isPlaying"></span>
          </div>
        </div>

        <div class="episode-heading">
          <h3>Episodes</h3>
          <span>5 CHAPTERS · 1 FRIENDSHIP</span>
        </div>
        <div class="episode-row">
          <button class="episode-card" *ngFor="let chapter of state.chapters; let i = index"
            [class.episode-selected]="i === selectedIndex"
            [attr.aria-pressed]="i === selectedIndex" (click)="selectChapter(i)">
            <span class="episode-poster" [ngClass]="'poster-' + chapter.id">
              <span>S01:E0{{ i + 1 }}</span>
              <b>{{ chapter.title }}</b>
            </span>
            <span class="episode-name">{{ chapter.chapter.split('·')[1] }}</span>
          </button>
        </div>
      </section>
    </section>
  `,
})
export class TrailerPage {
  readonly state = inject(SoukhyaState);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private playback: Subscription | undefined;
  selectedIndex = 0;
  activeChapter: StoryChapter = this.state.chapters[0];
  isPlaying = false;

  togglePreview(): void {
    if (this.isPlaying) {
      this.stopPreview();
      return;
    }

    this.stopPreview();
    this.selectChapter(0);
    this.isPlaying = true;
    this.playback = interval(2800)
      .pipe(take(5), takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          const nextChapter = this.state.chapters[this.selectedIndex + 1];
          if (nextChapter) {
            this.selectedIndex += 1;
            this.activeChapter = nextChapter;
            this.changeDetector.markForCheck();
          }
        },
        complete: () => {
          this.playback = undefined;
          this.isPlaying = false;
          this.changeDetector.markForCheck();
        },
      });
  }

  selectChapter(index: number): void {
    const chapter = this.state.chapters[index];
    if (!chapter) {
      return;
    }

    this.stopPreview();
    this.selectedIndex = index;
    this.activeChapter = chapter;
  }

  nextChapter(): void {
    this.selectChapter((this.selectedIndex + 1) % this.state.chapters.length);
  }

  private stopPreview(): void {
    this.playback?.unsubscribe();
    this.playback = undefined;
    this.isPlaying = false;
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <ng-container *ngIf="chapter as current">
      <section class="scene story-scene">
        <div class="story-layout" [ngClass]="'chapter-' + current.id">
          <p class="kicker"><span class="kicker-dot"></span> OUR STORY · CHAPTER 0{{ chapterIndex + 1 }} OF 05</p>
          <div class="story-grid">
            <div class="story-copy">
              <p class="story-overline">{{ current.chapter }}</p>
              <h1>{{ current.title }}</h1>
              <p class="story-caption">{{ current.caption }}</p>
              <blockquote class="story-reflection"><span aria-hidden="true">♥</span>{{ current.reflection }}</blockquote>
            </div>
            <figure class="story-photo-frame">
              <div class="story-photo" [class]="'story-photo art-' + current.id">
                <img *ngIf="current.photoUrl; else photoPlaceholder" [src]="current.photoUrl"
                  [alt]="current.photoName || current.title" />
                <ng-template #photoPlaceholder>
                  <span class="story-photo-number">0{{ chapterIndex + 1 }}</span>
                  <span class="story-photo-heart" aria-hidden="true">♥</span>
                  <span class="story-photo-hint">OUR PHOTO<br />GOES HERE</span>
                </ng-template>
              </div>
              <figcaption>{{ current.photoName || 'A place for one of our moments' }}</figcaption>
            </figure>
          </div>
          <div class="story-photo-tools">
            <label class="photo-pick" [for]="'photo-' + current.id">
              <span aria-hidden="true">＋</span>
              {{ current.photoName ? 'CHANGE THIS CHAPTER PHOTO' : 'ADD A PHOTO TO THIS CHAPTER' }}
              <input [id]="'photo-' + current.id" type="file" accept="image/*"
                (change)="onPhotoSelected(current.id, $event)" />
            </label>
            <button class="remove-photo" *ngIf="current.photoUrl" (click)="state.removePhoto(current.id)">
              REMOVE
            </button>
          </div>
          <blockquote class="camera-roll-note" *ngIf="chapterIndex === 0">
            <span>THE CAMERA ROLL TRUTH</span>
            <p>We’ve all got those “best” photos someone made us pose for. But our real memories live in the candid, blurry, gloriously bad photos and videos—the ones from our terrible low-quality camera, back when we had high-quality time together.</p>
            <cite>Terrible camera. High-quality time.</cite>
          </blockquote>
          <nav class="story-navigation" aria-label="Story chapters">
            <button class="story-previous" [disabled]="chapterIndex === 0" (click)="move(-1)">
              <span aria-hidden="true">←</span> PREVIOUS
            </button>
            <div class="story-dots" aria-label="Chapter progress">
              <span *ngFor="let item of state.chapters; let i = index" [class.active]="i === chapterIndex"></span>
            </div>
            <button *ngIf="chapterIndex < state.chapters.length - 1" class="story-next" (click)="move(1)">
              NEXT CHAPTER <span aria-hidden="true">→</span>
            </button>
            <a *ngIf="chapterIndex === state.chapters.length - 1" class="story-next" routerLink="/birthday">
              TO HER BIRTHDAY <span aria-hidden="true">→</span>
            </a>
          </nav>
          <p class="story-photo-note">Your selected photos stay in this browser preview. We can make them permanent in the site when you share the final set.</p>
        </div>
      </section>
    </ng-container>
  `,
})
export class StoryTourPage {
  readonly state = inject(SoukhyaState);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  chapter: StoryChapter | null = null;
  chapterIndex = 0;

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const chapterId = params.get('chapter');
      const chapterIndex = this.state.chapters.findIndex((item) => item.id === chapterId);
      if (chapterIndex < 0) {
        void this.router.navigateByUrl('/story/college', { replaceUrl: true });
        return;
      }

      this.chapterIndex = chapterIndex;
      this.chapter = this.state.chapters[chapterIndex];
    });
  }

  move(offset: number): void {
    const nextChapter = this.state.chapters[this.chapterIndex + offset];
    if (nextChapter) {
      void this.router.navigate(['/story', nextChapter.id]);
    }
  }

  onPhotoSelected(chapterId: string, event: Event): void {
    const input = event.currentTarget;
    if (input instanceof HTMLInputElement) {
      this.state.setPhoto(chapterId, input.files?.[0]);
      input.value = '';
    }
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene birthday-scene">
      <p class="kicker"><span class="kicker-dot"></span> A LITTLE PAUSE IN OUR STORY</p>
      <div class="birthday-hearts" aria-hidden="true"><span>♥</span><span>♡</span><span>♥</span></div>
      <p class="birthday-eyebrow">TRACK 04 · TODAY IS YOURS</p>
      <h1>Happy birthday,<br /><em>Soukhya!</em></h1>
      <p class="intro">After all those memories, today gets to be all about celebrating you: the person, the friend, and the good soul who made this story worth telling.</p>
      <div class="birthday-note-card">
        <span class="birthday-note-seal" aria-hidden="true">♥</span>
        <p class="birthday-note-label">A WISH FOR YOUR NEXT CHAPTER</p>
        <p>May this year bring you gentle days, loud laughter, good surprises, and people who make you feel as special as you are.</p>
      </div>
      <div class="birthday-gift-wrap">
        <button class="gift-box" [class.gift-open]="state.presentOpened"
          [attr.aria-expanded]="state.presentOpened"
          [attr.aria-label]="state.presentOpened ? 'Birthday present opened' : 'Open your birthday present'"
          (click)="openPresent()">
          <span class="gift-note" aria-hidden="true">A whole year<br />of lovely things<br /><b>just for you ♡</b></span>
          <span class="gift-body"><i class="gift-ribbon"></i><b>♥</b></span>
          <span class="gift-lid"><i class="gift-band"></i><i class="gift-bow"></i></span>
        </button>
        <p class="gift-instruction">{{ state.presentOpened ? 'A little joy, wrapped up for your next chapter.' : 'Tap the little parcel to unwrap one more surprise.' }}</p>
      </div>
      <a *ngIf="state.presentOpened" class="button button-bright" routerLink="/cake">
        ON TO THE CANDLE CELEBRATION <span aria-hidden="true">→</span>
      </a>
    </section>
  `,
})
export class BirthdayPage {
  readonly state = inject(SoukhyaState);

  openPresent(): void {
    this.state.presentOpened = true;
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene wishes-scene">
      <p class="kicker"><span class="kicker-dot"></span> TRACK 10 · SEVEN LITTLE WISHES</p>
      <h1>A wish for<br /><em>every year.</em></h1>
      <p class="intro">Tap a heart to open a birthday wish for the year ahead. Keep the ones you want close.</p>
      <div class="wish-garden">
        <button class="wish-card" *ngFor="let wish of state.birthdayWishes; let i = index"
          [class.revealed]="state.revealedWishes.has(i)"
          [attr.aria-expanded]="state.revealedWishes.has(i)"
          (click)="toggleWish(i)">
          <span class="wish-heart" aria-hidden="true">{{ state.revealedWishes.has(i) ? '♥' : '♡' }}</span>
          <span class="wish-number">WISH 0{{ i + 1 }}</span>
          <span class="wish-copy">{{ state.revealedWishes.has(i) ? wish : 'Tap to open' }}</span>
        </button>
      </div>
      <p class="wish-count">{{ state.revealedWishes.size }} of 7 wishes opened</p>
      <a class="button button-bright" routerLink="/cake">BRING THEM TO THE CANDLES <span aria-hidden="true">→</span></a>
    </section>
  `,
})
export class WishGardenPage {
  readonly state = inject(SoukhyaState);

  toggleWish(index: number): void {
    if (this.state.revealedWishes.has(index)) {
      this.state.revealedWishes.delete(index);
    } else {
      this.state.revealedWishes.add(index);
    }
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, ConfettiBurstComponent],
  template: `
    <section class="scene cake-scene">
      <p class="kicker"><span class="kicker-dot"></span> TRACK 05 · A WISH JUST FOR YOU</p>
      <h1>Take a breath,<br /><em>make a wish.</em></h1>
      <p class="intro">A little cake, five candles, and a wish that belongs only to you.</p>
      <div class="cake-stage">
        <svg class="birthday-bears" viewBox="0 0 420 150" role="img" aria-label="Two friendly teddy bears celebrating together">
          <path class="bear-banner" d="M45 17q165 22 330 0"/>
          <path class="banner-flag" d="m75 21 12 2-7 12zM145 27l12 1-7 12zM263 28l12-1-5 13zM333 22l12-2-4 13z"/>
          <g class="teddy teddy-left">
            <path class="teddy-body" d="M56 133c-4-25 3-44 24-49h38c21 5 28 24 24 49z"/>
            <circle class="teddy-ear" cx="73" cy="47" r="20"/><circle class="teddy-ear" cx="124" cy="47" r="20"/>
            <circle class="teddy-head" cx="99" cy="66" r="39"/>
            <ellipse class="teddy-muzzle" cx="99" cy="78" rx="20" ry="15"/>
            <circle class="teddy-eye" cx="86" cy="64" r="3.5"/><circle class="teddy-eye" cx="112" cy="64" r="3.5"/>
            <ellipse class="teddy-nose" cx="99" cy="74" rx="5" ry="3.5"/>
            <path class="teddy-smile" d="M93 83q6 7 12 0"/>
            <path class="teddy-belly" d="M79 103q20-13 40 0v30H79z"/>
            <circle class="teddy-cheek" cx="74" cy="79" r="6"/><circle class="teddy-cheek" cx="124" cy="79" r="6"/>
          </g>
          <g class="teddy teddy-right">
            <path class="teddy-body" d="M266 133c-4-25 3-44 24-49h38c21 5 28 24 24 49z"/>
            <circle class="teddy-ear" cx="283" cy="47" r="20"/><circle class="teddy-ear" cx="334" cy="47" r="20"/>
            <circle class="teddy-head" cx="309" cy="66" r="39"/>
            <ellipse class="teddy-muzzle" cx="309" cy="78" rx="20" ry="15"/>
            <circle class="teddy-eye" cx="296" cy="64" r="3.5"/><circle class="teddy-eye" cx="322" cy="64" r="3.5"/>
            <ellipse class="teddy-nose" cx="309" cy="74" rx="5" ry="3.5"/>
            <path class="teddy-smile" d="M303 83q6 7 12 0"/>
            <path class="teddy-belly" d="M289 103q20-13 40 0v30h-40z"/>
            <circle class="teddy-cheek" cx="284" cy="79" r="6"/><circle class="teddy-cheek" cx="334" cy="79" r="6"/>
          </g>
          <path class="bear-star" d="m205 43 5 11 12 1-9 8 3 12-11-7-10 7 3-12-9-8 12-1z"/>
          <path class="bear-star small-star" d="m180 84 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>
          <path class="bear-star small-star" d="m230 86 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>
        </svg>
        <svg class="cake-illustration" viewBox="0 0 360 250" role="img"
          [class.cake-blown]="state.candleBlown"
          aria-label="A pink and vanilla birthday cake topped with five candles">
          <defs>
            <linearGradient id="cake-plate" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fffdf8"/><stop offset="1" stop-color="#dfc5c1"/></linearGradient>
            <linearGradient id="cake-lower" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffd9cc"/><stop offset="1" stop-color="#e99ba4"/></linearGradient>
            <linearGradient id="cake-upper" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fff4dd"/><stop offset="1" stop-color="#f2cfac"/></linearGradient>
            <linearGradient id="cake-icing" x1="0" x2="1"><stop stop-color="#fffaf0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#ffe9e8"/></linearGradient>
            <radialGradient id="candle-flame"><stop stop-color="#fff8b6"/><stop offset=".55" stop-color="#ffce67"/><stop offset="1" stop-color="#ff8b67"/></radialGradient>
            <filter id="cake-shadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>
          </defs>
          <ellipse cx="180" cy="228" rx="125" ry="12" fill="#9d6875" opacity=".16" filter="url(#cake-shadow)"/>
          <ellipse cx="180" cy="218" rx="136" ry="16" fill="url(#cake-plate)" stroke="#d7b8b2" stroke-width="2"/>
          <path d="M56 157q0-12 15-12h218q15 0 15 12v49q0 12-15 12H71q-15 0-15-12z" fill="url(#cake-lower)" stroke="#d88791" stroke-width="2"/>
          <path d="M57 166q12 10 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 20 0v15q-10 12-20 0t-24 0-24 0-24 0-24 0-24 0-24 0-24 0-24 0-24 0-24 0-24 0z" fill="#fff4ed"/>
          <path d="M78 112q0-12 14-12h176q14 0 14 12v38q0 12-14 12H92q-14 0-14-12z" fill="url(#cake-upper)" stroke="#d9b796" stroke-width="2"/>
          <ellipse cx="180" cy="112" rx="102" ry="20" fill="url(#cake-icing)" stroke="#f1d8d1" stroke-width="2"/>
          <path d="M82 116q10 10 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 18 0v12q-10 10-18 0t-20 0-20 0-20 0-20 0-20 0-20 0-20 0-20 0-20 0-20 0z" fill="#fffaf0"/>
          <g class="cake-candles">
            <g class="cake-candle candle-one"><rect x="111" y="46" width="13" height="56" rx="4" fill="#f3a5b1"/><path d="M111 59h13m-13 13h13m-13 13h13" stroke="#fff4ed" stroke-width="4"/><path class="candle-flame" d="M117.5 22c-16 17-8 26 0 28 11-8 13-17 0-28z" fill="url(#candle-flame)"/></g>
            <g class="cake-candle candle-two"><rect x="143" y="36" width="13" height="66" rx="4" fill="#9dcfc4"/><path d="M143 50h13m-13 13h13m-13 13h13" stroke="#f5fff0" stroke-width="4"/><path class="candle-flame" d="M149.5 12c-16 17-8 26 0 28 11-8 13-17 0-28z" fill="url(#candle-flame)"/></g>
            <g class="cake-candle candle-three"><rect x="174" y="31" width="13" height="71" rx="4" fill="#e6b96d"/><path d="M174 45h13m-13 13h13m-13 13h13" stroke="#fff8df" stroke-width="4"/><path class="candle-flame" d="M180.5 7c-16 17-8 26 0 28 11-8 13-17 0-28z" fill="url(#candle-flame)"/></g>
            <g class="cake-candle candle-four"><rect x="205" y="36" width="13" height="66" rx="4" fill="#a9a4d5"/><path d="M205 50h13m-13 13h13m-13 13h13" stroke="#f8f5ff" stroke-width="4"/><path class="candle-flame" d="M211.5 12c-16 17-8 26 0 28 11-8 13-17 0-28z" fill="url(#candle-flame)"/></g>
            <g class="cake-candle candle-five"><rect x="236" y="46" width="13" height="56" rx="4" fill="#edae7c"/><path d="M236 59h13m-13 13h13m-13 13h13" stroke="#fff4e8" stroke-width="4"/><path class="candle-flame" d="M242.5 22c-16 17-8 26 0 28 11-8 13-17 0-28z" fill="url(#candle-flame)"/></g>
          </g>
          <text x="180" y="145" text-anchor="middle" fill="#ad6570" font-size="17" font-family="Georgia,serif" font-style="italic">Happy Birthday</text>
          <g fill="#d47c8a"><circle cx="96" cy="190" r="3"/><circle cx="133" cy="198" r="3"/><circle cx="172" cy="190" r="3"/><circle cx="210" cy="199" r="3"/><circle cx="253" cy="189" r="3"/></g>
          <path d="m93 134 4-7 4 7-4 7zm168 0 4-7 4 7-4 7z" fill="#d8a56b"/>
        </svg>
      </div>
      <p class="cake-question">{{ state.candleBlown ? 'Wish made! Ready for what’s next?' : 'Are you excited for what’s next?' }}</p>
      <button *ngIf="!state.candleBlown" class="button button-bright" (click)="blowCandles()">
        BLOW OUT THE CANDLES <span aria-hidden="true">✦</span>
      </button>
      <a *ngIf="state.candleBlown" class="button button-bright" routerLink="/roses">
        YES, LET’S GO <span aria-hidden="true">→</span>
      </a>
    </section>
    <app-confetti-burst *ngIf="confettiVisible"></app-confetti-burst>
  `,
})
export class CakePage {
  readonly state = inject(SoukhyaState);
  confettiVisible = false;

  blowCandles(): void {
    if (this.state.candleBlown) {
      return;
    }

    this.state.candleBlown = true;
    this.confettiVisible = true;
    window.setTimeout(() => this.confettiVisible = false, 3200);
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene roses-scene">
      <p class="kicker"><span class="kicker-dot"></span> TRACK 06 · A LITTLE SOMETHING, JUST FOR YOU</p>
      <h1>A bouquet for<br /><em>your next chapter.</em></h1>
      <p class="intro">A dozen roses for all the little reasons this friendship has meant so much to me.</p>
      <svg class="bouquet-art" viewBox="0 0 480 440" role="img" aria-label="A dozen red roses wrapped in cream paper and tied with a bow">
        <defs>
          <linearGradient id="wrap-back" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f8ead8"/><stop offset=".5" stop-color="#fffaf0"/><stop offset="1" stop-color="#dfc5a5"/></linearGradient>
          <linearGradient id="wrap-front" x1="0" x2="1"><stop stop-color="#e7d0b4"/><stop offset=".48" stop-color="#fff8eb"/><stop offset="1" stop-color="#ddc3a3"/></linearGradient>
          <linearGradient id="stem-gradient" x1="0" x2="1"><stop stop-color="#276b49"/><stop offset="1" stop-color="#84a96c"/></linearGradient>
          <radialGradient id="rose-petal" cx=".35" cy=".28"><stop stop-color="#fa8277"/><stop offset=".65" stop-color="#d94342"/><stop offset="1" stop-color="#9f263a"/></radialGradient>
          <symbol id="rose" viewBox="0 0 100 100">
            <path d="M50 8C36-1 16 7 13 24 1 36 7 57 20 64c1 18 18 29 32 25 15 7 33-4 34-20 15-10 14-31 1-40C85 11 67 2 50 8z" fill="#9d263b" stroke="#8c2036" stroke-width="2"/>
            <path d="M50 13C38 5 23 13 23 26 12 35 17 51 30 55c0 14 13 23 24 17 12 5 24-4 23-17 12-7 11-22 1-29C76 13 61 8 50 13z" fill="url(#rose-petal)" stroke="#b83242" stroke-width="2"/>
            <path d="M50 19C40 12 29 19 31 30c-9 7-5 19 6 21 0 11 11 17 20 10 10 3 18-5 15-15 9-7 6-18-3-22-3-9-13-12-19-5z" fill="#ec665d" stroke="#b83242" stroke-width="2"/>
            <path d="M49 25c-8-4-14 3-10 10-6 7 0 14 7 13 4 8 12 8 16 1 8 0 11-9 5-14 1-8-7-12-13-8-2-3-4-3-5-2z" fill="#bd3145" stroke="#9e273a" stroke-width="2"/>
            <path d="M52 31c-8-5-13 4-6 8-7 6 1 12 6 7 6 5 12-2 7-7 5-7-3-12-7-8z" fill="#f17468" stroke="#9e273a" stroke-width="2"/>
            <path d="M54 33c-7-3-10 4-4 7-4 5 3 8 6 4 5 2 8-4 4-7 2-5-3-7-6-4z" fill="none" stroke="#ffb0a0" stroke-width="3" stroke-linecap="round"/>
            <path d="M50 88l-9 10 9-2 8 2z" fill="#397a4e" stroke="#286342" stroke-width="2"/>
          </symbol>
        </defs>
        <ellipse cx="240" cy="415" rx="132" ry="14" fill="#b8817c" opacity=".12"/>
        <g fill="none" stroke="url(#stem-gradient)" stroke-width="7" stroke-linecap="round">
          <path d="M239 365Q170 255 100 151"/><path d="M239 365Q188 242 151 121"/><path d="M239 365Q212 236 202 103"/>
          <path d="M240 365Q243 226 250 91"/><path d="M241 365Q280 236 300 111"/><path d="M241 365Q318 247 354 145"/>
          <path d="M240 365Q164 283 130 195"/><path d="M240 365Q305 273 335 194"/><path d="M240 365Q215 275 190 173"/>
        </g>
        <g fill="#4d8c59">
          <path d="M149 255q-51-53-77-32 19 43 77 32z"/><path d="M156 278q39-59 70-47-10 46-70 47z"/>
          <path d="M313 264q45-57 75-42-15 47-75 42z"/><path d="M280 286q-35-61-67-51 8 47 67 51z"/>
          <path d="M185 301q-48-42-69-22 23 37 69 22z"/><path d="M291 304q48-43 70-22-23 39-70 22z"/>
        </g>
        <path d="M92 205 388 205 329 400 151 400z" fill="url(#wrap-back)" stroke="#d9c2a6" stroke-width="3"/>
        <path d="M88 226 392 226 319 408 170 408z" fill="url(#wrap-front)" stroke="#d3b99a" stroke-width="2"/>
        <path d="M97 229 240 266 383 229" fill="none" stroke="#fffdf5" stroke-width="5" opacity=".85"/>
        <g class="bouquet-roses">
          <use href="#rose" x="65" y="106" width="87" height="87"/><use href="#rose" x="112" y="67" width="92" height="92"/>
          <use href="#rose" x="168" y="45" width="96" height="96"/><use href="#rose" x="226" y="48" width="96" height="96"/>
          <use href="#rose" x="283" y="75" width="92" height="92"/><use href="#rose" x="329" y="111" width="87" height="87"/>
          <use href="#rose" x="95" y="157" width="83" height="83"/><use href="#rose" x="150" y="137" width="91" height="91"/>
          <use href="#rose" x="206" y="132" width="94" height="94"/><use href="#rose" x="267" y="151" width="88" height="88"/>
          <use href="#rose" x="176" y="190" width="82" height="82"/><use href="#rose" x="230" y="187" width="82" height="82"/>
        </g>
        <path d="M218 300q22-18 44 0l-11 21 22 35-33-14-33 14 22-35z" fill="#b63f49" stroke="#96303c" stroke-width="3"/>
        <path d="M239 301q-46-36-48-3-1 25 42 17m7-14q46-36 48-3 1 25-42 17" fill="#d95a60" stroke="#a83c47" stroke-width="4"/>
        <circle cx="240" cy="304" r="10" fill="#ed8a79"/>
      </svg>
      <div class="rose-notes">
        <span class="note note-one">Seven years of stories ♡</span>
        <span class="note note-two">A friendship worth tending</span>
        <span class="note note-three">Happy Birthday, Soukhya!</span>
        <span class="note note-four">Here's to the next chapter ✿</span>
        <span class="note note-five">Always glad we found our way back</span>
      </div>
      <a class="button button-bright" routerLink="/keepsakes">A NOTE FOR LATER <span aria-hidden="true">→</span></a>
    </section>
  `,
})
export class RosesPage {}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene keepsake-scene">
      <p class="kicker"><span class="kicker-dot"></span> TRACK 07 · OPEN WHENEVER YOU NEED IT</p>
      <h1>A few little notes<br /><em>for later.</em></h1>
      <p class="intro">Pick a tiny envelope. No special occasion needed—just a reminder that you matter to me.</p>
      <div class="capsule-grid">
        <button class="capsule-card" *ngFor="let note of capsules"
          [class.capsule-open]="state.openCapsuleId === note.id"
          [attr.aria-expanded]="state.openCapsuleId === note.id"
          (click)="toggleCapsule(note.id)">
          <span class="capsule-seal" aria-hidden="true">{{ state.openCapsuleId === note.id ? '♥' : '✉' }}</span>
          <span class="capsule-label">OPEN WHEN</span>
          <span class="capsule-title">{{ note.title }}</span>
          <span class="capsule-message" *ngIf="state.openCapsuleId === note.id">{{ note.message }}</span>
          <span class="capsule-tap" *ngIf="state.openCapsuleId !== note.id">TAP TO UNFOLD</span>
        </button>
      </div>
      <a class="button button-bright" routerLink="/letter">READ MY LETTER <span aria-hidden="true">→</span></a>
    </section>
  `,
})
export class FriendshipNotesPage {
  readonly state = inject(SoukhyaState);
  readonly capsules = [
    {
      id: 'busy',
      title: 'life feels too busy',
      message: 'We don’t have to be in constant touch for me to value you. When life gets full, I still carry these seven years and our friendship with me.',
    },
    {
      id: 'smile',
      title: 'you need a small smile',
      message: 'We had a hard chapter and still found our way back. I’m grateful for the care it took to keep this friendship in our story.',
    },
    {
      id: 'ordinary',
      title: 'it’s just an ordinary day',
      message: 'No birthday needed to say it: I’m glad you’re my friend, Soukhya. I hope something lovely finds you today.',
    },
  ];

  toggleCapsule(id: string): void {
    this.state.openCapsuleId = this.state.openCapsuleId === id ? null : id;
  }
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene letter-scene">
      <p class="kicker"><span class="kicker-dot"></span> TRACK 08 · A NOTE FROM ME TO YOU</p>
      <h1>A note for<br /><em>every chapter ahead.</em></h1>
      <p class="intro">A small letter, tucked away until you’re ready to read it.</p>
      <div class="letter-stage" [class.letter-open]="state.letterRevealed">
        <div class="letter-envelope-art" aria-hidden="true">
          <span class="envelope-postmark">A LITTLE LOVE<br />FROM MY SIDE</span>
          <span class="envelope-flap"></span>
          <span class="envelope-fold"></span>
          <span class="envelope-seal">♥</span>
          <span class="envelope-to">For Soukhya ♡</span>
        </div>
        <article class="letter-paper" [attr.aria-hidden]="!state.letterRevealed">
          <div class="letter-paper-frame">
            <header class="letter-head">
              <span>THE SOUKHYA CHAPTERS</span>
              <span class="letter-head-heart" aria-hidden="true">♥</span>
              <span>WRITTEN WITH CARE · ALWAYS</span>
            </header>
            <p class="letter-to">Dear Soukhya,</p>
            <p class="letter-first">Seven years is a lot of life to share with someone. From our college days to everything since, you’ve been an important part of my story.</p>
            <p>We’ve had close days, a hard chapter, and a way back to each other. I don’t take that for granted. I know life is moving fast now—meetups are fewer, and we don’t always stay in constant touch. But the quiet between conversations doesn’t erase what this friendship means to me.</p>
            <p>This little birthday story is just a reminder: I’m glad we found our way back, and I hope you know this friendship will always have a place in my heart. I made it with care because you and this friendship matter to me. No pressure, no expectations—just love and gratitude for you.</p>
            <p class="letter-signoff">Happy birthday. Here’s to you, and to all the chapters still ahead.<br /><span>Always cheering for you ♡</span></p>
            <footer class="letter-footer"><span>NO MATTER THE DISTANCE, THIS PAGE IS YOURS.</span><span aria-hidden="true">✦</span></footer>
          </div>
        </article>
      </div>
      <button class="button button-bright" *ngIf="!state.letterRevealed" (click)="state.letterRevealed = true">
        UNFOLD MY LETTER <span aria-hidden="true">↗</span>
      </button>
      <a class="button button-bright" *ngIf="state.letterRevealed" routerLink="/ending">
        ONE LAST THING <span aria-hidden="true">→</span>
      </a>
    </section>
  `,
})
export class LetterPage {
  readonly state = inject(SoukhyaState);
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="scene ending-scene">
      <p class="kicker"><span class="kicker-dot"></span> TRACK 09 · TO BE CONTINUED</p>
      <div class="ending-orbit" aria-hidden="true"><span>S</span><i>♥</i><b>♡</b></div>
      <p class="ending-label">THE FRIENDSHIP MIXTAPE</p>
      <h1>Still us.<br /><em>Always a story.</em></h1>
      <p class="intro">Happy birthday, Soukhya. Wherever life takes us, I’ll always be grateful our paths crossed.</p>
      <a class="button button-bright" routerLink="/shows">REPLAY OUR STORY <span aria-hidden="true">↻</span></a>
      <button class="text-button" (click)="restart()">START FROM THE BEGINNING</button>
    </section>
  `,
})
export class EndingPage {
  private readonly state = inject(SoukhyaState);
  private readonly router = inject(Router);

  restart(): void {
    this.state.reset();
    void this.router.navigateByUrl('/welcome');
  }
}
