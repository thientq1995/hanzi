import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RadicalCategory } from '../../data/categories';
import { RadicalService } from '../../services/radical.service';

@Component({
  selector: 'app-radical-category-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div [routerLink]="['/category', category.id]" 
         class="card p-6 flex flex-col items-center text-center gap-4 cursor-pointer hover:scale-105 transition-transform duration-300 border-2"
         [style.borderColor]="category.color + '22'">
      
      <!-- Category Icon with Background Circle -->
      <div class="w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-lg mb-2"
           [style.backgroundColor]="category.color + '15'"
           [style.color]="category.color">
        {{ category.icon }}
      </div>

      <div class="space-y-1">
        <h3 class="text-lg font-black text-gray-800 dark:text-white">{{ category.name }}</h3>
        <p class="text-xs text-gray-400 font-bold uppercase tracking-wider">
          {{ progress.learned }} / {{ progress.total }} bộ thủ
        </p>
      </div>

      <!-- Progress Ring/Bar -->
      <div class="w-full h-2 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden border border-gray-50 dark:border-slate-800">
        <div class="h-full transition-all duration-1000"
             [style.width.%]="(progress.learned / progress.total) * 100"
             [style.backgroundColor]="category.color">
        </div>
      </div>
    </div>
  `,
  styleUrl: './radical-category-card.component.scss'
})
export class RadicalCategoryCardComponent implements OnInit {
  @Input({ required: true }) category!: RadicalCategory;
  progress = { learned: 0, total: 0 };

  constructor(private radicalService: RadicalService) {}

  ngOnInit() {
    this.progress = this.radicalService.getCategoryProgress(this.category.id);
  }
}
