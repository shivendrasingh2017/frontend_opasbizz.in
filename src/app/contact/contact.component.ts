import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { SecureStorageService } from '../services/secure-storage.service';
import { LoaderComponent } from '../loader/loader.component';
import { UnsafePipe } from '../shared/pipes/unsafe.pipe';
import { trigger, state, style, transition, animate } from '@angular/animations';

interface Office {
  name: string;
  location: string;
  address: string;
  gst: string;
  phone: string;
  lat: number;
  lng: number;
  type: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    LoaderComponent,
    UnsafePipe
  ],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  animations: [
    trigger('fadeInUp', [
      state('in', style({ opacity: 1, transform: 'translateY(0)' })),
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('600ms ease-out')
      ])
    ]),
    trigger('slideInLeft', [
      state('in', style({ opacity: 1, transform: 'translateX(0)' })),
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('600ms 200ms ease-out')
      ])
    ]),
    trigger('slideInRight', [
      state('in', style({ opacity: 1, transform: 'translateX(0)' })),
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('600ms 200ms ease-out')
      ])
    ])
  ]
})
export class ContactComponent implements OnInit, OnDestroy {
  
  // ==================== PROPERTIES ====================
  
  // Office locations
  offices: Office[] = [
    {
      name: 'Registered Office',
      location: 'Pardi, Gujarat, India',
      address: 'Office No. 114, First Floor, Royal Arcade, Commercial Plot No. C5/101/6 G.i.d.c, Vapi, Valsad, Pardi, Gujarat, India, 396195.',
      gst: '23AADCO2930P1ZB',
      phone: '+91-9111001049',
      lat: 21.582,
      lng: 72.788,
      type: 'registered'
    },
    {
      name: 'Corporate Office',
      location: 'Bhopal, Madhya Pradesh',
      address: '2, 2 A, Ashirwad Tower, G-2 Gulmohar Colony, B Site, Bala Ji Supermarket, Main Road, Bhopal, Madhya Pradesh, India, 462039.',
      gst: '23AADCO2930P1ZB',
      phone: '+91-9111001049',
      lat: 23.183,
      lng: 79.983,
      type: 'corporate'
    },
    {
      name: 'Branch Office',
      location: 'Noida, Uttar Pradesh',
      address: 'Office no. F09, 1st floor, Anjuman House, 23, C Block, Sector 63, Noida, Uttar Pradesh, 201301.',
      gst: '09AADCO2930P1Z1',
<<<<<<< HEAD
      phone: '+91-9111001049',
=======
      phone: '+0120-4512832',
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      lat: 28.6162,
      lng: 77.3815,
      type: 'branch'
    }
  ];

  selectedOffice: Office;

  // Banner carousel
  slideImages = [
    '/homeImages/contact_banner1.avif',
    // '/contant_img/warehouse_img.avif',
    // '/contant_img/banner_train.avif',
    '/contant_img/banner_contact.avif',
    '/homeImages/rice_banner1.avif'
  ];

  slideTitles = [
    'Contact Banner',
    'Warehouse',
    'Logistics',
    'Operations',
    'Infrastructure'
  ];

  currentSlideIndex = 0;
  private intervalId: any;

  // Form fields
  name: string = '';
  mobile: string = '';
  product: string = '';
  email: string = '';
  message: string = '';
  countryCode = '+91';

  // State management
  isSent: boolean = false;
  isLoading = false;
  animateIn = 'in';
  userId: any = '';

  // Contact information
  readonly contactEmail = 'info@opasbizz.com';
  readonly contactPhone = '+91-9111001049';
<<<<<<< HEAD
  readonly callPhone1 = '+0120-4765577';
  readonly callPhone2 = '+0120-4765577';
=======
  readonly callPhone1 = '+0120-4512832';
  readonly callPhone2 = '+0120-4512833';
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
  readonly websiteUrl1 = 'https://www.opasbizz.in';
  readonly websiteUrl2 = 'https://opasbizz.in';
  readonly companyName = 'Opas Bizz Pvt. Ltd.';

