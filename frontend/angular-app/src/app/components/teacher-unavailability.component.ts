import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Teacher, TeacherUnavailability } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-teacher-unavailability',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Indisponibilités</h2>

      <label>Professeur</label>
      <select [(ngModel)]="selectedTeacherId" (change)="loadUnavailability()">
        <option *ngFor="let t of teachers" [value]="t.id">{{t.name}} {{t.surname}}</option>
      </select>

      <div class="card" *ngIf="selectedTeacherId">
        <h3>Vérifier la disponibilité</h3>
        <form (ngSubmit)="checkAvailability()">
          <div>
            <label for="start">Début</label>
            <input id="start" type="datetime-local" [(ngModel)]="start" name="start" required>
          </div>
          <div>
            <label for="end">Fin</label>
            <input id="end" type="datetime-local" [(ngModel)]="end" name="end" required>
          </div>
          <button type="submit">Vérifier</button>
        </form>
        <p *ngIf="availabilityMessage">{{availabilityMessage}}</p>
      </div>

      <div class="card" *ngIf="selectedTeacherId">
        <h3>Ajouter une indisponibilité</h3>
        <form (ngSubmit)="addUnavailability()">
          <div>
            <label for="uStart">Début</label>
            <input id="uStart" type="datetime-local" [(ngModel)]="uStart" name="uStart" required>
          </div>
          <div>
            <label for="uEnd">Fin</label>
            <input id="uEnd" type="datetime-local" [(ngModel)]="uEnd" name="uEnd" required>
          </div>
          <div>
            <label for="reason">Motif</label>
            <input id="reason" type="text" [(ngModel)]="reason" name="reason">
          </div>
          <button type="submit" [disabled]="!uStart || !uEnd">Ajouter</button>
        </form>
      </div>

      <div class="card" *ngIf="selectedTeacherId">
        <h3>Liste</h3>
        <table class="table" *ngIf="unavailabilities.length; else empty">
          <thead><tr><th>Début</th><th>Fin</th><th>Motif</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let u of unavailabilities">
              <td>{{u.startDateTime}}</td>
              <td>{{u.endDateTime}}</td>
              <td>{{u.reason || '-'}}</td>
              <td><button (click)="remove(u)">Supprimer</button></td>
            </tr>
          </tbody>
        </table>
        <ng-template #empty>
          <p>Aucune indisponibilité.</p>
        </ng-template>
      </div>
    </div>
  `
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
