import { Routes } from '@angular/router';
import { RadicalListComponent } from './components/radical-list/radical-list.component';
import { RadicalDetailComponent } from './components/radical-detail/radical-detail.component';
import { WritingPracticeComponent } from './components/writing-practice/writing-practice.component';
import { FlashcardComponent } from './components/flashcard/flashcard.component';
import { ProgressDashboardComponent } from './components/progress-dashboard/progress-dashboard.component';

import { RadicalCategoriesComponent } from './components/radical-categories/radical-categories.component';
import { RadicalCategoryDetailComponent } from './components/radical-category-detail/radical-category-detail.component';
import { RadicalCategoryQuizComponent } from './components/radical-category-quiz/radical-category-quiz.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: ProgressDashboardComponent },
  { path: 'categories', component: RadicalCategoriesComponent },
  { path: 'category/:id', component: RadicalCategoryDetailComponent },
  { path: 'quiz/:id', component: RadicalCategoryQuizComponent },
  { path: 'radicals', component: RadicalListComponent },
  { path: 'radical/:id', component: RadicalDetailComponent },
  { path: 'practice/:id', component: WritingPracticeComponent },
  { path: 'flashcards', component: FlashcardComponent },
  { path: '**', redirectTo: 'dashboard' }
];
