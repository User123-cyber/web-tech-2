import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentsService } from '../services/students/student.service';


@Component({
  selector: 'app-create-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-student.component.html',
  styleUrls: ['./create-student.component.css']
})
export class CreateStudentComponent {

  studentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentsService
  ) {
    this.studentForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: ['', Validators.required],
      course: ['', Validators.required],
      year_level: ['', Validators.required],
      gpa: ['', Validators.required],
      enrollment_status: ['1', Validators.required]
    });
  }

  createStudent() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    this.studentService.createStudent(this.studentForm.value).subscribe({
      next: (res) => {
        alert('Student created successfully!');
        this.studentForm.reset();
      },
      error: (err: any) => {
        console.error(err);
        alert('Failed to create student.');
      }
    });
  }
}


// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { Router } from '@angular/router';
// import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
// import { StudentService } from '../services/students/student.service';
// import { CreateStudentPayload } from '../Models/student.model';

// @Component({
//   selector: 'app-create-student',
//   standalone: true,
//   imports: [CommonModule, RouterModule, ReactiveFormsModule],
//   templateUrl: './create-student.component.html',
//   styleUrls: ['./create-student.component.scss']
// })
// export class CreateStudentComponent {
//   studentForm: FormGroup;

//   constructor(
//     private router: Router,
//     private formBuilder: FormBuilder,
//     private studentService: StudentService
//   ) {
//     this.studentForm = this.formBuilder.group({
//       firstName: ['', Validators.required],
//       lastName: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       age: ['', Validators.required],
//       course: ['', Validators.required],
//       year_level: ['', Validators.required],
//       gpa: ['', Validators.required],
//       enrollment_status: ['1', Validators.required]
//     });
//   }

//   async createStudent() {
//     if (this.studentForm.valid) {
//       const payload: CreateStudentPayload = this.studentForm.value;
//       this.studentService.createStudent(payload).subscribe({
//         next: (response) => {
//           console.log('Student created successfully:', response);
//           this.router.navigate(['/students']);
//         },
//         error: (err) => {
//           console.error('Error creating student:', err);
//         }
//       });
//     }
//   }

//   goBack() {
//     this.router.navigate(['/students']);
//   }
// }