export interface GetStudents {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  course: string;
  year_level: number;
  gpa: number;
  // the backend stores status as text; keep it a string here
  enrollment_status: string;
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
  enrollment_status: string;
}
