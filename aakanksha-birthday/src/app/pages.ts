import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BirthdayState } from './birthday-state.service';

@Component({
 selector:'app-confetti',standalone:true,imports:[CommonModule],
 template:`<div class="confetti" aria-hidden="true"><span *ngFor="let piece of pieces;let i=index" [style.left]="(i*37%100)+'%'" [style.animationDelay]="(i%12)*35+'ms'" [style.backgroundColor]="colors[i%colors.length]"></span></div>`
})
export class ConfettiComponent {
 readonly pieces=Array.from({length:42},(_,i)=>i);
 readonly colors=['#d98291','#91c8c2','#a9a6d6','#e8bd83','#a7bd8e','#d99cb9'];
}

@Component({
 selector:'app-welcome', standalone:true, imports:[CommonModule,ConfettiComponent],
 template:`<section class="scene">
  <div class="eyebrow">A day made just for you ✨</div><h1>Happy Birthday,<br><em>{{s.name}}</em>!</h1>
  <svg class="birthday-bears" viewBox="0 0 420 150" role="img" aria-label="Two little teddy bears celebrating together">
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
   <path class="bear-banner" d="M45 17q165 22 330 0"/>
   <path class="banner-flag" d="m75 21 12 2-7 12zM145 27l12 1-7 12zM263 28l12-1-5 13zM333 22l12-2-4 13z"/>
  </svg>
  <svg class="cake-illustration" viewBox="0 0 360 250" role="img" aria-label="A pink and vanilla birthday cake topped with five lit candles">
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
   <text x="180" y="145" text-anchor="middle" class="cake-greeting">Happy Birthday</text>
   <g fill="#d47c8a"><circle cx="96" cy="190" r="3"/><circle cx="133" cy="198" r="3"/><circle cx="172" cy="190" r="3"/><circle cx="210" cy="199" r="3"/><circle cx="253" cy="189" r="3"/></g>
   <path d="m93 134 4-7 4 7-4 7zm168 0 4-7 4 7-4 7z" fill="#d8a56b"/>
  </svg>
  <p class="question">Are you excited for what's next?</p><div class="choice-row">
  <button class="btn btn-primary yes-btn" [style.transform]="'scale('+s.yesScale+')'" [disabled]="confettiVisible" (click)="startCelebration()">Yes, let's go! ✨</button>
  <button class="btn btn-quiet no-btn" [style.transform]="'translate('+s.noX+'px,'+s.noY+'px) scale('+s.noScale+')'" (mouseenter)="s.teaseNo()" (click)="s.teaseNo()">No</button></div>
  <p class="micro-copy">Psst… there's no wrong way to celebrate, but “yes” is more fun.</p></section>
  <app-confetti *ngIf="confettiVisible"></app-confetti>`
})
export class WelcomePage {
 confettiVisible=false;
 constructor(public s:BirthdayState,private router:Router){}
 startCelebration():void {
  this.confettiVisible=true;
  window.setTimeout(()=>void this.router.navigateByUrl('/balloons'),2200);
 }
}

@Component({
 selector:'app-balloons',standalone:true,imports:[CommonModule,RouterLink],
 template:`<section class="scene"><div class="eyebrow">A little celebration begins</div><h1 class="section-title">Pop all the balloons!</h1>
 <p class="subtitle">Pop the four balloons to reveal your birthday wish.</p><div class="balloon-grid">
 <button *ngFor="let word of s.balloonWords;let i=index" class="balloon" [ngClass]="'color-'+i" [class.popped]="s.popped.has(i)" [disabled]="s.popped.has(i)" (click)="s.popped.add(i)" [attr.aria-label]="s.popped.has(i) ? 'Balloon ' + (i+1) + ', revealed: ' + word : 'Pop balloon ' + (i+1)"><span class="balloon-number" aria-hidden="true">{{i+1}}</span><span class="balloon-word" *ngIf="s.popped.has(i)">{{word}}</span><i></i></button></div>
 <p class="progress">{{s.popped.size}} of {{s.balloonCount}} balloons popped</p>
 <button class="btn btn-primary" [disabled]="!s.allPopped" routerLink="/cake">Continue to your wish →</button></section>`
})
export class BalloonsPage { constructor(public s:BirthdayState){} }

