import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Student {
  name: string;
  course: string;
  year: string;
}

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentsComponent {
  students: Student[] = [
    { name: 'James yap', course: 'Computer Science', year: '3rd Year' },
    { name: 'John mercado', course: 'Information Technology', year: '2nd Year' },
    { name: 'Maria Santana  ', course: 'Software Engineering', year: '4th Year' },
     { name: 'ian cenas', course: 'Computer Science', year: '3rd Year' },
    { name: 'nash alisasis', course: 'Information Technology', year: '2nd Year' },
    { name: 'Maria mercedes  ', course: 'Software Engineering', year: '4th Year' }
  ];

  deleteStudent(index: number) {
    this.students.splice(index, 1);
  }
}
