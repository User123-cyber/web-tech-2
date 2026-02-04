import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prelim-exam',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="prelim-exam">
      <h1>Prelim Exam</h1>
      <p>Placeholder page for prelim exam content.</p>
    </section>
  `
})
export class PrelimExamComponent {}
