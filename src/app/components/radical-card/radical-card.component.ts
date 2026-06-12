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
         class="card relative flex flex-col items-center justify-center gap-1 md:gap-2 cursor-pointer hover:border-duo-green transition-all h-24 md:h-32">
      
      <!-- Favorite Star -->
      <button (click)="toggleFavorite($event)" 
              class="absolute top-1 left-1 md:top-2 md:left-2 text-base md:text-lg transition-transform active:scale-125 z-10">
        {{ isFavorite ? '⭐' : '☆' }}
      </button>

      <div class="text-3xl md:text-4xl font-han text-gray-800 dark:text-gray-100">{{ radical.radical }}</div>
      <div class="text-[10px] md:text-sm font-bold text-gray-500">{{ radical.pinyin }}</div>
      <div class="hidden md:block text-xs text-gray-400 line-clamp-1 text-center px-1">{{ radical.meaningVi }}</div>
      
      <div class="absolute top-1 right-1 md:top-2 md:right-2 bg-gray-100 dark:bg-slate-700 px-1.5 py-0.5 rounded-full text-[8px] md:text-[10px] text-gray-400 font-bold">
        {{ radical.strokes }}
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
