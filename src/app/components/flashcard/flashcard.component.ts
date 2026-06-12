import { Component, OnInit } from '@angular/core';
import { RadicalService } from '../../services/radical.service';
import { Radical } from '../../data/radicals';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-flashcard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-[calc(100vh-180px)] md:h-[calc(100vh-160px)] flex flex-col space-y-4 md:space-y-6">
      <div class="flex justify-between items-center px-2">
        <span class="font-black text-gray-400 text-sm uppercase tracking-widest">Thẻ {{ currentIndex + 1 }} / {{ radicals.length }}</span>
        <button (click)="shuffle()" class="text-sm font-black text-duo-green uppercase tracking-widest">Trộn lại</button>
      </div>

      <!-- Flashcard Container -->
      <div class="flex-grow perspective-1000">
        <div class="relative w-full h-full transition-transform duration-500 transform-style-3d cursor-pointer"
             [class.rotate-y-180]="isFlipped"
             (click)="isFlipped = !isFlipped">
          
          <!-- Front Side -->
          <div class="absolute inset-0 backface-hidden card flex items-center justify-center text-[120px] md:text-9xl font-han bg-white shadow-xl border-2 border-gray-100 dark:border-slate-700">
            {{ currentRadical?.radical }}
          </div>

          <!-- Back Side -->
          <div class="absolute inset-0 backface-hidden rotate-y-180 card flex flex-col items-center justify-center space-y-4 bg-white shadow-xl border-2 border-duo-green dark:bg-slate-800">
            <div class="text-4xl font-han text-gray-400 mb-2">{{ currentRadical?.radical }}</div>
            <div class="text-5xl font-black text-duo-green uppercase">{{ currentRadical?.pinyin }}</div>
            <div class="text-2xl text-gray-600 dark:text-gray-300 font-medium text-center px-6">{{ currentRadical?.meaningVi }}</div>
            <div class="text-sm font-bold text-gray-400 bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full">
              {{ currentRadical?.strokes }} nét
            </div>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="grid grid-cols-2 gap-3 md:gap-4 h-16 md:h-20">
        <button (click)="answer(false)" class="btn bg-white border-2 border-red-200 text-red-500 hover:bg-red-50 shadow-red-100 dark:bg-slate-800 dark:border-red-900/50">
          ❌ Quên rồi
        </button>
        <button (click)="answer(true)" class="btn bg-white border-2 border-green-200 text-green-500 hover:bg-green-50 shadow-green-100 dark:bg-slate-800 dark:border-green-900/50">
          ✅ Nhớ rồi
        </button>
      </div>
    </div>
  `,
  styleUrl: './flashcard.component.scss'
})
export class FlashcardComponent implements OnInit {
  radicals: Radical[] = [];
  currentIndex = 0;
  isFlipped = false;

  get currentRadical() {
    return this.radicals[this.currentIndex];
  }

  constructor(private radicalService: RadicalService) {}

  ngOnInit() {
    this.radicals = [...this.radicalService.getRadicals()];
    this.shuffle();
  }

  shuffle() {
    this.radicals.sort(() => Math.random() - 0.5);
    this.currentIndex = 0;
    this.isFlipped = false;
  }

  answer(correct: boolean) {
    if (this.currentRadical) {
      this.radicalService.updateFlashcardScore(this.currentRadical.id, correct);
    }
    this.nextCard();
  }

  nextCard() {
    this.isFlipped = false;
    setTimeout(() => {
      this.currentIndex = (this.currentIndex + 1) % this.radicals.length;
    }, 150);
  }
}
