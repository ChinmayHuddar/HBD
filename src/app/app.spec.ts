import { afterEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { BackgroundMusicService } from './background-music.service';
import { SoukhyaState } from './soukhya-state.service';

describe('Soukhya birthday story', () => {
  beforeEach(async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  afterEach(() => vi.restoreAllMocks());

  it('starts with the passcode invitation and rejects a wrong year', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/welcome');
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('year this good soul was born');
    const input = page.querySelector<HTMLInputElement>('#passcode');
    if (!input) {
      throw new Error('Passcode input was not rendered.');
    }
    expect(input.type).toBe('password');
    input.value = '1999';
    page.querySelector<HTMLButtonElement>('.button-bright')?.click();
    fixture.detectChanges();
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('right year');
  });

  it('shows the cinematic loading intro after the correct passcode', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/welcome');
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const input = page.querySelector<HTMLInputElement>('#passcode');
    if (!input) {
      throw new Error('Passcode input was not rendered.');
    }

    input.value = '2004';
    page.querySelector<HTMLButtonElement>('.passcode-row .button')?.click();
    await new Promise((resolve) => setTimeout(resolve, 50));
    fixture.detectChanges();
    expect(router.url).toBe('/loading');
    const introVideo = page.querySelector<HTMLVideoElement>('.loading-video');
    expect(introVideo?.querySelector('source')?.getAttribute('src'))
      .toBe('private-media/soukhya-intro-licensed.mp4');
    expect(introVideo?.muted).toBe(true);
    expect(introVideo?.hasAttribute('autoplay')).toBe(true);
    expect(page.querySelector('.loading-scene h1')?.textContent).toContain('The lights are down');

    page.querySelector<HTMLButtonElement>('.loading-skip')?.click();
    await new Promise((resolve) => setTimeout(resolve, 50));
    fixture.detectChanges();
    expect(router.url).toBe('/wrapped');
    expect(TestBed.inject(BackgroundMusicService).muted).toBe(false);
  });

  it('continues to the story when the intro video ends', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const state = TestBed.inject(SoukhyaState);
    state.unlock(state.birthdayYear);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/loading');
    fixture.detectChanges();

    const video = fixture.nativeElement.querySelector('video.loading-video') as HTMLVideoElement | null;
    if (!video) {
      throw new Error('Intro video was not rendered.');
    }

    video.dispatchEvent(new Event('ended'));
    await fixture.whenStable();
    expect(router.url).toBe('/wrapped');
  });

  it('unlocks into the seven-year friendship recap', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const state = TestBed.inject(SoukhyaState);
    state.unlock(state.birthdayYear);
    await TestBed.inject(Router).navigateByUrl('/wrapped');
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('Your friendship');
    expect(page.textContent).toContain('07');
    expect(page.textContent).toContain('COLLEGE');
    expect(page.textContent).toContain('A STORY IN NINE MOMENTS');

    await TestBed.inject(Router).navigateByUrl('/shows/friends');
    fixture.detectChanges();
    expect(page.querySelectorAll('.friends-episode-card')).toHaveLength(26);
    expect(page.querySelector('.friends-title')?.textContent).toContain('Friends');
    expect(page.querySelector('.friends-featured h2')?.textContent).toContain('Where Our Journey Started');
    page.querySelector<HTMLButtonElement>('.friends-episode-entry:nth-child(2) .friends-episode-card')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.friends-watch h1')?.textContent).toContain('The First Trip');
    expect(page.querySelector('.friends-watch-meta')?.textContent).toContain('EPISODE 02 OF 26');
    expect(page.querySelector<HTMLImageElement>('.friends-watch-photo img')?.getAttribute('src'))
      .toBe('private-media/friends/episode-02.jpg');
    expect(page.querySelector('.friends-watch-copy > p:last-of-type')?.textContent)
      .toContain('first trip together');
    page.querySelector<HTMLButtonElement>('.friends-watch .button-bright')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.friends-watch h1')?.textContent).toContain('Where We Became BFF');
  });

  it('lists all five shows and opens photo and video shows', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const state = TestBed.inject(SoukhyaState);
    state.unlock(state.birthdayYear);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/shows');
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('.shows-library-card')).toHaveLength(5);
    expect(page.textContent).toContain('Better Call Chinmay');

    page.querySelector<HTMLAnchorElement>('.shows-library-card:nth-child(2)')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/shows/better-call-chinmay');
    expect(page.querySelectorAll('.friends-episode-card')).toHaveLength(18);

    page.querySelector<HTMLButtonElement>('.friends-episode-entry:nth-child(3) .friends-episode-card')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.friends-watch h1')?.textContent).toContain('Your Modern Chudail Look');
    expect(page.querySelector('.friends-watch-photo img')?.getAttribute('src'))
      .toBe('private-media/better-call-chinmay/episode-03.jpg');
    expect(page.querySelector('.friends-watch-copy > p:last-of-type')?.textContent)
      .toContain('White shades');

    await router.navigateByUrl('/shows');
    fixture.detectChanges();
    page.querySelector<HTMLAnchorElement>('.shows-library-card:nth-child(3)')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/shows/you');
    expect(page.querySelectorAll('.friends-episode-card')).toHaveLength(11);
    expect(page.querySelector('.friends-title')?.textContent).toContain('You');
    page.querySelector<HTMLButtonElement>('.friends-episode-entry:nth-child(3) .friends-episode-card')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.friends-watch h1')?.textContent).toContain('The Innocent You');
    expect(page.querySelector('.friends-watch-photo img')?.getAttribute('src'))
      .toBe('private-media/you/episode-03.jpg');
    expect(page.querySelector('.friends-watch-meta')?.textContent).toContain('EPISODE 03 OF 11');
    await router.navigateByUrl('/shows');
    await fixture.whenStable();
    fixture.detectChanges();
    await router.navigateByUrl('/shows/you');
    await fixture.whenStable();
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('.friends-episode-entry:nth-child(11) .friends-episode-card')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.friends-watch h1')?.textContent).toContain('How I Dream You');
    expect(page.querySelector('.friends-watch-actions a[href="/shows"]')?.textContent).toContain('BACK TO ALL SHOWS');

    await router.navigateByUrl('/shows');
    await fixture.whenStable();
    fixture.detectChanges();
    page.querySelector<HTMLAnchorElement>('.shows-library-card:nth-child(4)')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/shows/big-boss');
    expect(page.querySelectorAll('.friends-episode-card')).toHaveLength(24);
    expect(page.querySelector('.friends-title')?.textContent).toContain('Big Boss');
    page.querySelector<HTMLButtonElement>('.friends-episode-entry:nth-child(1) .friends-episode-card')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.friends-watch h1')?.textContent).toContain('Sneaky Cheeky');
    const bigBossVideo = page.querySelector<HTMLVideoElement>('.friends-watch-video');
    expect(bigBossVideo?.getAttribute('src')).toBe('private-media/big-boss/sneaky-cheeky.mp4');
    expect(bigBossVideo?.controls).toBe(false);
    expect(bigBossVideo?.muted).toBe(false);
    expect(page.querySelector('.friends-watch-photo-portrait')).not.toBeNull();
    expect(page.querySelector('[aria-label="Play video"]')).not.toBeNull();
    expect(page.querySelector('[aria-label="Mute video audio"]')).not.toBeNull();
    expect(page.querySelector<HTMLInputElement>('.friends-video-seek input')?.getAttribute('aria-label'))
      .toBe('Seek Sneaky Cheeky');
    if (!bigBossVideo) {
      throw new Error('Big Boss video was not rendered.');
    }
    Object.defineProperty(bigBossVideo, 'videoWidth', { configurable: true, value: 1280 });
    Object.defineProperty(bigBossVideo, 'videoHeight', { configurable: true, value: 720 });
    bigBossVideo.dispatchEvent(new Event('loadedmetadata'));
    fixture.detectChanges();
    expect(bigBossVideo.classList.contains('friends-video-rotated')).toBe(true);

    Object.defineProperty(bigBossVideo, 'videoWidth', { configurable: true, value: 720 });
    Object.defineProperty(bigBossVideo, 'videoHeight', { configurable: true, value: 1280 });
    bigBossVideo.dispatchEvent(new Event('loadedmetadata'));
    fixture.detectChanges();
    expect(bigBossVideo.classList.contains('friends-video-rotated')).toBe(false);

    await router.navigateByUrl('/shows');
    await fixture.whenStable();
    fixture.detectChanges();
    page.querySelector<HTMLAnchorElement>('.shows-library-card:nth-child(5)')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/shows/letter-from-hue');
    expect(page.querySelectorAll('.friends-episode-card')).toHaveLength(6);
    expect(page.querySelector('.friends-title')?.textContent).toContain('Letter From Hue');
    page.querySelector<HTMLButtonElement>('.friends-episode-entry:nth-child(4) .friends-episode-card')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.friends-watch h1')?.textContent).toContain('Your Letter to Me');
    expect(page.querySelector<HTMLImageElement>('.friends-watch-photo img')?.getAttribute('src'))
      .toBe('private-media/letter-from-hue/episode-04.jpg');
  });

  it('keeps background music behind a mute toggle across pages', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const state = TestBed.inject(SoukhyaState);
    state.unlock(state.birthdayYear);
    await TestBed.inject(Router).navigateByUrl('/wrapped');
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const toggle = page.querySelector<HTMLButtonElement>('.music-mute');
    const audio = page.querySelector<HTMLAudioElement>('audio');
    expect(toggle?.textContent).toContain('UNMUTE MUSIC');
    expect(audio?.querySelector('source')?.getAttribute('src')).toBe('private-media/background-music-licensed.mp3');
    expect(audio?.controls).toBe(false);
    expect(audio?.loop).toBe(true);
    expect(page.querySelector('.music-player-panel')).toBeNull();

    toggle?.click();
    fixture.detectChanges();
    expect(toggle?.getAttribute('aria-label')).toBe('Mute background music');

    await TestBed.inject(Router).navigateByUrl('/letter');
    fixture.detectChanges();
    expect(page.querySelector('audio')).toBe(audio);

    toggle?.click();
    fixture.detectChanges();
    expect(toggle?.getAttribute('aria-label')).toBe('Unmute background music');
  });

  it('pauses background music during video playback and resumes it afterward', () => {
    const music = TestBed.inject(BackgroundMusicService);
    const audio = document.createElement('audio');
    let paused = false;
    Object.defineProperty(audio, 'paused', { configurable: true, get: () => paused });
    const pause = vi.spyOn(audio, 'pause').mockImplementation(() => { paused = true; });
    const play = vi.spyOn(audio, 'play').mockImplementation(() => {
      paused = false;
      return Promise.resolve();
    });

    music.attach(audio);
    music.muted = false;
    audio.muted = false;
    music.pauseForVideo();
    expect(pause).toHaveBeenCalledOnce();
    expect(paused).toBe(true);

    music.toggleMute();
    music.toggleMute();
    expect(play).not.toHaveBeenCalled();

    music.resumeAfterVideo();
    expect(play).toHaveBeenCalledOnce();
    expect(paused).toBe(false);
  });

  it('keeps the photo series and birthday celebration connected', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const state = TestBed.inject(SoukhyaState);
    state.unlock(state.birthdayYear);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/shows/friends');
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('.friends-episode-card')).toHaveLength(26);
    expect(page.querySelector('.camera-roll-note')?.textContent).toContain('terrible low-quality camera');
    expect(page.querySelector('.camera-roll-note')?.textContent).toContain('high-quality time');
    await router.navigateByUrl('/story/college');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/shows/friends');

    await router.navigateByUrl('/birthday');
    fixture.detectChanges();
    expect(page.querySelector('a.shows-shortcut[href="/shows"]')?.textContent).toContain('VIEW ALL SHOWS');
    const gift = page.querySelector<HTMLButtonElement>('.gift-box');
    expect(gift?.getAttribute('aria-expanded')).toBe('false');
    expect(page.querySelector('a[href="/cake"]')).toBeNull();
    gift?.click();
    fixture.detectChanges();
    expect(page.querySelector('.gift-box.gift-open')).toBeTruthy();
    expect(page.querySelector('a[href="/cake"]')).toBeTruthy();

    await router.navigateByUrl('/cake');
    fixture.detectChanges();
    expect(page.querySelector('a.shows-shortcut[href="/shows"]')?.textContent).toContain('VIEW ALL SHOWS');
    expect(page.querySelector('[aria-label*="birthday cake"]')).toBeTruthy();
    expect(page.querySelectorAll('.cake-candle')).toHaveLength(5);
    expect(page.querySelectorAll('.teddy')).toHaveLength(2);
    expect(page.querySelector('.bouquet-art')).toBeNull();
    expect(page.querySelector('a[href="/roses"]')).toBeNull();
    page.querySelector<HTMLButtonElement>('.cake-scene .button-bright')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.confetti-burst')).toBeTruthy();
    expect(page.querySelector('.cake-blown')).toBeTruthy();
    expect(page.querySelector('a[href="/roses"]')).toBeTruthy();

    await router.navigateByUrl('/roses');
    fixture.detectChanges();
    expect(page.querySelector('[aria-label*="red roses"]')).toBeTruthy();
    expect(page.querySelector('.cake-illustration')).toBeNull();

    await router.navigateByUrl('/keepsakes');
    fixture.detectChanges();
    const note = page.querySelector<HTMLButtonElement>('.capsule-card');
    note?.click();
    fixture.detectChanges();
    expect(note?.getAttribute('aria-expanded')).toBe('true');
    expect(note?.querySelector('.capsule-message')?.textContent).toContain('seven years');

    await router.navigateByUrl('/letter');
    fixture.detectChanges();
    expect(page.textContent).toContain('Seven years');
    expect(page.querySelector('.letter-envelope-art')).toBeTruthy();
    page.querySelector<HTMLButtonElement>('.button-bright')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.letter-stage.letter-open')).toBeTruthy();
    expect(page.querySelector('.letter-paper')?.getAttribute('aria-hidden')).toBe('false');
  });
});
