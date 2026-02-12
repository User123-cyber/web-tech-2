import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { StudentsService } from '../../services/students/student.service';
import { GetStudents } from '../../Models/student.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-students',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule],
})
export class StudentsComponent implements OnInit {
  private readonly studentsService = inject(StudentsService);

  public students = signal<GetStudents[]>([]);

  async ngOnInit(): Promise<void> {
    await this.loadStudents();
  }

  private async loadStudents() {
    const data = await this.studentsService.getStudents();
    this.students.set(data);
  }

  // Delete student
  public async deleteStudent(studentId: string) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    await this.studentsService.deleteStudent(studentId);
    await this.loadStudents(); // refresh list
  }
}