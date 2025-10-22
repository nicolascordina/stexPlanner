import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Teacher } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-teacher-list',
  imports: [CommonModule],
  template: `
    <div class="card">
      <h2>Professeurs</h2>
      <table class="table" *ngIf="teachers.length; else empty">
        <thead><tr><th>ID</th><th>Nom</th><th>Prénom</th><th>Email</th></tr></thead>
        <tbody>
          <tr *ngFor="let t of teachers">
            <td>{{t.id}}</td>
            <td>{{t.name}}</td>
            <td>{{t.surname}}</td>
            <td>{{t.email}}</td>
          </tr>
        </tbody>
      </table>
      <ng-template #empty>
        <p>Aucun professeur pour l’instant.</p>
      </ng-template>
    </div>
  `
})
export class TeacherListComponent implements OnInit {
  teachers: Teacher[] = [];
  constructor(private api: ApiService) {}
  ngOnInit(): void {
    this.api.getTeachers().subscribe(ts => this.teachers = ts);
  }
}
