import { Injectable } from '@angular/core';
import { RADICALS, Radical } from '../data/radicals';
import { CATEGORIES, RadicalCategory } from '../data/categories';
import { BehaviorSubject } from 'rxjs';

export interface UserProgress {
  learnedIds: number[];
  practicedIds: number[];
  favoriteIds: number[];
  flashcardScores: { [id: number]: number }; // id -> score (positive for remembered, negative for forgotten)
  streak: number;
  lastStudyDate: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class RadicalService {
  private readonly STORAGE_KEY = 'hanzi_master_progress';
  private progressSubject = new BehaviorSubject<UserProgress>(this.loadProgress());

  progress$ = this.progressSubject.asObservable();

  constructor() { }

  getRadicals(): Radical[] {
    return RADICALS;
  }

  getRadicalById(id: number): Radical | undefined {
    return RADICALS.find(r => r.id === id);
  }

  getCategories(): RadicalCategory[] {
    return CATEGORIES;
  }

  getCategoryById(id: string): RadicalCategory | undefined {
    return CATEGORIES.find(c => c.id === id);
  }

  getRadicalsByCategory(categoryId: string): Radical[] {
    const category = this.getCategoryById(categoryId);
    if (!category) return [];
    return RADICALS.filter(r => category.radicalIds.includes(r.id));
  }

  getCategoryProgress(categoryId: string) {
    const category = this.getCategoryById(categoryId);
    if (!category) return { learned: 0, total: 0 };
    
    const learnedIdsInCat = this.progressSubject.value.learnedIds.filter(id => 
      category.radicalIds.includes(id)
    );
    
    return {
      learned: learnedIdsInCat.length,
      total: category.radicalIds.length
    };
  }

  private loadProgress(): UserProgress {
    const data = localStorage.getItem(this.STORAGE_KEY);
    const defaultProgress: UserProgress = {
      learnedIds: [],
      practicedIds: [],
      favoriteIds: [],
      flashcardScores: {},
      streak: 0,
      lastStudyDate: null
    };

    if (!data) return defaultProgress;
    
    try {
      const parsed = JSON.parse(data);
      return {
        ...defaultProgress,
        ...parsed,
        favoriteIds: parsed.favoriteIds || []
      };
    } catch (e) {
      return defaultProgress;
    }
  }

  private saveProgress(progress: UserProgress) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(progress));
    this.progressSubject.next(progress);
  }

  toggleFavorite(id: number) {
    const current = this.progressSubject.value;
    const isFav = current.favoriteIds.includes(id);
    const updated = {
      ...current,
      favoriteIds: isFav 
        ? current.favoriteIds.filter(fid => fid !== id)
        : [...current.favoriteIds, id]
    };
    this.saveProgress(updated);
  }

  isFavorite(id: number): boolean {
    return this.progressSubject.value.favoriteIds.includes(id);
  }

  markAsLearned(id: number) {
    const current = this.progressSubject.value;
    if (!current.learnedIds.includes(id)) {
      const updated = {
        ...current,
        learnedIds: [...current.learnedIds, id]
      };
      this.updateStreak(updated);
      this.saveProgress(updated);
    }
  }

  markAsPracticed(id: number) {
    const current = this.progressSubject.value;
    if (!current.practicedIds.includes(id)) {
      const updated = {
        ...current,
        practicedIds: [...current.practicedIds, id]
      };
      this.updateStreak(updated);
      this.saveProgress(updated);
    }
  }

  updateFlashcardScore(id: number, correct: boolean) {
    const current = this.progressSubject.value;
    const scores = { ...current.flashcardScores };
    scores[id] = (scores[id] || 0) + (correct ? 1 : -1);
    
    const updated = { ...current, flashcardScores: scores };
    this.updateStreak(updated);
    this.saveProgress(updated);
  }

  private updateStreak(progress: UserProgress) {
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastStudyDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (progress.lastStudyDate === yesterdayStr) {
      progress.streak += 1;
    } else if (!progress.lastStudyDate || progress.lastStudyDate < yesterdayStr) {
      progress.streak = 1;
    }
    
    progress.lastStudyDate = today;
  }

  getDashboardStats() {
    const p = this.progressSubject.value;
    return {
      totalRadicals: RADICALS.length,
      learnedCount: p.learnedIds.length,
      practicedCount: p.practicedIds.length,
      streak: p.streak,
      needsReview: RADICALS.filter(r => (p.flashcardScores[r.id] || 0) < 0).length
    };
  }
}
