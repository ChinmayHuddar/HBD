import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the birthday welcome page', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/welcome');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Happy Birthday');
    expect(compiled.querySelector('.app-shell')).toBeTruthy();
    expect(compiled.querySelector('.birthday-bears')).toBeTruthy();
    expect(compiled.querySelectorAll('.cake-candle')).toHaveLength(5);
    expect(compiled.querySelectorAll('.candle-flame')).toHaveLength(5);
    expect(compiled.textContent).not.toMatch(/[♥♡❤💗]/u);
  });

  it('should reveal the birthday wish after popping four balloons', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/balloons');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const balloons = compiled.querySelectorAll<HTMLButtonElement>('.balloon');
    expect(balloons).toHaveLength(4);
    expect(Array.from(balloons).map(balloon => balloon.querySelector('.balloon-number')?.textContent?.trim())).toEqual(['1', '2', '3', '4']);
    expect(Array.from(balloons).every(balloon => !balloon.querySelector('.balloon-word'))).toBe(true);
    balloons.forEach(balloon => balloon.click());
    fixture.detectChanges();

    expect(compiled.querySelector('.progress')?.textContent).toContain('4 of 4');
    expect(Array.from(balloons).map(balloon => balloon.querySelector('.balloon-word')?.textContent?.trim()).join(' ')).toBe('HAVE THE BEST BIRTHDAY');
    expect(compiled.querySelector('.btn-primary:disabled')).toBeNull();
  });

  it('should show confetti after the candle is blown and keep one blow button', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/cake');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const blowButtons = compiled.querySelectorAll('.button-pair button');
    expect(blowButtons).toHaveLength(1);
    (blowButtons[0] as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(compiled.querySelector('app-confetti')).toBeTruthy();
    expect(compiled.querySelectorAll('.button-pair button')).toHaveLength(1);
    expect(compiled.querySelector('.flame')).toBeNull();
    expect(compiled.querySelector('.next-step-btn')).toBeTruthy();
    expect(compiled.querySelectorAll('.cake-candle-line .candle')).toHaveLength(3);
    expect(compiled.querySelector('.cake-decoration')).toBeTruthy();
  });

  it('should show one memory at a time and navigate between project photos', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/memories');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.memory-slide img')).toHaveLength(1);
    expect(compiled.querySelector('.memory-slide img')?.getAttribute('src')).toBe('/img/img.jpeg');
    expect(compiled.querySelector('.carousel-count')?.textContent).toContain('1 / 10');

    compiled.querySelector<HTMLButtonElement>('.carousel-arrow.next')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.memory-slide img')?.getAttribute('src')).toBe('/img/img1.png');
    expect(compiled.querySelector('.carousel-count')?.textContent).toContain('2 / 10');

    compiled.querySelector<HTMLButtonElement>('.carousel-arrow.previous')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.memory-slide img')?.getAttribute('src')).toBe('/img/img.jpeg');
  });

  it('should render a full rose bouquet and the good-friends message', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/roses');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.bouquet-art use')).toHaveLength(12);
    expect(compiled.querySelector('.note-one')?.textContent).toContain('Good friends');
  });

  it('should show the personal birthday letter', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/letter');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.envelope-seal')).toBeTruthy();
    expect(compiled.querySelector('.envelope-side-folds')).toBeTruthy();
    compiled.querySelector<HTMLButtonElement>('.reveal-btn')?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.envelope.open')).toBeTruthy();
    expect(compiled.querySelector('.letter-scene')?.textContent).not.toMatch(/[♥♡❤💗]/u);
    expect(compiled.querySelector('.message-scroll')?.textContent).toContain('spontaneous late-night meetups and cafe hopping');
    expect(compiled.querySelector('.message-scroll')?.textContent).toContain('Please reply to messages instead of leaving them on seen.');
  });
});
