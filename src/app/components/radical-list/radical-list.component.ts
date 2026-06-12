import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RadicalCardComponent } from '../radical-card/radical-card.component';
import { RadicalService } from '../../services/radical.service';
import { Radical } from '../../data/radicals';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-radical-list',
  standalone: true,
  imports: [CommonModule, RadicalCardComponent, FormsModule],
  template: `
    <div class="space-y-6">
      <!-- Search & Filters -->
      <div class="space-y-4">
        <div class="relative">
          <input type="text" [(ngModel)]="searchTerm" (input)="filterRadicals()"
                 placeholder="Search by radical, pinyin, or meaning..."
                 class="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-duo-green focus:outline-none dark:bg-slate-800 dark:border-slate-700">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
        </div>

        <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button (click)="toggleOnlyFavorites()"
                  [class.btn-primary]="onlyFavorites"
                  [class.btn-secondary]="!onlyFavorites"
                  class="btn text-xs whitespace-nowrap">
            ⭐ Yêu thích
          </button>
          <div class="w-px h-6 bg-gray-200 dark:bg-slate-700 mx-1"></div>
          <button *ngFor="let s of strokeFilters" 
                  (click)="toggleStrokeFilter(s)"
                  [class.btn-primary]="selectedStrokes.includes(s)"
                  [class.btn-secondary]="!selectedStrokes.includes(s)"
                  class="btn text-xs whitespace-nowrap">
            {{ s }} nét
          </button>
        </div>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 md:gap-4">
        <app-radical-card *ngFor="let r of filteredRadicals" [radical]="r"></app-radical-card>
      </div>

      <!-- Empty State -->
      <div *ngIf="filteredRadicals.length === 0" class="text-center py-20">
        <div class="text-6xl mb-4">🤷</div>
        <h3 class="text-xl font-bold text-gray-500">No radicals found</h3>
        <p class="text-gray-400">Try adjusting your search or filters</p>
      </div>
    </div>
  `,
  styleUrl: './radical-list.component.scss'
})
export class RadicalListComponent implements OnInit {
  allRadicals: Radical[] = [];
  filteredRadicals: Radical[] = [];
  searchTerm: string = '';
  selectedStrokes: number[] = [];
  strokeFilters: number[] = [];
  onlyFavorites: boolean = false;

  constructor(private radicalService: RadicalService) {}

  ngOnInit() {
    this.allRadicals = this.radicalService.getRadicals();
    this.filteredRadicals = [...this.allRadicals];
    this.strokeFilters = [...new Set(this.allRadicals.map(r => r.strokes))].sort((a, b) => a - b);
  }

  filterRadicals() {
    this.filteredRadicals = this.allRadicals.filter(r => {
      const matchesSearch = !this.searchTerm || 
        r.radical.includes(this.searchTerm) ||
        r.pinyin.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        r.meaningVi.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStrokes = this.selectedStrokes.length === 0 || 
        this.selectedStrokes.includes(r.strokes);

      const matchesFavorites = !this.onlyFavorites || this.radicalService.isFavorite(r.id);

      return matchesSearch && matchesStrokes && matchesFavorites;
    });
  }

  toggleStrokeFilter(stroke: number) {
    if (this.selectedStrokes.includes(stroke)) {
      this.selectedStrokes = this.selectedStrokes.filter(s => s !== stroke);
    } else {
      this.selectedStrokes.push(stroke);
    }
    this.filterRadicals();
  }

  toggleOnlyFavorites() {
    this.onlyFavorites = !this.onlyFavorites;
    this.filterRadicals();
  }
}
