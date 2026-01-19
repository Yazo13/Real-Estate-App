import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-testimonial-card',
  standalone: true,
  imports: [CommonModule, TruncatePipe],
  templateUrl: './testimonial-card.html',
  styleUrl: './testimonial-card.scss',
})
export class TestimonialCard {
  @Input() name: string = '';
  @Input() location: string = '';
  @Input() rating: number = 5;
  @Input() comment: string = '';
  @Input() avatar?: string;
}
