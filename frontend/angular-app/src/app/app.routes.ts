import { Routes } from '@angular/router';
import { TeacherListComponent } from './components/teacher-list.component';
import { TeacherUnavailabilityComponent } from './components/teacher-unavailability.component';
import { LessonListComponent } from './components/lesson-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'teachers', pathMatch: 'full' },
  { path: 'teachers', component: TeacherListComponent },
  { path: 'teachers/unavailability', component: TeacherUnavailabilityComponent },
  { path: 'lessons', component: LessonListComponent }
];