  // Dependencies
  http = inject(HttpClient);
  snackBar = inject(MatSnackBar);
  private secureStorage = inject(SecureStorageService);

  constructor() {
    this.selectedOffice = this.offices[2]; // Default to Noida
    this.userId = this.secureStorage.getItem("userId")?.replace(/"/g, '') || '';
  }

  // ==================== LIFECYCLE HOOKS ====================

  ngOnInit(): void {
    // Auto-rotate banner every 5 seconds
    this.intervalId = setInterval(() => {
      this.currentSlideIndex = (this.currentSlideIndex + 1) % this.slideImages.length;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // ==================== OFFICE SELECTION ====================

  selectOffice(office: Office): void {
    this.selectedOffice = office;
  }

  getMapEmbedUrl(): string {
    const { lat, lng, location } = this.selectedOffice;
    // Use satellite view with marker showing company name and location pin
    const companyName = 'Opas Bizz Pvt. Ltd';
    const query = encodeURIComponent(`${companyName} ${location}`);
    return `https://maps.google.com/maps?q=${query}&t=k&z=16&output=embed`;
  }

  // ==================== FORM VALIDATION ====================

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone: string): boolean {
    return phone.length >= 10 && /^\d+$/.test(phone);
  }

  isFormValid(): boolean {
    return (
      this.name.trim() !== '' &&
      this.isValidEmail(this.email) &&
      this.product.trim() !== '' &&
      this.isValidPhone(this.mobile)
    );
  }

  // ==================== FORM SUBMISSION ====================

  submitForm(): void {
    // Validation
    if (!this.name.trim()) {
      this.showMessage('Please enter your name', 'error');
      return;
    }
    if (!this.isValidEmail(this.email)) {
      this.showMessage('Please enter a valid email', 'error');
      return;
    }
    if (!this.product.trim()) {
      this.showMessage('Please enter product name', 'error');
      return;
    }
    if (!this.isValidPhone(this.mobile)) {
      this.showMessage('Please enter a valid 10-digit phone number', 'error');
      return;
    }

    this.isLoading = true;

    // Prepare data
    const formData = {
      name: this.name.trim(),
      email: this.email.trim(),
      product: this.product.trim(),
      countryCode: this.countryCode,
      mobile: this.mobile.trim(),
      message: this.message.trim(),
      office: this.selectedOffice.name,
      submittedAt: new Date().toISOString()
    };

    // Submit to backend
<<<<<<< HEAD
    this.http.post('https://opasbizz.in/api/userInquiry/inquirySave', formData).subscribe({
      next: (response: any) => {
        // console.log("FORM SUBMISSION RESPONSE:", response)
=======
    this.http.post('https://opasinfra.com/backend/userInquiry/inquirySave', formData).subscribe({
      next: (response: any) => {
        console.log("FORM SUBMISSION RESPONSE:", response)
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
        this.isLoading = false;
        this.showMessage('Thank you! We will contact you soon.', 'success');
        this.resetForm();
      },
      error: (error: any) => {
        this.isLoading = false;
        const errorMessage = error?.error?.message || 'Error submitting form. Please try again.';
        this.showMessage(errorMessage, 'error');
        console.error('Form submission error:', error);
      }
    });
  }

  resetForm(): void {
    this.name = '';
    this.email = '';
    this.product = '';
    this.mobile = '';
    this.message = '';
    this.countryCode = '+91';
    this.isSent = false;
  }

  // ==================== UTILITY METHODS ====================

  private showMessage(message: string, type: 'success' | 'error' | 'info'): void {
    const config: any = {
      duration: 4000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: [`snackbar-${type}`]
    };
    this.snackBar.open(message, 'Close', config);
  }

  onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.classList.add('loaded');
  }

}
<<<<<<< HEAD


=======
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
