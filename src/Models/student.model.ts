export interface GetStudents {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  course: string;
  year_level: number;
  gpa: number;
  enrollment_status: number;
  created_at: string;
}

export interface CreateStudentPayload {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  course: string;
  year_level: number;
  gpa: number;
  enrollment_status: number;
}
