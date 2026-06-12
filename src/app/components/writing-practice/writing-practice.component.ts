import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RadicalService } from '../../services/radical.service';
import { Radical } from '../../data/radicals';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-writing-practice',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="radical" class="flex flex-col h-[calc(100vh-120px)] md:h-auto space-y-4">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <a [routerLink]="['/radical', radical.id]" class="text-gray-400 font-bold">✕ Cancel</a>
        <div class="text-center">
          <div class="text-xs font-bold text-gray-400 uppercase">Practicing</div>
          <div class="font-bold text-lg">{{ radical.pinyin }} ({{ radical.meaningVi }})</div>
        </div>
        <div class="w-16"></div> <!-- Spacer -->
      </div>

      <!-- Canvas Area -->
      <div class="relative flex-grow flex items-center justify-center bg-white dark:bg-slate-800 rounded-3xl border-2 border-gray-100 dark:border-slate-700 overflow-hidden shadow-inner min-h-[300px]">
        <!-- Grid Background -->
        <div class="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none">
          <div class="border-r border-b border-gray-100 dark:border-slate-700/50 border-dashed"></div>
          <div class="border-b border-gray-100 dark:border-slate-700/50 border-dashed"></div>
          <div class="border-r border-gray-100 dark:border-slate-700/50 border-dashed"></div>
          <div></div>
        </div>

        <!-- Sample Character (Tracing) -->
        <div *ngIf="showSample" class="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <!-- Use SVG paths if available for more accurate tracing -->
          <svg *ngIf="radical.strokeOrder; else fontFallback" viewBox="0 0 100 100" class="w-64 h-64 transform scale-110 opacity-10 dark:opacity-20">
            <path *ngFor="let s of radical.strokeOrder.strokes" 
                  [attr.d]="s.path" 
                  class="stroke-gray-900 dark:stroke-white" 
                  stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          
          <!-- Fallback to font if no stroke data -->
          <ng-template #fontFallback>
            <div class="text-[250px] font-han text-gray-100 dark:text-slate-700 opacity-50">
              {{ radical.radical }}
            </div>
          </ng-template>
        </div>
        
        <!-- Drawing Canvas -->
        <canvas #writingCanvas 
                (mousedown)="startDrawing($event)" 
                (mousemove)="draw($event)" 
                (mouseup)="stopDrawing()" 
                (mouseleave)="stopDrawing()"
                (touchstart)="startDrawing($event)" 
                (touchmove)="draw($event)" 
                (touchend)="stopDrawing()"
                class="absolute inset-0 w-full h-full touch-none cursor-crosshair z-10">
        </canvas>
      </div>

      <!-- Controls -->
      <div class="grid grid-cols-2 gap-4">
        <button (click)="clearCanvas()" class="btn btn-secondary py-4 text-lg">
          🧹 Xóa
        </button>
        <button (click)="completePractice()" class="btn btn-primary py-4 text-lg">
          ✅ Hoàn thành
        </button>
      </div>

      <div class="flex justify-center">
        <button (click)="showSample = !showSample" class="text-sm font-bold text-gray-400 hover:text-duo-green transition-colors">
          {{ showSample ? '🙈 Ẩn chữ mẫu' : '👁️ Hiện chữ mẫu' }}
        </button>
      </div>
    </div>
  `,
  styleUrl: './writing-practice.component.scss'
})
export class WritingPracticeComponent implements OnInit, AfterViewInit {
  @ViewChild('writingCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  radical?: Radical;
  showSample = true;
  private ctx!: CanvasRenderingContext2D;
  private isDrawing = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private radicalService: RadicalService
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.radical = this.radicalService.getRadicalById(id);
  }

  ngAfterViewInit() {
    this.initCanvas();
  }

  private initCanvas() {
    const canvas = this.canvasRef.nativeElement;
    // Set internal resolution based on display size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    
    this.ctx = canvas.getContext('2d')!;
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    this.ctx.lineWidth = 8;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.strokeStyle = '#2b2d42'; // Dark ink
    
    // Adjust stroke color for dark mode
    if (document.body.classList.contains('dark')) {
      this.ctx.strokeStyle = '#e2e8f0';
    }
  }

  startDrawing(event: MouseEvent | TouchEvent) {
    this.isDrawing = true;
    const { x, y } = this.getCoordinates(event);
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    event.preventDefault();
  }

  draw(event: MouseEvent | TouchEvent) {
    if (!this.isDrawing) return;
    const { x, y } = this.getCoordinates(event);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
    event.preventDefault();
  }

  stopDrawing() {
    this.isDrawing = false;
  }

  private getCoordinates(event: MouseEvent | TouchEvent): { x: number, y: number } {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  clearCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  completePractice() {
    if (this.radical) {
      this.radicalService.markAsPracticed(this.radical.id);
      this.router.navigate(['/radical', this.radical.id]);
    }
  }
}
