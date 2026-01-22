import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './liste.component.html',
  styleUrls: ['./liste.component.scss']
})
export class ListeComponent {
  
  constructor() {
    const stored = localStorage.getItem('tickets');
    if (stored) {
      this.tickets.set(JSON.parse(stored));
    }
  }
}
