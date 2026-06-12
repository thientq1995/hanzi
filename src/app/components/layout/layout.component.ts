import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen flex flex-col">
      <!-- Top Header -->
      <header class="bg-white border-b border-gray-200 dark:bg-slate-800 dark:border-slate-700 sticky top-0 z-50">
        <div class="max-w-5xl mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
          <div class="flex items-center gap-8">
            <div class="flex items-baseline gap-2">
              <h1 routerLink="/" class="text-xl md:text-2xl font-black text-duo-green tracking-tight cursor-pointer">HanziMaster</h1>
              <span class="text-[10px] font-black bg-duo-green/10 text-duo-green px-1.5 py-0.5 rounded-md">v1.1</span>
            </div>
            
            <!-- Desktop Nav -->
            <nav class="hidden md:flex items-center gap-6">
              <a routerLink="/dashboard" routerLinkActive="text-duo-green" 
                 class="text-sm font-black text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest">🏠 Home</a>
              <a routerLink="/categories" routerLinkActive="text-duo-green"
                 class="text-sm font-black text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest">📚 Groups</a>
              <a routerLink="/radicals" routerLinkActive="text-duo-green"
                 class="text-sm font-black text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest">📜 All</a>
              <a routerLink="/flashcards" routerLinkActive="text-duo-green"
                 class="text-sm font-black text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest">🗂️ Cards</a>
            </nav>
          </div>

          <div class="flex items-center gap-2 md:gap-4">
            <button (click)="toggleDarkMode()" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
              <span class="text-lg md:text-xl">🌓</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-grow max-w-5xl mx-auto w-full p-4 pb-28 md:pb-6">
        <router-outlet></router-outlet>
      </main>

      <!-- Bottom Nav (Mobile-only) -->
      <nav class="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-200 dark:bg-slate-800/80 dark:border-slate-700 h-20 md:hidden z-50 safe-area-bottom">
        <div class="max-w-5xl mx-auto px-6 h-full flex items-center justify-between">
          <a routerLink="/dashboard" routerLinkActive="active" 
             class="nav-item">
            <span class="text-2xl">🏠</span>
            <span class="label">Home</span>
          </a>
          <a routerLink="/categories" routerLinkActive="active"
             class="nav-item">
            <span class="text-2xl">📚</span>
            <span class="label">Groups</span>
          </a>
          <a routerLink="/radicals" routerLinkActive="active"
             class="nav-item">
            <span class="text-2xl">📜</span>
            <span class="label">All</span>
          </a>
          <a routerLink="/flashcards" routerLinkActive="active"
             class="nav-item">
            <span class="text-2xl">🗂️</span>
            <span class="label">Cards</span>
          </a>
        </div>
      </nav>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .nav-item {
      @apply flex flex-col items-center gap-1 text-gray-400 transition-colors duration-200;
      &.active {
        @apply text-duo-green scale-110;
      }
      .label {
        @apply font-black text-[10px] uppercase tracking-wider;
      }
    }
    .safe-area-bottom {
      padding-bottom: env(safe-area-inset-bottom);
    }
  `]
})
export class LayoutComponent {
  toggleDarkMode() {
    document.body.classList.toggle('dark');
  }
}
