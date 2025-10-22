import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Teacher, TeacherUnavailability } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-teacher-unavailability',
  imports: [CommonModule, FormsModule],
  templateUrl: './teacher-unavailability.component.html'
})
export class TeacherUnavailabilityComponent implements OnInit {
  teachers: Teacher[] = [];
  selectedTeacherId?: number;

  unavailabilities: TeacherUnavailability[] = [];

  start = '';
  end = '';
  availabilityMessage = '';

  uStart = '';
  uEnd = '';
  reason = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getTeachers().subscribe(ts => {
      this.teachers = ts;
      if (ts.length && !this.selectedTeacherId) {
        this.selectedTeacherId = ts[0].id!;
        this.loadUnavailability();
      }
    });
  }

  loadUnavailability(): void {
    if (!this.selectedTeacherId) return;
    this.api.getTeacherUnavailability(this.selectedTeacherId).subscribe(list => this.unavailabilities = list);
  }

  checkAvailability(): void {
    if (!this.selectedTeacherId || !this.start || !this.end) return;
    const startIso = new Date(this.start).toISOString();
    const endIso = new Date(this.end).toISOString();
    this.api.checkTeacherAvailability(this.selectedTeacherId, startIso, endIso)
      .subscribe(r => this.availabilityMessage = `${r.message} (available=${r.available})`);
  }

  addUnavailability(): void {
    if (!this.selectedTeacherId || !this.uStart || !this.uEnd) return;
    const payload: TeacherUnavailability = {
      startDateTime: new Date(this.uStart).toISOString(),
      endDateTime: new Date(this.uEnd).toISOString(),
      reason: this.reason
    };
    this.api.addTeacherUnavailability(this.selectedTeacherId, payload)
      .subscribe(() => {
        this.uStart = ''; this.uEnd = ''; this.reason = '';
        this.loadUnavailability();
      });
  }

  remove(u: TeacherUnavailability): void {
    if (!this.selectedTeacherId || !u.id) return;
    this.api.removeTeacherUnavailability(this.selectedTeacherId, u.id)
      .subscribe(() => this.loadUnavailability());
  }
}