@Component({
 selector:'app-cake',standalone:true,imports:[CommonModule,RouterLink,ConfettiComponent],
 template:`<section class="scene"><div class="eyebrow">Make a wish</div><h1 class="section-title">One little birthday wish…</h1><p class="subtitle">Take a deep breath and blow out the candle.</p>
 <div class="big-cake" [class.extinguished]="s.candleBlown">
  <div class="cake-candle-line"><div class="candle candle-pink"><span class="flame" *ngIf="!s.candleBlown"></span></div><div class="candle candle-gold"><span class="flame" *ngIf="!s.candleBlown"></span></div><div class="candle candle-mint"><span class="flame" *ngIf="!s.candleBlown"></span></div></div>
  <div class="icing">✿　HAPPY BIRTHDAY　✿</div>  <div class="cake-berries"><i>✿</i><i>✦</i><i>✿</i><i>✦</i><i>✿</i></div>
  <div class="layer layer-one"><span class="cake-drips">●　●　●　●　●　●</span></div><div class="layer layer-two"></div>
  <div class="cake-decoration">✿　✧　✿</div><div class="plate"></div>
 </div>
 <p class="mic-status" *ngIf="s.candleBlown">Wish made! ✨</p><div class="button-pair"><button class="btn btn-primary" (click)="blow()" [disabled]="s.candleBlown">🕯️ Blow the candle</button></div>
 <button class="btn btn-primary next-step-btn" *ngIf="s.candleBlown" routerLink="/roses">My wish is made — next →</button></section>
 <app-confetti *ngIf="confettiVisible"></app-confetti>`
})
export class CakePage {
 confettiVisible=false;
 constructor(public s:BirthdayState){}
 blow():void {
  if(this.s.candleBlown)return;
  this.s.candleBlown=true;
  this.confettiVisible=true;
  window.setTimeout(()=>this.confettiVisible=false,2200);
 }
}

@Component({
 selector:'app-roses',standalone:true,imports:[CommonModule,RouterLink],
 template:`<section class="scene roses-scene"><div class="eyebrow">A little something, just for you</div><h1 class="section-title">Your Rose Bouquet 🌹</h1><p class="subtitle">Because you deserve a whole garden of happiness.</p>
 <svg class="bouquet-art" viewBox="0 0 480 440" role="img" aria-label="A full bouquet of red roses wrapped with a ribbon">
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
  <g filter="drop-shadow(0 5px 3px #8f334033)">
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
 <div class="rose-notes"><span class="note note-one">Good friends, best memories ✦</span><span class="note note-two">Cafe hops & silly jokes</span><span class="note note-three">Happy Birthday, {{s.name}}!</span><span class="note note-four">Here's to many more laughs ✿</span><span class="note note-five">Your friendship is a gift</span></div>
 <button class="btn btn-primary" routerLink="/memories">A walk down memory lane →</button></section>`
})
export class RosesPage { constructor(public s:BirthdayState){} }

@Component({
 selector:'app-memories',standalone:true,imports:[CommonModule,RouterLink],
 template:`<section class="scene memories-scene"><div class="eyebrow">The moments that matter</div><h1 class="section-title">A little memory lane</h1><p class="subtitle">Add your favourite camera-roll photos and turn them into a keepsake.</p>
 <label class="upload-button">＋ Add photos from your device<input type="file" accept="image/*" multiple (change)="pick($event)"></label>
 <div class="memory-carousel" *ngIf="currentPhoto as photo">
  <button class="carousel-arrow previous" (click)="previous()" aria-label="Previous memory">‹</button>
  <figure class="memory-slide">
   <img [src]="photo.url" [alt]="photo.name">
   <figcaption>{{photo.name}}</figcaption>
   <button class="remove-photo" *ngIf="currentIndex >= memoryPhotos.length" (click)="removeCurrentUpload()" aria-label="Remove this uploaded photo">×</button>
  </figure>
  <button class="carousel-arrow next" (click)="next()" aria-label="Next memory">›</button>
 </div>
 <p class="carousel-count" *ngIf="currentPhoto">{{currentIndex + 1}} / {{allPhotos.length}} memories</p>
 <p class="photo-note">Photos are previewed locally in your browser; they aren't uploaded.</p><button class="btn btn-primary" routerLink="/letter">A birthday message →</button></section>`
})
export class MemoriesPage {
 readonly memoryPhotos=[
  {url:'/img/img.jpeg',name:'A favorite memory'},
  {url:'/img/img1.png',name:'A special moment'},
  {url:'/img/img2.jpg',name:'A day to remember'},
  {url:'/img/img3.jpeg',name:'A little happiness'},
  {url:'/img/img4.jpg',name:'One for the scrapbook'},
  {url:'/img/img5.jpg',name:'A memory to keep'},
  {url:'/img/img6.jpeg',name:'Good times together'},
  {url:'/img/img7.jpeg',name:'A lovely moment'},
  {url:'/img/img8.jpeg',name:'Another happy memory'},
  {url:'/img/img9.jpeg',name:'A moment worth keeping'},
 ];
 currentIndex=0;
 get allPhotos(){return [...this.memoryPhotos,...this.s.photos];}
 get currentPhoto(){return this.allPhotos[this.currentIndex];}

