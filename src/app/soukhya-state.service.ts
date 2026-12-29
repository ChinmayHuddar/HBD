import { Injectable } from '@angular/core';

export interface StoryChapter {
  id: string;
  chapter: string;
  title: string;
  caption: string;
  reflection: string;
  photoUrl?: string;
  photoName?: string;
}

@Injectable({ providedIn: 'root' })
export class SoukhyaState {
  readonly name = 'Soukhya';
  readonly birthdayYear = '2004';
  unlocked = false;
  unlockError = '';
  presentOpened = false;
  candleBlown = false;
  letterRevealed = false;
  readonly revealedWishes = new Set<number>();
  openCapsuleId: string | null = null;
  readonly birthdayWishes = [
    'More days that make you laugh until your cheeks hurt.',
    'New places, new stories, and lovely surprises.',
    'People around you who make you feel seen and appreciated.',
    'The courage to chase the things that make you feel alive.',
    'Soft landings on difficult days and peace when you need it.',
    'Small joys that turn ordinary days into your favorites.',
    'A year that feels like it belongs completely to you.',
  ];
  readonly chapters: StoryChapter[] = [
    {
      id: 'college',
      chapter: 'Chapter 01 · Where it began',
      title: 'The first pages',
      caption: 'College gave us the place to meet. Somewhere in those days, you became more than someone I knew—you became someone I came to value.',
      reflection: 'Every lasting story starts somewhere.',
    },
    {
      id: 'close',
      chapter: 'Chapter 02 · When we were close',
      title: 'Our little world',
      caption: 'Then came the closeness: conversations, shared laughs, and ordinary days that became the memories I keep. Those moments made our friendship feel like a place of its own.',
      reflection: 'The little moments became the big memories.',
    },
    {
      id: 'hard',
      chapter: 'Chapter 03 · The hard chapter',
      title: 'When the story got messy',
      caption: 'We had a fight. Things got tangled, the closeness changed, and our friendship was affected. I won’t pretend that part didn’t hurt—but it belongs to our story too.',
      reflection: 'A hard chapter is still part of a story worth remembering.',
    },
    {
      id: 'patch',
      chapter: 'Chapter 04 · Finding our way back',
      title: 'The way back to us',
      caption: 'We patched things up and found a path back to each other. It didn’t erase the hard part; it showed me that this friendship mattered enough to repair.',
      reflection: 'I’m grateful we chose another page instead of closing the book.',
    },
    {
      id: 'today',
      chapter: 'Chapter 05 · The story now',
      title: 'A quieter chapter, not an ending',
      caption: 'Life has started; meetups and constant contact are fading. That’s a change in rhythm, not a measure of what these seven years mean to me. I still carry them with gratitude, and hope there are more memories ahead.',
      reflection: 'Some friendships don’t need daily messages to still matter.',
    },
  ];

  unlock(passcode: string): boolean {
    if (passcode.trim() === this.birthdayYear) {
      this.unlocked = true;
      this.unlockError = '';
      return true;
    }

    this.unlockError = 'That does not look like the right year. Give it another try.';
    return false;
  }

  setPhoto(chapterId: string, file: File | undefined): void {
    if (!file || !file.type.startsWith('image/')) {
      return;
    }

    const chapter = this.chapters.find((item) => item.id === chapterId);
    if (!chapter) {
      return;
    }

    if (chapter.photoUrl) {
      URL.revokeObjectURL(chapter.photoUrl);
    }

    chapter.photoUrl = URL.createObjectURL(file);
    chapter.photoName = file.name;
  }

  removePhoto(chapterId: string): void {
    const chapter = this.chapters.find((item) => item.id === chapterId);
    if (chapter?.photoUrl) {
      URL.revokeObjectURL(chapter.photoUrl);
      delete chapter.photoUrl;
      delete chapter.photoName;
    }
  }

  reset(): void {
    this.chapters.forEach((chapter) => this.removePhoto(chapter.id));
    this.unlocked = false;
    this.unlockError = '';
    this.presentOpened = false;
    this.candleBlown = false;
    this.letterRevealed = false;
    this.revealedWishes.clear();
    this.openCapsuleId = null;
  }
}
