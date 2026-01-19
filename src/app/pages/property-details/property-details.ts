import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PropertyService } from '../../services/property.service';
import { Property } from '../../models/property';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-property-details',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, CurrencyFormatPipe],
  templateUrl: './property-details.html',
  styleUrl: './property-details.scss',
})
export class PropertyDetails implements OnInit, OnDestroy {
  property: Property | null = null;
  isLoading = false;
  inquiryForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  private userSubscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private propertyService: PropertyService,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.inquiryForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProperty(+id);
    }

    // Pre-fill form if user is logged in
    this.userSubscription = this.authService.currentUser$.subscribe(currentUser => {
      if (currentUser) {
        this.inquiryForm.patchValue({
          firstName: currentUser.firstName,
          lastName: currentUser.lastName,
          email: currentUser.email
        });
      }
    });
  }

  ngOnDestroy() {
    this.userSubscription?.unsubscribe();
  }

  loadProperty(id: number) {
    this.isLoading = true;
    this.propertyService.getPropertyById(id).subscribe({
      next: (property) => {
        if (property) {
          this.property = property;
        } else {
          this.router.navigate(['/properties']);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading property:', error);
        this.router.navigate(['/properties']);
      }
    });
  }

  onSubmitInquiry() {
    if (this.inquiryForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    // Simulate API call
    setTimeout(() => {
      this.submitSuccess = true;
      this.isSubmitting = false;
      this.inquiryForm.reset();
      setTimeout(() => {
        this.submitSuccess = false;
      }, 5000);
    }, 1000);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.inquiryForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.inquiryForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (field?.hasError('email')) {
      return 'Invalid email format';
    }
    if (field?.hasError('minlength')) {
      return 'Message must be at least 10 characters';
    }
    return '';
  }
}
