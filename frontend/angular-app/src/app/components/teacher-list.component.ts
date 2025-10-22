import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Teacher } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-teacher-list',
  imports: [CommonModule],
  templateUrl: './teacher-list.component.html'
})
export class TeacherListComponent implements OnInit {
  teachers: Teacher[] = [];
  constructor(private api: ApiService) {}
  ngOnInit(): void {
    this.api.getTeachers().subscribe(ts => this.teachers = ts);
  }
}
