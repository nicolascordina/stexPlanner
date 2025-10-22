import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Lesson } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-lesson-list',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Leçons</h2>
      <table class="table" *ngIf="lessons.length; else empty">
        <thead><tr><th>ID</th><th>Nom</th><th>Catégorie</th><th>Début</th><th>Fin</th></tr></thead>
        <tbody>
          <tr *ngFor="let l of lessons">
            <td>{{l.id}}</td>
            <td>{{l.name}}</td>
            <td>{{l.category}}</td>
            <td>{{l.startDate}}</td>
            <td>{{l.endDate}}</td>
          </tr>
        </tbody>
      </table>
      <ng-template #empty><p>Pas de leçons pour l’instant.</p></ng-template>
    </div>

    <div class="card">
      <h3>Créer une leçon</h3>
      <form (ngSubmit)="create()">
        <label>Nom</label>
        <input [(ngModel)]="form.name" name="name" required>
        <label>Description</label>
        <input [(ngModel)]="form.description" name="description" required>
        <label>Catégorie</label>
        <input [(ngModel)]="form.category" name="category" required>
        <label>Début</label>
        <input type="datetime-local" [(ngModel)]="form.start" name="start" required>
        <label>Fin</label>
        <input type="datetime-local" [(ngModel)]="form.end" name="end" required>
        <button type="submit">Créer</button>
      </form>
    </div>
  `
})
export class LessonListComponent implements OnInit {
  lessons: Lesson[] = [];
  form = { name: '', description: '', category: '', start: '', end: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getLessons().subscribe(ls => this.lessons = ls);
  }

  create(): void {
    const payload: Lesson = {
      name: this.form.name,
      description: this.form.description,
      category: this.form.category,
      startDate: new Date(this.form.start).toISOString(),
      endDate: new Date(this.form.end).toISOString()
    };
    this.api.createLesson(payload).subscribe(_ => {
      this.form = { name: '', description: '', category: '', start: '', end: '' };
      this.load();
    });
  }
}
