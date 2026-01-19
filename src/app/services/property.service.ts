import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError, shareReplay } from 'rxjs/operators';
import { Property } from '../models/property';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8000/api/properties'; // Laravel API URL
  
  // Mock data for development (remove when Laravel API is ready)
  private mockProperties: Property[] = [
    { 
      id: 1, 
      title: 'Seaside Serenity Villa', 
      price: 1250000, 
      location: 'Malibu, California', 
      beds: 4, 
      baths: 3, 
      sqft: 2500, 
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      description: 'Wake up to the soothing melody of waves. This beachfront villa offers breathtaking ocean views from every room, and direct access to a pristine sandy beach.'
    },
    { 
      id: 2, 
      title: 'Metropolitan Haven', 
      price: 650000, 
      location: 'New York, NY', 
      beds: 2, 
      baths: 2, 
      sqft: 1200, 
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
      description: 'Immerse yourself in the energy of the city. This modern apartment in the heart of downtown offers panoramic city views and luxury amenities.'
    },
    { 
      id: 3, 
      title: 'Rustic Retreat Cottage', 
      price: 350000, 
      location: 'Aspen, Colorado', 
      beds: 3, 
      baths: 2, 
      sqft: 1800, 
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
      description: 'Find tranquility in the countryside. This charming cottage is nestled amidst rolling hills, offering peace and natural beauty.'
    },
    { 
      id: 4, 
      title: 'Modern Mansion', 
      price: 500000, 
      location: 'Tbilisi, Vake', 
      beds: 5, 
      baths: 4, 
      sqft: 3500, 
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      description: 'A stunning modern mansion with state-of-the-art amenities and breathtaking views.'
    },
    { 
      id: 5, 
      title: 'Luxury Apartment', 
      price: 180000, 
      location: 'Batumi, Seafront', 
      beds: 2, 
      baths: 1, 
      sqft: 85, 
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
      description: 'Beautiful seafront apartment with modern design and ocean views.'
    }
  ];

  // Cache for properties
  private propertiesCache$: Observable<Property[]> | null = null;

  getProperties(filters?: {
    location?: string;
    propertyType?: string;
    minPrice?: number;
    maxPrice?: number;
    minSqft?: number;
    maxSqft?: number;
  }): Observable<Property[]> {
    // Mock implementation - replace with actual API call
    let filteredProperties = [...this.mockProperties];

    if (filters) {
      if (filters.location) {
        filteredProperties = filteredProperties.filter(p => 
          p.location.toLowerCase().includes(filters.location!.toLowerCase())
        );
      }
      if (filters.minPrice) {
        filteredProperties = filteredProperties.filter(p => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice) {
        filteredProperties = filteredProperties.filter(p => p.price <= filters.maxPrice!);
      }
      if (filters.minSqft) {
        filteredProperties = filteredProperties.filter(p => p.sqft >= filters.minSqft!);
      }
      if (filters.maxSqft) {
        filteredProperties = filteredProperties.filter(p => p.sqft <= filters.maxSqft!);
      }
    }

    return of(filteredProperties).pipe(
      shareReplay(1),
      catchError(error => {
        console.error('Error fetching properties:', error);
        return throwError(() => error);
      })
    );

    // Real API call (uncomment when Laravel API is ready):
    // let params = new HttpParams();
    // if (filters) {
    //   Object.keys(filters).forEach(key => {
    //     const value = filters[key as keyof typeof filters];
    //     if (value !== undefined && value !== null) {
    //       params = params.set(key, value.toString());
    //     }
    //   });
    // }
    // 
    // return this.http.get<Property[]>(this.apiUrl, { params }).pipe(
    //   shareReplay(1),
    //   catchError(error => {
    //     console.error('Error fetching properties:', error);
    //     return throwError(() => error);
    //   })
    // );
  }

  getPropertyById(id: number): Observable<Property | undefined> {
    // Mock implementation
    const property = this.mockProperties.find(p => p.id === id);
    return of(property).pipe(
      catchError(error => {
        console.error('Error fetching property:', error);
        return throwError(() => error);
      })
    );

    // Real API call (uncomment when Laravel API is ready):
    // return this.http.get<Property>(`${this.apiUrl}/${id}`).pipe(
    //   map(property => property),
    //   catchError(error => {
    //     console.error('Error fetching property:', error);
    //     return throwError(() => error);
    //   })
    // );
  }

  createProperty(property: Omit<Property, 'id'>): Observable<Property> {
    // Mock implementation
    const newProperty: Property = {
      ...property,
      id: Math.max(...this.mockProperties.map(p => p.id)) + 1
    };
    this.mockProperties.push(newProperty);
    return of(newProperty);

    // Real API call (uncomment when Laravel API is ready):
    // return this.http.post<Property>(this.apiUrl, property).pipe(
    //   catchError(error => {
    //     console.error('Error creating property:', error);
    //     return throwError(() => error);
    //   })
    // );
  }

  updateProperty(id: number, property: Partial<Property>): Observable<Property> {
    // Mock implementation
    const index = this.mockProperties.findIndex(p => p.id === id);
    if (index === -1) {
      return throwError(() => new Error('Property not found'));
    }
    this.mockProperties[index] = { ...this.mockProperties[index], ...property };
    return of(this.mockProperties[index]);

    // Real API call (uncomment when Laravel API is ready):
    // return this.http.put<Property>(`${this.apiUrl}/${id}`, property).pipe(
    //   catchError(error => {
    //     console.error('Error updating property:', error);
    //     return throwError(() => error);
    //   })
    // );
  }

  deleteProperty(id: number): Observable<void> {
    // Mock implementation
    const index = this.mockProperties.findIndex(p => p.id === id);
    if (index === -1) {
      return throwError(() => new Error('Property not found'));
    }
    this.mockProperties.splice(index, 1);
    return of(undefined);

    // Real API call (uncomment when Laravel API is ready):
    // return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
    //   catchError(error => {
    //     console.error('Error deleting property:', error);
    //     return throwError(() => error);
    //   })
    // );
  }
}
