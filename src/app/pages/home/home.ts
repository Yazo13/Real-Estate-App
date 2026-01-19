import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PropertyService } from '../../services/property.service';
import { Property } from '../../models/property';
import { PropertyCard } from '../../components/property-card/property-card';
import { SearchFilter } from '../../components/search-filter/search-filter';
import { TestimonialCard } from '../../components/testimonial-card/testimonial-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, PropertyCard, SearchFilter, TestimonialCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  featuredProperties: Property[] = [];
  testimonials = [
    {
      name: 'Wade Warren',
      location: 'USA, California',
      rating: 5,
      comment: 'Our experience with Estatein was outstanding. Their team\'s dedication and professionalism made finding our dream home a breeze. Highly recommended!'
    },
    {
      name: 'Emelie Thomson',
      location: 'USA, Florida',
      rating: 5,
      comment: 'Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn\'t be happier with the results.'
    },
    {
      name: 'John Mans',
      location: 'USA, Nevada',
      rating: 5,
      comment: 'The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!'
    }
  ];

  constructor(private propertyService: PropertyService) {}

  ngOnInit() {
    this.loadFeaturedProperties();
  }

  loadFeaturedProperties() {
    this.propertyService.getProperties().subscribe({
      next: (properties) => {
        this.featuredProperties = properties.slice(0, 3);
      },
      error: (error) => {
        console.error('Error loading properties:', error);
      }
    });
  }
}
