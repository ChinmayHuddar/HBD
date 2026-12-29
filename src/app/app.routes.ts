import { inject } from '@angular/core';
import { CanActivateFn, Routes, Router } from '@angular/router';
import {
  CakePage,
  BirthdayPage,
  EndingPage,
  FriendshipNotesPage,
  LetterPage,
  LoadingPage,
  RosesPage,
  UnlockPage,
  WrappedPage,
} from './soukhya-pages';
import { FriendsShowPage } from './friends-show.page';
import { ShowsCatalogPage } from './shows-catalog.page';
import { SoukhyaState } from './soukhya-state.service';

const requiresUnlock: CanActivateFn = () => {
  const state = inject(SoukhyaState);
  return state.unlocked || inject(Router).parseUrl('/welcome');
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'welcome' },
  { path: 'welcome', component: UnlockPage },
  { path: 'loading', component: LoadingPage, canActivate: [requiresUnlock] },
  { path: 'wrapped', component: WrappedPage, canActivate: [requiresUnlock] },
  { path: 'shows', component: ShowsCatalogPage, canActivate: [requiresUnlock] },
  { path: 'shows/:showId', component: FriendsShowPage, canActivate: [requiresUnlock] },
  { path: 'trailer', redirectTo: 'shows/friends', pathMatch: 'full' },
  { path: 'story/:chapter', redirectTo: 'shows/friends', pathMatch: 'full' },
  { path: 'birthday', component: BirthdayPage, canActivate: [requiresUnlock] },
  { path: 'wishes', redirectTo: 'shows/friends', pathMatch: 'full' },
  { path: 'cake', component: CakePage, canActivate: [requiresUnlock] },
  { path: 'roses', component: RosesPage, canActivate: [requiresUnlock] },
  { path: 'keepsakes', component: FriendshipNotesPage, canActivate: [requiresUnlock] },
  { path: 'letter', component: LetterPage, canActivate: [requiresUnlock] },
  { path: 'ending', component: EndingPage, canActivate: [requiresUnlock] },
  { path: '**', redirectTo: 'welcome' },
];
