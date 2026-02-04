import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-activity-1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="activity">
      <h1>Activity 1</h1>
      <p>Placeholder for Activity 1 content.</p>
    </section>
  `
})
export class Activity1Component {}
