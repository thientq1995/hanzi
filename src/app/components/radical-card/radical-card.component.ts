import { Component, Input } from '@angular/core';
import { Radical } from '../../data/radicals';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RadicalService } from '../../services/radical.service';

@Component({
  selector: 'app-radical-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div [routerLink]="['/radical', radical.id]" 
         class="card relative flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-duo-green transition-all h-full">
      
      <!-- Favorite Star -->
      <button (click)="toggleFavorite($event)" 
              class="absolute top-2 left-2 text-lg transition-transform active:scale-125 z-10">
        {{ isFavorite ? '⭐' : '☆' }}
      </button>

      <div class="text-4xl font-han mb-1 text-gray-800 dark:text-gray-100">{{ radical.radical }}</div>
      <div class="text-sm font-bold text-gray-500">{{ radical.pinyin }}</div>
      <div class="text-xs text-gray-400 line-clamp-1 text-center">{{ radical.meaningVi }}</div>
      <div class="absolute top-2 right-2 bg-gray-100 dark:bg-slate-700 px-2 py-0.5 rounded-full text-[10px] text-gray-400 font-bold">
        {{ radical.strokes }} nét
      </div>
    </div>
  `,
  styleUrl: './radical-card.component.scss'
})
export class RadicalCardComponent {
  @Input({ required: true }) radical!: Radical;

  constructor(private radicalService: RadicalService) {}

  get isFavorite(): boolean {
    return this.radicalService.isFavorite(this.radical.id);
  }

  toggleFavorite(event: Event) {
    event.stopPropagation();
    this.radicalService.toggleFavorite(this.radical.id);
  }
}
