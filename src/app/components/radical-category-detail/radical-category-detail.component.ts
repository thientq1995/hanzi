import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RadicalService } from '../../services/radical.service';
import { RadicalCategory } from '../../data/categories';
import { Radical } from '../../data/radicals';

@Component({
  selector: 'app-radical-category-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="category" class="space-y-8 animate-in fade-in duration-500 pb-12">
      <!-- Header -->
      <div class="flex items-center gap-4">
        <a routerLink="/categories" class="text-3xl hover:scale-110 transition-transform">🔙</a>
        <div class="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-md"
             [style.backgroundColor]="category.color + '22'"
             [style.color]="category.color">
          {{ category.icon }}
        </div>
        <div>
          <h2 class="text-3xl font-black text-gray-800 dark:text-white">{{ category.name }}</h2>
          <p class="text-gray-500 dark:text-gray-400 text-sm">{{ category.description }}</p>
        </div>
      </div>

      <!-- Action Buttons (Duo style) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button [routerLink]="['/quiz', category.id]" 
                class="btn py-5 text-lg flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50">
          <span>📝</span> Làm Quiz ôn tập
        </button>
        <button [routerLink]="['/radical', radicals[0]?.id]"
                class="btn btn-primary py-5 text-lg flex items-center justify-center gap-3"
                [style.backgroundColor]="category.color">
          <span>▶️</span> Học toàn bộ nhóm
        </button>
      </div>

      <!-- Radicals List in Category -->
      <div class="space-y-4">
        <h3 class="text-xl font-black text-gray-700 dark:text-gray-200 uppercase tracking-widest">Bộ thủ trong nhóm</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div *ngFor="let r of radicals" 
               [routerLink]="['/radical', r.id]"
               class="card p-4 flex items-center gap-4 cursor-pointer hover:border-duo-green transition-all group">
            <div class="text-4xl font-han text-gray-800 dark:text-white group-hover:scale-110 transition-transform">
              {{ r.radical }}
            </div>
            <div class="flex-grow">
              <div class="font-black text-gray-800 dark:text-white">{{ r.pinyin | uppercase }}</div>
              <div class="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{{ r.meaningVi }}</div>
            </div>
            <div class="text-xs font-bold text-gray-300">{{ r.strokes }} nét</div>
            <div *ngIf="isLearned(r.id)" class="text-duo-green text-xl">✅</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './radical-category-detail.component.scss'
})
export class RadicalCategoryDetailComponent implements OnInit {
  category?: RadicalCategory;
  radicals: Radical[] = [];
  learnedIds: number[] = [];

  constructor(
    private route: ActivatedRoute,
    private radicalService: RadicalService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.category = this.radicalService.getCategoryById(id);
      if (this.category) {
        this.radicals = this.radicalService.getRadicalsByCategory(id);
      }
    });

    this.radicalService.progress$.subscribe(p => {
      this.learnedIds = p.learnedIds;
    });
  }

  isLearned(id: number): boolean {
    return this.learnedIds.includes(id);
  }
}
