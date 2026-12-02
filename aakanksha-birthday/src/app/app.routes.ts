import { Routes } from '@angular/router';
import { WelcomePage, BalloonsPage, CakePage, RosesPage, MemoriesPage, LetterPage, CelebrationPage } from './pages';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'welcome' },
  { path: 'welcome', component: WelcomePage },
  { path: 'balloons', component: BalloonsPage },
  { path: 'cake', component: CakePage },
  { path: 'roses', component: RosesPage },
  { path: 'memories', component: MemoriesPage },
  { path: 'letter', component: LetterPage },
  { path: 'celebration', component: CelebrationPage },
  { path: '**', redirectTo: 'welcome' }
];
