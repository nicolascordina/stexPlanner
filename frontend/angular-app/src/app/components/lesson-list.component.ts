import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Lesson } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-lesson-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './lesson-list.component.html'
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
