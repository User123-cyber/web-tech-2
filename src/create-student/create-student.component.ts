import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { StudentsService } from '../services/students/student.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CreateStudentPayload } from '../Models/student.model';

@Component({
  selector: 'app-create-student',
  templateUrl: './create-student.component.html',
  styleUrls: ['./create-student.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
})
export class CreateStudentComponent {

  private readonly studentsService = inject(StudentsService);
  private readonly router = inject(Router);

public form = new FormGroup({
  firstName: new FormControl('', Validators.required),
  lastName: new FormControl('', Validators.required),
  email: new FormControl('', [Validators.required, Validators.email]),
  age: new FormControl('', Validators.required),
  course: new FormControl('', Validators.required),
  year_level: new FormControl('', Validators.required),
  gpa: new FormControl('', Validators.required),
  enrollment_status: new FormControl('', Validators.required),
});


  public async createStudent(): Promise<void> {
    console.log('createStudent() called, current form value:', this.form.value);
    if (this.form.invalid) {
      console.log('Form invalid', this.form.errors, this.form.value);
      this.form.markAllAsTouched();
      return;
    }

    const payload: CreateStudentPayload = {
      firstName: this.form.value.firstName ?? '',
      lastName: this.form.value.lastName ?? '',
      email: this.form.value.email ?? '',
      age: Number(this.form.value.age),
      course: this.form.value.course ?? '',
      year_level: Number(this.form.value.year_level),
      gpa: Number(this.form.value.gpa),
      enrollment_status: this.form.value.enrollment_status ?? '',
    };

    try {
      console.log('Creating student', payload);
      await this.studentsService.createStudent(payload);
      // Navigate back to student list after creation
      this.router.navigate(['/students']);
    } catch (error) {
      console.error('Error creating student:', error);
      alert('Unable to create student: ' + (error as any).message);
    }
  }

  public back(): void {
    this.router.navigate(['/students']);
  }
}