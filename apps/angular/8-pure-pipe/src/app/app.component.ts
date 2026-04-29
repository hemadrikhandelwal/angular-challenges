import { Component } from '@angular/core';
import { ComputationPipe } from './computationPipe';

@Component({
  selector: 'app-root',
  imports: [ComputationPipe],
  template: `
    @for (person of persons; track person; let i = $index) {
      {{ person | computation: i }}
    }
  `,
})
export class AppComponent {
  persons = ['toto', 'jack'];
}
