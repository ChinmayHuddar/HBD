import { Injectable } from '@angular/core';

export interface MemoryPhoto { url: string; name: string; }

@Injectable({ providedIn: 'root' })
export class BirthdayState {
  readonly name = 'Aakanksha';
  readonly balloonWords = ['HAVE', 'THE', 'BEST', 'BIRTHDAY'];
  popped = new Set<number>();
  candleBlown = false;
  photos: MemoryPhoto[] = [];
  messageRevealed = false;
  noCount = 0;
  yesScale = 1;
  noScale = 1;
  noX = 0;
  noY = 0;

  get balloonCount(): number { return this.balloonWords.length; }
  get allPopped(): boolean { return this.popped.size === this.balloonCount; }
  teaseNo(): void {
    this.noCount++;
    this.noScale = Math.max(.42, 1 - this.noCount * .11);
    this.yesScale = Math.min(1.18, 1 + this.noCount * .035);
    this.noX = Math.random() * 180 - 90;
    this.noY = Math.random() * 100 - 50;
  }
  addPhotos(files: FileList | null): void {
    Array.from(files ?? []).filter(f => f.type.startsWith('image/')).forEach(file => {
      const reader = new FileReader();
      reader.onload = () => this.photos.push({ url: String(reader.result), name: file.name });
      reader.readAsDataURL(file);
    });
  }
  reset(): void {
    this.popped.clear(); this.candleBlown = false; this.photos = [];
    this.messageRevealed = false; this.noCount = 0; this.yesScale = 1;
    this.noScale = 1; this.noX = 0; this.noY = 0;
  }
}