 constructor(public s:BirthdayState){}
 previous():void {this.currentIndex=(this.currentIndex-1+this.allPhotos.length)%this.allPhotos.length;}
 next():void {this.currentIndex=(this.currentIndex+1)%this.allPhotos.length;}
 removeCurrentUpload():void {
  const uploadedIndex=this.currentIndex-this.memoryPhotos.length;
  if(uploadedIndex<0)return;
  this.s.photos.splice(uploadedIndex,1);
  this.currentIndex=Math.min(this.currentIndex,this.allPhotos.length-1);
 }
 pick(e:Event):void {
  const input=e.target as HTMLInputElement;
  const previousCount=this.s.photos.length;
  this.s.addPhotos(input.files);
  input.value='';
  this.currentIndex=this.memoryPhotos.length+previousCount;
 }
}

@Component({
 selector:'app-letter',standalone:true,imports:[CommonModule,RouterLink],
 template:`<section class="scene letter-scene"><div class="eyebrow">A birthday message for a friend</div><h1 class="section-title">A little note for you</h1><p class="subtitle">A few birthday wishes for an amazing friend.</p>
 <div class="envelope" [class.open]="s.messageRevealed" role="img" aria-label="A sealed birthday letter that opens to reveal a message for a friend">
  <div class="envelope-back"></div>
  <div class="letter-paper"><span class="letter-paper-rule"></span><div class="letter-seal-mark">✿</div><p class="letter-greeting">Dear {{s.name}},</p><p>A little note for a great friend…</p><p class="letter-sign">Open when you're ready ✦</p></div>
  <div class="envelope-side-folds"></div>
  <div class="envelope-bottom-fold"></div>
  <div class="envelope-flap"></div>
  <div class="envelope-seal" aria-hidden="true"><span>✿</span></div>
  <span class="envelope-sparkle sparkle-one" aria-hidden="true">✦</span><span class="envelope-sparkle sparkle-two" aria-hidden="true">✧</span>
 </div>
 <button class="btn btn-primary reveal-btn" *ngIf="!s.messageRevealed" (click)="s.messageRevealed=true">✉ Reveal my message</button>
 <article class="message-scroll" *ngIf="s.messageRevealed">
  <header class="letter-card-header"><span>✿ &nbsp; A LITTLE NOTE FOR A FRIEND &nbsp; ✿</span><span class="letter-card-mark">✦</span></header>
  <div class="letter-card-body">
  <h2>Dear Aakanksha,</h2>
  <p>Some people come into our lives and make ordinary moments a little more special. You're definitely one of those people.</p>
  <p>I just wanted to take a moment to tell you how much I appreciate having you as a friend. From our random conversations and silly jokes to spontaneous late-night meetups and cafe hopping, it's these little moments that make a friendship memorable.</p>
  <p>No matter where life takes us or how busy things get, I hope we always find reasons to laugh, catch up, and make many more memories together.</p>
  <p>Take care of yourself, keep shining, and never forget that you have a friend who genuinely wishes nothing but the best for you.</p>
  <p class="letter-ps"><strong>P.S.</strong> Please reply to messages instead of leaving them on seen. It's a bad habit, XD. 😂</p>
  <div class="letter-signoff"><p>With lots of good wishes,</p><p><strong>Enjoy your birthday! ✦</strong></p></div>
  </div>
  <footer class="letter-card-footer">Made for a truly wonderful friend</footer>
 </article>
 <button class="btn btn-primary" *ngIf="s.messageRevealed" routerLink="/celebration">One last thing →</button></section>`
})
export class LetterPage {
 constructor(public s:BirthdayState){}
}

@Component({
 selector:'app-celebration',standalone:true,imports:[CommonModule],
 template:`<section class="scene final-scene"><div class="final-sticker">🐻　🐰</div><div class="eyebrow">Celebrating a wonderful friend</div><h1>Best wishes<br><em>for you, {{s.name}}!</em></h1><p class="subtitle">May your day be full of smiles, surprises and all your favourite things.</p><div class="final-sparkle" aria-hidden="true">✦</div><button class="btn btn-primary" (click)="replay()">Replay your surprise ↻</button></section>`
})
export class CelebrationPage { constructor(public s:BirthdayState,private router:Router){} replay(){this.s.reset();this.router.navigateByUrl('/welcome');} }
