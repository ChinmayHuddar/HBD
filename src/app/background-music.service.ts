import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BackgroundMusicService {
  private audio: HTMLAudioElement | null = null;
  private videoOwnsMusic = false;
  private resumeMusicAfterVideo = false;
  muted = true;
  error = '';

  attach(audio: HTMLAudioElement): void {
    this.audio = audio;
    audio.muted = this.muted;
  }

  startMuted(): void {
    if (!this.audio) {
      this.error = 'Background music is not available on this page.';
      return;
    }

    this.audio.currentTime = 0;
    this.audio.muted = true;
    this.muted = true;
    this.error = '';
    this.play(this.audio);
  }

  beginAfterIntro(): void {
    if (!this.audio) {
      this.error = 'Background music is not available on this page.';
      return;
    }

    this.audio.currentTime = 0;
    this.audio.muted = false;
    this.muted = false;
    this.error = '';
    if (this.audio.paused) {
      this.play(this.audio);
    }
  }

  toggleMute(): void {
    if (!this.audio) {
      this.error = 'Background music is not available on this page.';
      return;
    }

    this.muted = !this.muted;
    this.audio.muted = this.muted;
    this.error = '';
    if (!this.muted && this.audio.paused && !this.videoOwnsMusic) {
      this.play(this.audio);
    }
  }

  pauseForVideo(): void {
    if (!this.audio || this.videoOwnsMusic) {
      return;
    }

    this.videoOwnsMusic = true;
    this.resumeMusicAfterVideo = !this.audio.paused;
    this.audio.pause();
  }

  resumeAfterVideo(): void {
    if (!this.audio || !this.videoOwnsMusic) {
      return;
    }

    const shouldResume = this.resumeMusicAfterVideo && !this.muted;
    this.videoOwnsMusic = false;
    this.resumeMusicAfterVideo = false;
    if (shouldResume) {
      this.play(this.audio);
    }
  }

  private play(audio: HTMLAudioElement): void {
    void audio.play().then(
      () => {
        this.error = '';
      },
      (error: unknown) => {
        const detail = error instanceof Error ? ` ${error.message}` : '';
        this.error = `Background music could not start.${detail} Use the sound button to retry.`;
        this.muted = true;
        audio.muted = true;
      },
    );
  }
}
