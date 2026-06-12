import { Component, OnInit } from '@angular/core';
import { RadicalService } from '../../services/radical.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-progress-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-8 animate-in slide-in-from-bottom duration-500">
      <!-- Welcome Header -->
      <div class="flex items-center gap-4">
        <div class="text-5xl">🦉</div>
        <div>
          <h2 class="text-2xl font-black text-gray-800 dark:text-white">Chào bạn!</h2>
          <p class="text-gray-500 dark:text-gray-400">Hôm nay học thêm vài bộ thủ nhé?</p>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 gap-4">
        <div class="card bg-duo-green text-white border-none p-6 flex flex-col items-center justify-center">
          <div class="text-3xl font-black">{{ stats.learnedCount }}</div>
          <div class="text-[10px] uppercase font-bold opacity-80">Bộ đã học</div>
        </div>
        <div class="card bg-duo-blue text-white border-none p-6 flex flex-col items-center justify-center">
          <div class="text-3xl font-black">{{ stats.practicedCount }}</div>
          <div class="text-[10px] uppercase font-bold opacity-80">Bộ đã viết</div>
        </div>
        <div class="card bg-duo-yellow text-white border-none p-6 flex flex-col items-center justify-center">
          <div class="text-3xl font-black">{{ stats.streak }}</div>
          <div class="text-[10px] uppercase font-bold opacity-80">Ngày liên tiếp</div>
        </div>
        <div class="card bg-duo-red text-white border-none p-6 flex flex-col items-center justify-center">
          <div class="text-3xl font-black">{{ stats.needsReview }}</div>
          <div class="text-[10px] uppercase font-bold opacity-80">Cần ôn tập</div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="space-y-4">
        <h3 class="text-lg font-black text-gray-700 dark:text-gray-200 uppercase tracking-wider">Hành động nhanh</h3>
        <div class="space-y-3">
          <a routerLink="/radicals" class="btn btn-secondary w-full py-4 flex items-center justify-between group">
            <span class="flex items-center gap-3">
              <span class="text-2xl">📜</span>
              <span class="text-gray-700">Xem danh sách bộ thủ</span>
            </span>
            <span class="text-gray-300 group-hover:text-duo-green">→</span>
          </a>
          <a routerLink="/flashcards" class="btn btn-secondary w-full py-4 flex items-center justify-between group">
            <span class="flex items-center gap-3">
              <span class="text-2xl">🗂️</span>
              <span class="text-gray-700">Ôn tập Flashcards</span>
            </span>
            <span class="text-gray-300 group-hover:text-duo-green">→</span>
          </a>
        </div>
      </div>

      <!-- Progress Section -->
      <div class="card space-y-4">
        <h3 class="text-sm font-black text-gray-400 uppercase tracking-widest">Tiến độ tổng thể</h3>
        <div class="w-full bg-gray-100 dark:bg-slate-700 h-6 rounded-full overflow-hidden border-2 border-gray-100 dark:border-slate-700">
          <div class="bg-duo-green h-full transition-all duration-1000" 
               [style.width.%]="(stats.learnedCount / stats.totalRadicals) * 100">
          </div>
        </div>
        <div class="flex justify-between text-xs font-bold text-gray-500">
          <span>{{ stats.learnedCount }} / {{ stats.totalRadicals }} bộ thủ</span>
          <span>{{ ((stats.learnedCount / stats.totalRadicals) * 100) | number:'1.0-0' }}%</span>
        </div>
      </div>
    </div>
  `,
  styleUrl: './progress-dashboard.component.scss'
})
export class ProgressDashboardComponent implements OnInit {
  stats = {
    totalRadicals: 0,
    learnedCount: 0,
    practicedCount: 0,
    streak: 0,
    needsReview: 0
  };

  constructor(private radicalService: RadicalService) {}

  ngOnInit() {
    this.radicalService.progress$.subscribe(() => {
      this.stats = this.radicalService.getDashboardStats();
    });
  }
}
