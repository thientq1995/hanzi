import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StrokeOrder, Stroke } from '../../data/radicals';

@Component({
  selector: 'app-stroke-order-animation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center space-y-6">
      <!-- SVG Display -->
      <div class="relative w-64 h-64 bg-white dark:bg-slate-800 rounded-3xl border-2 border-gray-100 dark:border-slate-700 shadow-inner overflow-hidden flex items-center justify-center">
        <!-- Grid lines for better visualization -->
        <div class="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none">
          <div class="border-r border-b border-gray-100 dark:border-slate-700/50 border-dashed"></div>
          <div class="border-b border-gray-100 dark:border-slate-700/50 border-dashed"></div>
          <div class="border-r border-gray-100 dark:border-slate-700/50 border-dashed"></div>
          <div></div>
        </div>

        <svg viewBox="0 0 100 100" class="w-48 h-48 transform scale-110">
          <!-- Layer 1: Ghost/Template (All strokes in very light gray) -->
          <path *ngFor="let s of strokeOrder.strokes" 
                [attr.d]="s.path" 
                class="stroke-gray-100 dark:stroke-slate-700/30" 
                stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Layer 2: Completed strokes (Stay visible in a distinct color) -->
          <path *ngFor="let s of completedStrokes" 
                [attr.d]="s.path" 
                class="stroke-gray-400 dark:stroke-slate-400" 
                stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          
          <!-- Layer 3: Current animated stroke (Drawn in green) -->
          <ng-container *ngIf="currentStroke; let stroke">
            <path [attr.d]="stroke.path" 
                  class="stroke-duo-green" 
                  stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"
                  [style.stroke-dasharray]="dashArray"
                  [style.stroke-dashoffset]="dashOffset"
                  [style.transition]="isManual ? 'none' : 'stroke-dashoffset ' + animationDuration + 'ms linear'" />

            <!-- Stroke number indicator -->
            <text [attr.x]="getStartPoint(stroke.path).x" 
                  [attr.y]="getStartPoint(stroke.path).y - 5" 
                  class="fill-duo-green text-[8px] font-black italic animate-bounce">
              {{ stroke.order }}
            </text>
          </ng-container>
        </svg>

        <!-- Hint Overlay -->
        <div *ngIf="currentStroke; let stroke" class="absolute bottom-4 px-4 text-center">
          <span *ngIf="stroke.hint" class="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            {{ stroke.hint }}
          </span>
        </div>
      </div>

      <!-- Controls -->
      <div class="w-full space-y-4">
        <!-- Playback Controls -->
        <div class="flex items-center justify-center gap-4">
          <button (click)="previousStroke()" class="btn btn-secondary p-3">⏮️</button>
          <button (click)="togglePlay()" class="btn btn-primary px-8 py-3 text-xl">
            {{ isPlaying ? '⏸️ Pause' : '▶️ Play' }}
          </button>
          <button (click)="nextStroke()" class="btn btn-secondary p-3">⏭️</button>
          <button (click)="replay()" class="btn btn-secondary p-3">🔄</button>
        </div>

        <!-- Speed & Progress -->
        <div class="flex flex-col gap-3 px-4">
          <div class="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
            <span>Speed: {{ speedLabel }}</span>
            <span>Stroke: {{ currentStrokeIndex + 1 }} / {{ strokeOrder.totalStrokes }}</span>
          </div>
          <div class="flex gap-2">
            <button *ngFor="let s of speeds" 
                    (click)="setSpeed(s.value)"
                    [class.btn-primary]="animationSpeed === s.value"
                    [class.btn-secondary]="animationSpeed !== s.value"
                    class="btn flex-1 py-1 text-[10px]">
              {{ s.label }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './stroke-order-animation.component.scss'
})
export class StrokeOrderAnimationComponent implements OnInit, OnDestroy {
  @Input({ required: true }) strokeOrder!: StrokeOrder;

  currentStrokeIndex = 0;
  isPlaying = false;
  isManual = false;
  animationSpeed = 1000; // ms per stroke
  dashArray = '1000';
  dashOffset = '1000';
  animationDuration = 1000;

  speeds = [
    { label: '🐢 Slow', value: 2000 },
    { label: '🚶 Med', value: 1000 },
    { label: '⚡ Fast', value: 400 }
  ];

  private timer: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.resetAnimation();
    // Auto-play on load
    setTimeout(() => this.togglePlay(), 500);
  }

  ngOnDestroy() {
    this.stopTimer();
  }

  get currentStroke(): Stroke | undefined {
    return this.strokeOrder.strokes[this.currentStrokeIndex];
  }

  get completedStrokes(): Stroke[] {
    return this.strokeOrder.strokes.slice(0, this.currentStrokeIndex);
  }

  get speedLabel(): string {
    return this.speeds.find(s => s.value === this.animationSpeed)?.label.split(' ')[1] || 'Med';
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    if (this.isPlaying) {
      this.animate();
    } else {
      this.stopTimer();
    }
  }

  replay() {
    this.stopTimer();
    this.currentStrokeIndex = 0;
    this.resetAnimation();
    this.isPlaying = true;
    this.animate();
  }

  nextStroke() {
    this.stopTimer();
    this.isPlaying = false;
    this.isManual = true;
    if (this.currentStrokeIndex < this.strokeOrder.totalStrokes - 1) {
      this.currentStrokeIndex++;
      this.resetAnimation();
    }
  }

  previousStroke() {
    this.stopTimer();
    this.isPlaying = false;
    this.isManual = true;
    if (this.currentStrokeIndex > 0) {
      this.currentStrokeIndex--;
      this.resetAnimation();
    }
  }

  setSpeed(speed: number) {
    this.animationSpeed = speed;
    if (this.isPlaying) {
      this.stopTimer();
      this.animate();
    }
  }

  private animate() {
    this.isManual = false;
    this.animationDuration = this.animationSpeed;
    this.dashOffset = '0';
    this.cdr.detectChanges();

    this.timer = setTimeout(() => {
      if (this.currentStrokeIndex < this.strokeOrder.totalStrokes - 1) {
        this.currentStrokeIndex++;
        this.resetAnimation();
        this.animate();
      } else {
        this.isPlaying = false;
        this.cdr.detectChanges();
      }
    }, this.animationSpeed + 200); // 200ms pause between strokes
  }

  private resetAnimation() {
    this.dashOffset = '1000';
    this.dashArray = '1000';
    this.cdr.detectChanges();
  }

  private stopTimer() {
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  getStartPoint(path: string): { x: number, y: number } {
    // Simple parser for M x,y
    const match = path.match(/M\s*([\d.]+),([\d.]+)/);
    if (match) {
      return { x: parseFloat(match[1]), y: parseFloat(match[2]) };
    }
    return { x: 0, y: 0 };
  }
}
