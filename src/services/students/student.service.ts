import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GetStudent, CreateStudentPayload } from '../../Models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  private apiUrl = 'http://localhost:4200/students'; // change if needed

  constructor(private http: HttpClient) {}

  getStudents(): Observable<GetStudent[]> {
    return this.http.get<GetStudent[]>(this.apiUrl);
  }

  createStudent(payload: CreateStudentPayload): Observable<GetStudent> {
    return this.http.post<GetStudent>(this.apiUrl, payload);
  }

  deleteStudent(studentId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${studentId}`);
  }
}