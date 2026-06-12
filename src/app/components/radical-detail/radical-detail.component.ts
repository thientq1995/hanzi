import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RadicalService } from '../../services/radical.service';
import { Radical } from '../../data/radicals';
import { CommonModule } from '@angular/common';
import { StrokeOrderAnimationComponent } from '../stroke-order-animation/stroke-order-animation.component';

@Component({
  selector: 'app-radical-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, StrokeOrderAnimationComponent],
  template: `
    <div *ngIf="radical" class="space-y-8 animate-in fade-in duration-500">
      <!-- Back Button -->
      <a routerLink="/radicals" class="inline-flex items-center text-gray-400 font-bold hover:text-duo-green transition-colors">
        <span class="mr-2">←</span> Back to list
      </a>

      <!-- Radical Info Card -->
      <div class="card p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 relative">
        <!-- Favorite Star -->
        <button (click)="toggleFavorite()" 
                class="absolute top-4 right-4 text-2xl md:text-3xl transition-transform active:scale-125 z-10">
          {{ isFavorite ? '⭐' : '☆' }}
        </button>

        <div class="text-8xl md:text-9xl font-han text-gray-800 dark:text-white">{{ radical.radical }}</div>
        <div class="flex-grow space-y-2 text-center md:text-left">
          <div class="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-4">
            <h2 class="text-3xl md:text-4xl font-black text-duo-green uppercase tracking-wide">{{ radical.pinyin }}</h2>
            <div class="bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold text-gray-500 dark:text-gray-300 w-fit mx-auto md:mx-0">
              {{ radical.strokes }} nét
            </div>
          </div>
          <p class="text-lg md:text-xl text-gray-500 dark:text-gray-400 font-medium">{{ radical.meaningVi }}</p>
        </div>
      </div>

      <!-- Stroke Order Animation Section -->
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-black text-gray-700 dark:text-gray-200 uppercase tracking-widest">Thứ tự nét viết</h3>
          <span *ngIf="!radical.strokeOrder" class="text-[10px] bg-yellow-100 text-yellow-600 px-2 py-0.5 rounded font-bold">SOON</span>
        </div>
        
        <div *ngIf="radical.strokeOrder; else noAnimation" class="card p-6">
          <app-stroke-order-animation [strokeOrder]="radical.strokeOrder"></app-stroke-order-animation>
        </div>
        
        <ng-template #noAnimation>
          <div class="card p-12 flex flex-col items-center justify-center text-center space-y-4 border-dashed border-2">
            <div class="text-4xl opacity-20 font-han">{{ radical.radical }}</div>
            <p class="text-gray-400 italic">Dữ liệu thứ tự nét đang được cập nhật...</p>
          </div>
        </ng-template>
      </div>

      <!-- Examples Section -->
      <div class="space-y-4">
        <h3 class="text-xl font-black text-gray-700 dark:text-gray-200 uppercase tracking-widest">Ví dụ chữ Hán</h3>
        <div class="grid grid-cols-3 gap-4">
          <div *ngFor="let ex of radical.examples" class="card flex items-center justify-center p-6 text-4xl font-han hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors cursor-default">
            {{ ex }}
          </div>
        </div>
      </div>

      <!-- Action Button -->
      <div class="pt-8">
        <a [routerLink]="['/practice', radical.id]" class="btn btn-primary w-full py-5 text-xl flex items-center justify-center gap-3">
          <span>🖌️</span> Luyện viết ngay
        </a>
      </div>
    </div>
  `,
  styleUrl: './radical-detail.component.scss'
})
export class RadicalDetailComponent implements OnInit {
  radical?: Radical;

  constructor(
    private route: ActivatedRoute,
    private radicalService: RadicalService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.radical = this.radicalService.getRadicalById(id);
      if (this.radical) {
        this.radicalService.markAsLearned(id);
      }
    });
  }

  get isFavorite(): boolean {
    return this.radical ? this.radicalService.isFavorite(this.radical.id) : false;
  }

  toggleFavorite() {
    if (this.radical) {
      this.radicalService.toggleFavorite(this.radical.id);
    }
  }
}
