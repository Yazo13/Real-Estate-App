import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-search-filter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search-filter.html',
  styleUrl: './search-filter.scss',
})
export class SearchFilter implements OnInit {
  searchForm: FormGroup;

  locations = ['Malibu, California', 'New York, NY', 'Aspen, Colorado', 'Tbilisi, Vake', 'Batumi, Seafront'];
  propertyTypes = ['Villa', 'Apartment', 'Cottage', 'Mansion', 'House'];
  priceRanges = [
    { label: 'Under $300k', min: 0, max: 300000 },
    { label: '$300k - $600k', min: 300000, max: 600000 },
    { label: '$600k - $1M', min: 600000, max: 1000000 },
    { label: 'Over $1M', min: 1000000, max: null }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.searchForm = this.fb.group({
      search: [''],
      location: [''],
      propertyType: [''],
      priceRange: [''],
      propertySize: [''],
      buildYear: ['']
    });
  }

  ngOnInit() {
    // Debounce search input
    this.searchForm.get('search')?.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(value => {
      // Handle search logic here
      console.log('Search:', value);
    });
  }

  onSearch() {
    const formValue = this.searchForm.value;
    const queryParams: any = {};

    if (formValue.location) queryParams.location = formValue.location;
    if (formValue.propertyType) queryParams.propertyType = formValue.propertyType;
    if (formValue.priceRange) {
      const range = this.priceRanges.find(r => r.label === formValue.priceRange);
      if (range) {
        if (range.min !== null) queryParams.minPrice = range.min;
        if (range.max !== null) queryParams.maxPrice = range.max;
      }
    }
    if (formValue.propertySize) queryParams.propertySize = formValue.propertySize;
    if (formValue.buildYear) queryParams.buildYear = formValue.buildYear;
    if (formValue.search) queryParams.search = formValue.search;

    this.router.navigate(['/properties'], { queryParams });
  }
}
