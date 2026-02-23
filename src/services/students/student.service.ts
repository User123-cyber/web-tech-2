import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { CreateStudentPayload, GetStudents } from "../../Models/student.model";



@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  private readonly http = inject(HttpClient);
  // fixed API URL (edit if your real backend uses a different address)
  private readonly STUDENTS_API = 'http://localhost:3000/students';

  async getStudents(): Promise<GetStudents[]> {
    console.log('StudentsService.getStudents - calling', this.STUDENTS_API);
    const response = await firstValueFrom(
      this.http.get<GetStudents[]>(`${this.STUDENTS_API}`)
    );
    console.log('StudentsService.getStudents - received', response);
    // normalize backend payloads into `GetStudents` shape (camelCase)
    const students = (response ?? []).map((s: any) => this.fromBackend(s));
    return students;
  }

  async createStudent(student: CreateStudentPayload): Promise<GetStudents> {
    console.log('StudentsService.createStudent - payload', student);
    const backendPayload = this.toBackendPayload(student);
    const response = await firstValueFrom(
      this.http.post<any>(`${this.STUDENTS_API}`, backendPayload)
    ).catch(err => {
      console.error('StudentsService.createStudent error', err);
      throw err;
    });
    console.log('StudentsService.createStudent - response', response);
    if (response) {
      return this.fromBackend(response);
    }
    throw new Error('Empty response from createStudent');
  }

  async deleteStudent(studentId: string): Promise<void> {
    console.log('StudentsService.deleteStudent - id', studentId);
    if (!studentId) {
      throw new Error('deleteStudent called with empty id');
    }
    await firstValueFrom(
      this.http.delete<void>(`${this.STUDENTS_API}/${studentId}`)
    ).catch(err => {
      console.error('StudentsService.deleteStudent error', err);
      throw err;
    });
  }

  // convert frontend payload (camelCase/expected shape) to backend shape
  private toBackendPayload(p: CreateStudentPayload): any {
    return {
      first_name: (p as any).firstName ?? (p as any).first_name,
      last_name: (p as any).lastName ?? (p as any).last_name,
      email: p.email,
      age: p.age,
      course: p.course,
      year_level: (p as any).year_level ?? (p as any).yearLevel ?? null,
      gpa: p.gpa,
      enrollment_status: p.enrollment_status ?? (p as any).enrollmentStatus ?? null,
    };
  }

  // normalize backend response into GetStudents (camelCase)
  private fromBackend(b: any): GetStudents {
    return {
      id: String(b.id ?? b._id ?? ''),
      firstName: b.firstName ?? b.first_name ?? '',
      lastName: b.lastName ?? b.last_name ?? '',
      email: b.email ?? '',
      age: Number(b.age ?? 0),
      course: b.course ?? '',
      year_level: Number((b as any).year_level ?? (b as any).yearLevel ?? 0),
      gpa: typeof b.gpa === 'string' ? parseFloat(b.gpa) : (b.gpa ?? 0),
      enrollment_status: b.enrollment_status ?? b.enrollmentStatus ?? '',
      created_at: b.created_at ?? b.createdAt ?? '',
    } as GetStudents;
  }
}