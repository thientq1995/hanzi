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
        <div class="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div class="flex items-center gap-8">
            <div class="flex items-baseline gap-2">
              <h1 routerLink="/" class="text-2xl font-black text-duo-green tracking-tight cursor-pointer">HanziMaster</h1>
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

          <div class="flex items-center gap-4">
            <button (click)="toggleDarkMode()" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700">
              <span class="text-xl">🌓</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-grow max-w-5xl mx-auto w-full p-4 pb-24 md:pb-4">
        <router-outlet></router-outlet>
      </main>

      <!-- Bottom Nav (Mobile-first) -->
      <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 dark:bg-slate-800 dark:border-slate-700 h-20 md:h-auto md:relative md:border-t-0 md:bg-transparent">
        <div class="max-w-5xl mx-auto px-4 h-full flex items-center justify-around md:justify-center md:gap-8">
          <a routerLink="/dashboard" routerLinkActive="text-duo-green" 
             class="flex flex-col items-center gap-1 text-gray-400 font-bold text-[10px] uppercase tracking-wider">
            <span class="text-2xl">🏠</span>
            <span>Home</span>
          </a>
          <a routerLink="/categories" routerLinkActive="text-duo-green"
             class="flex flex-col items-center gap-1 text-gray-400 font-bold text-[10px] uppercase tracking-wider">
            <span class="text-2xl">📚</span>
            <span>Groups</span>
          </a>
          <a routerLink="/radicals" routerLinkActive="text-duo-green"
             class="flex flex-col items-center gap-1 text-gray-400 font-bold text-[10px] uppercase tracking-wider">
            <span class="text-2xl">📜</span>
            <span>All</span>
          </a>
          <a routerLink="/flashcards" routerLinkActive="text-duo-green"
             class="flex flex-col items-center gap-1 text-gray-400 font-bold text-[10px] uppercase tracking-wider">
            <span class="text-2xl">🗂️</span>
            <span>Cards</span>
          </a>
        </div>
      </nav>
    </div>
  `,
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  toggleDarkMode() {
    document.body.classList.toggle('dark');
  }
}
