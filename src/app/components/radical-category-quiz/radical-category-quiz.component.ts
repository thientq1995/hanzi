import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RadicalService } from '../../services/radical.service';
import { RadicalCategory } from '../../data/categories';
import { Radical } from '../../data/radicals';

interface Question {
  text: string;
  options: string[];
  correctAnswer: string;
  type: 'radical-to-meaning' | 'meaning-to-radical';
}

@Component({
  selector: 'app-radical-category-quiz',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
      <!-- Progress Bar -->
      <div class="flex items-center gap-4">
        <a [routerLink]="['/category', category?.id]" class="text-2xl">✕</a>
        <div class="flex-grow h-3 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div class="h-full bg-duo-green transition-all duration-500" 
               [style.width.%]="(currentQuestionIndex / questions.length) * 100">
          </div>
        </div>
        <span class="text-sm font-black text-gray-400">{{ currentQuestionIndex + 1 }}/{{ questions.length }}</span>
      </div>

      <div *ngIf="!quizFinished; else resultView" class="flex-grow flex flex-col space-y-8">
        <!-- Question Text -->
        <div class="space-y-4 pt-4">
          <h2 class="text-2xl font-black text-gray-800 dark:text-white">
            {{ currentQuestion?.text }}
          </h2>
          <div *ngIf="currentQuestion?.type === 'meaning-to-radical'" 
               class="text-6xl text-center py-8 bg-gray-50 dark:bg-slate-800/50 rounded-3xl font-han">
            {{ currentQuestion?.correctAnswer }}
          </div>
        </div>

        <!-- Options -->
        <div class="grid grid-cols-1 gap-3">
          <button *ngFor="let opt of currentQuestion?.options" 
                  (click)="selectOption(opt)"
                  [disabled]="selectedOption !== null"
                  [class.border-duo-blue]="selectedOption === opt"
                  [class.bg-blue-50]="selectedOption === opt"
                  [class.border-green-500]="showFeedback && opt === currentQuestion?.correctAnswer"
                  [class.bg-green-50]="showFeedback && opt === currentQuestion?.correctAnswer"
                  [class.border-red-500]="showFeedback && selectedOption === opt && opt !== currentQuestion?.correctAnswer"
                  [class.bg-red-50]="showFeedback && selectedOption === opt && opt !== currentQuestion?.correctAnswer"
                  class="btn-secondary py-5 text-lg text-left px-6 border-2 transition-all">
            {{ opt }}
          </button>
        </div>

        <!-- Footer / Feedback -->
        <div class="mt-auto pt-4 border-t border-gray-100 dark:border-slate-800">
          <div *ngIf="!showFeedback; else feedbackActions">
            <button (click)="checkAnswer()" 
                    [disabled]="selectedOption === null"
                    class="btn btn-primary w-full py-5 text-xl uppercase tracking-wider">
              Kiểm tra
            </button>
          </div>
          <ng-template #feedbackActions>
            <div class="space-y-4">
              <div [class.text-green-600]="isCorrect" [class.text-red-600]="!isCorrect" class="font-black text-xl flex items-center gap-2">
                <span>{{ isCorrect ? '✨ Tuyệt vời!' : '💥 Sai rồi...' }}</span>
              </div>
              <button (click)="nextQuestion()" class="btn btn-primary w-full py-5 text-xl uppercase tracking-wider">
                Tiếp tục
              </button>
            </div>
          </ng-template>
        </div>
      </div>

      <ng-template #resultView>
        <div class="flex-grow flex flex-col items-center justify-center text-center space-y-8">
          <div class="text-9xl animate-bounce">🏆</div>
          <div class="space-y-2">
            <h2 class="text-4xl font-black text-gray-800 dark:text-white">Hoàn thành!</h2>
            <p class="text-xl text-gray-500">Bạn đã trả lời đúng {{ score }} / {{ questions.length }} câu hỏi.</p>
          </div>
          <div class="w-full pt-8 space-y-4">
            <button [routerLink]="['/category', category?.id]" class="btn btn-primary w-full py-5 text-xl">
              TRỞ VỀ NHÓM
            </button>
          </div>
        </div>
      </ng-template>
    </div>
  `,
  styleUrl: './radical-category-quiz.component.scss'
})
export class RadicalCategoryQuizComponent implements OnInit {
  category?: RadicalCategory;
  questions: Question[] = [];
  currentQuestionIndex = 0;
  selectedOption: string | null = null;
  showFeedback = false;
  isCorrect = false;
  quizFinished = false;
  score = 0;

  get currentQuestion() {
    return this.questions[this.currentQuestionIndex];
  }

  constructor(
    private route: ActivatedRoute,
    private radicalService: RadicalService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.category = this.radicalService.getCategoryById(id);
      if (this.category) {
        this.generateQuestions();
      }
    });
  }

  generateQuestions() {
    const radicals = this.radicalService.getRadicalsByCategory(this.category!.id);
    const allRadicals = this.radicalService.getRadicals();

    this.questions = radicals.map((r): Question => {
      const type: 'radical-to-meaning' | 'meaning-to-radical' = 
        Math.random() > 0.5 ? 'radical-to-meaning' : 'meaning-to-radical';
      
      if (type === 'radical-to-meaning') {
        const otherMeanings = allRadicals
          .filter(x => x.id !== r.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(x => x.meaningVi);

        return {
          text: `Bộ ${r.radical} có nghĩa là gì?`,
          options: [r.meaningVi, ...otherMeanings].sort(() => Math.random() - 0.5),
          correctAnswer: r.meaningVi,
          type
        };
      } else {
        const otherRadicals = allRadicals
          .filter(x => x.id !== r.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(x => x.radical);

        return {
          text: `Bộ nào có nghĩa là "${r.meaningVi}"?`,
          options: [r.radical, ...otherRadicals].sort(() => Math.random() - 0.5),
          correctAnswer: r.radical,
          type
        };
      }
    }).sort(() => Math.random() - 0.5).slice(0, 10); // Limit to 10 questions
  }

  selectOption(opt: string) {
    if (this.showFeedback) return;
    this.selectedOption = opt;
  }

  checkAnswer() {
    if (this.selectedOption === this.currentQuestion.correctAnswer) {
      this.isCorrect = true;
      this.score++;
    } else {
      this.isCorrect = false;
    }
    this.showFeedback = true;
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.selectedOption = null;
      this.showFeedback = false;
    } else {
      this.quizFinished = true;
    }
  }
}
