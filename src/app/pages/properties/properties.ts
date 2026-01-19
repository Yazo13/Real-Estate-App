import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PropertyService } from '../../services/property.service';
import { Property } from '../../models/property';
import { PropertyCard } from '../../components/property-card/property-card';
import { SearchFilter } from '../../components/search-filter/search-filter';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [CommonModule, RouterModule, PropertyCard, SearchFilter],
  templateUrl: './properties.html',
  styleUrl: './properties.scss',
})
export class Properties implements OnInit {
  properties: Property[] = [];
  filteredProperties: Property[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private propertyService: PropertyService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.loadProperties(params);
    });
  }

  loadProperties(filters?: any) {
    this.isLoading = true;
    this.errorMessage = '';

    const filterParams: any = {};
    if (filters?.location) filterParams.location = filters.location;
    if (filters?.propertyType) filterParams.propertyType = filters.propertyType;
    if (filters?.minPrice) filterParams.minPrice = +filters.minPrice;
    if (filters?.maxPrice) filterParams.maxPrice = +filters.maxPrice;
    if (filters?.propertySize) {
      const sizeMap: any = {
        small: { minSqft: 0, maxSqft: 1000 },
        medium: { minSqft: 1000, maxSqft: 2000 },
        large: { minSqft: 2000, maxSqft: null }
      };
      const size = sizeMap[filters.propertySize];
      if (size) {
        filterParams.minSqft = size.minSqft;
        filterParams.maxSqft = size.maxSqft;
      }
    }

    this.propertyService.getProperties(filterParams).subscribe({
      next: (properties) => {
        this.properties = properties;
        this.filteredProperties = properties;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error loading properties. Please try again.';
        this.isLoading = false;
        console.error('Error:', error);
      }
    });
  }
}
