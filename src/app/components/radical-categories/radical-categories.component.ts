import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RadicalService } from '../../services/radical.service';
import { RadicalCategory } from '../../data/categories';
import { RadicalCategoryCardComponent } from '../radical-category-card/radical-category-card.component';

@Component({
  selector: 'app-radical-categories',
  standalone: true,
  imports: [CommonModule, RadicalCategoryCardComponent],
  template: `
    <div class="space-y-8 animate-in slide-in-from-bottom duration-500">
      <div class="space-y-2">
        <h2 class="text-3xl font-black text-gray-800 dark:text-white">Khám phá theo nhóm</h2>
        <p class="text-gray-500 dark:text-gray-400">Học các bộ thủ có cùng ý nghĩa để ghi nhớ nhanh hơn.</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <app-radical-category-card *ngFor="let cat of categories" [category]="cat"></app-radical-category-card>
      </div>
    </div>
  `,
  styleUrl: './radical-categories.component.scss'
})
export class RadicalCategoriesComponent implements OnInit {
  categories: RadicalCategory[] = [];

  constructor(private radicalService: RadicalService) {}

  ngOnInit() {
    this.categories = this.radicalService.getCategories();
  }
}
