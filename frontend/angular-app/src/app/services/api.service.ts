import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Teacher {
  id?: number;
  name: string;
  surname: string;
  email: string;
  birthDate: string;
  address: string;
}

export interface TeacherUnavailability {
  id?: number;
  teacher?: Teacher | number;
  startDateTime: string;
  endDateTime: string;
  reason?: string;
}

export interface Lesson {
  id?: number;
  name: string;
  description: string;
  category: string;
  startDate: string;
  endDate: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = '/api';

  constructor(private http: HttpClient) {}

  // Teachers
  getTeachers(): Observable<Teacher[]> {
    return this.http.get<Teacher[]>(`${this.baseUrl}/teachers`);
  }
  createTeacher(t: Teacher): Observable<Teacher> {
    return this.http.post<Teacher>(`${this.baseUrl}/teachers`, t);
  }

  // Unavailability
  getTeacherUnavailability(teacherId: number): Observable<TeacherUnavailability[]> {
    return this.http.get<TeacherUnavailability[]>(`${this.baseUrl}/teachers/${teacherId}/unavailabilities`);
  }
  addTeacherUnavailability(teacherId: number, u: TeacherUnavailability): Observable<TeacherUnavailability> {
    return this.http.post<TeacherUnavailability>(`${this.baseUrl}/teachers/${teacherId}/unavailabilities`, u);
  }
  removeTeacherUnavailability(teacherId: number, unavailabilityId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/teachers/${teacherId}/unavailabilities/${unavailabilityId}`);
  }
  checkTeacherAvailability(teacherId: number, start: string, end: string): Observable<{available: boolean, message: string}> {
    const params = new HttpParams().set('start', start).set('end', end);
    return this.http.get<{available: boolean, message: string}>(`${this.baseUrl}/teachers/${teacherId}/availability`, { params });
  }

  // Lessons
  getLessons(): Observable<Lesson[]> {
    return this.http.get<Lesson[]>(`${this.baseUrl}/lessons`);
  }
  createLesson(l: Lesson): Observable<Lesson> {
    return this.http.post<Lesson>(`${this.baseUrl}/lessons`, l);
  }
}
