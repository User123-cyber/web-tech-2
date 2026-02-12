import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentsService } from '../../services/students/student.service';
import { GetStudent } from '../../Models/student.model';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
})
export class StudentsComponent implements OnInit {
  students = signal<GetStudent[]>([]);

  constructor(private studentsService: StudentsService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentsService.getStudents().subscribe({
      next: (data: GetStudent[]) => this.students.set(data),
      error: (err: any) => console.error('Error fetching students', err)
    });
  }

  deleteStudent(id: string) {
    this.students.update(students => students.filter(s => s.id !== id));
    this.studentsService.deleteStudent(id).subscribe({
      next: () => console.log(`Deleted student ${id}`),
      error: (err: any) => console.error('Error deleting student', err)
    });
  }

  // ---------- Only change: TypeScript-friendly "no students" logic ----------
  get studentNames(): string[] {
    const list = this.students();
    if (list.length === 0) {
      return ['No students found']; // replaces the @empty logic
    }
    return list.map(student => `${student.firstName} ${student.lastName}`);
  }
}