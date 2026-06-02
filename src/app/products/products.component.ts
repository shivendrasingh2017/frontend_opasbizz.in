import { HttpClient } from '@angular/common/http';
import { Component, Inject, inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewChild, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyService } from '../../service/currency.service';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ChangeDetectorRef } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoaderComponent } from '../loader/loader.component';
import { SecureStorageService } from '../services/secure-storage.service';

@Component({
  selector: 'app-products',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    LoaderComponent
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit, OnDestroy {

  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  @ViewChild('formContainer') formContainer!: ElementRef;

  isLoading = false;

  // ── Inquiry Form Fields (original) ──────────────────
  name: string = '';
  mobile: string = '';
  productName: string = '';
  email: string = '';
  message: string = '';
  isSent: boolean = false;
  countryCode = '+91';

  // ── Product Data ─────────────────────────────────────
  product: any;
  products: any;
  getAllList: any;
  dollarToINR: any;

  // ── Currency (original) ──────────────────────────────
  exchangeRates: any = {};
  selectedCurrency: string = 'USD';
  convertedPrice: number = 0;
  showDropdown: boolean = false;
  currencyList: string[] = [];
  quantity: number = 0;
  totalAmount: number = 0;
  quantityCheck: boolean = true;
  totalAmountInINR: number = 0;

  // ── User Session (original) ──────────────────────────
  userEmail: string | null = null;
  fullName: string | null = null;
  isActive: string | null = null;
  companyName: string | null = null;
  businessType: string | null = null;
  address: string | null = null;
  token: string | null = null;
  phoneNumber: string | null = null;
  userId: string | null = null;
  invoiceUrl: any | null = null;
<<<<<<< HEAD
  baseUrl: string = 'https://opasbizz.in/api';
=======
  baseUrl: string = 'https://opasinfra.com/backend';
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b

  // ── Quote Modal Fields (NEW) ──────────────────────────
  showQuoteModal: boolean = false;
  quoteName: string = '';
  quoteEmail: string = '';
  quotePhone: string = '';
  quoteQty: number = 0;
  quoteMessage: string = '';

  // ── Auto-scroll interval (original) ─────────────────
  private scrollInterval: any;
  private isInfiniteScrolling: boolean = true;

  // ── Currency Flags (original — full list) ────────────
  currencyFlags: any = {
    INR: 'in', USD: 'us', AED: 'ae', AFN: 'af', ALL: 'al', AMD: 'am',
    ANG: 'aw', AOA: 'ao', ARS: 'ar', AUD: 'au', AWG: 'aw', AZN: 'az',
    BAM: 'ba', BBD: 'bb', BDT: 'bd', BGN: 'bg', BHD: 'bh', BIF: 'bi',
    BMD: 'bm', BND: 'bn', BOB: 'bo', BRL: 'br', BSD: 'bs', BTN: 'bt',
    BWP: 'bw', BYN: 'by', BZD: 'bz', CAD: 'ca', CDF: 'cd', CHF: 'ch',
    CLP: 'cl', CNY: 'cn', COP: 'co', CRC: 'cr', CUP: 'cu', CVE: 'cv',
    CZK: 'cz', DJF: 'dj', DKK: 'dk', DOP: 'do', DZD: 'dz', EGP: 'eg',
    ERN: 'er', ETB: 'et', EUR: 'eu', FJD: 'fj', FKP: 'fk', FOK: 'fo',
    GBP: 'gb', GEL: 'ge', GGP: 'gg', GHS: 'gh', GIP: 'gi', GMD: 'gm',
    GNF: 'gn', GTQ: 'gt', GYD: 'gy', HKD: 'hk', HNL: 'hn', HRK: 'hr',
    HTG: 'ht', HUF: 'hu', IDR: 'id', ILS: 'il', IMP: 'im', IQD: 'iq',
    IRR: 'ir', ISK: 'is', JEP: 'je', JMD: 'jm', JOD: 'jo', JPY: 'jp',
    KES: 'ke', KGS: 'kg', KHR: 'kh', KID: 'ki', KMF: 'km', KRW: 'kr',
    KWD: 'kw', KYD: 'ky', KZT: 'kz', LAK: 'la', LBP: 'lb', LKR: 'lk',
    LRD: 'lr', LSL: 'ls', LYD: 'ly', MAD: 'ma', MDL: 'md', MGA: 'mg',
    MKD: 'mk', MMK: 'mm', MNT: 'mn', MOP: 'mo', MRU: 'mr', MUR: 'mu',
    MVR: 'mv', MWK: 'mw', MXN: 'mx', MYR: 'my', MZN: 'mz', NAD: 'na',
    NGN: 'ng', NIO: 'ni', NOK: 'no', NPR: 'np', NZD: 'nz', OMR: 'om',
    PAB: 'pa', PEN: 'pe', PGK: 'pg', PHP: 'ph', PKR: 'pk', PLN: 'pl',
    PYG: 'py', QAR: 'qa', RON: 'ro', RSD: 'rs', RUB: 'ru', RWF: 'rw',
    SAR: 'sa', SBD: 'sb', SCR: 'sc', SDG: 'sd', SEK: 'se', SGD: 'sg',
    SHP: 'sh', SLE: 'sl', SLL: 'sl', SOS: 'so', SRD: 'sr', SSP: 'ss',
    STN: 'st', SYP: 'sy', SZL: 'sz', THB: 'th', TJS: 'tj', TMT: 'tm',
    TND: 'tn', TOP: 'to', TRY: 'tr', TTD: 'tt', TVD: 'tv', TWD: 'tw',
    TZS: 'tz', UAH: 'ua', UGX: 'ug', UYU: 'uy', UZS: 'uz', VES: 've',
    VND: 'vn', VUV: 'vu', WST: 'ws', XAF: 'cm', XCD: 'vc', XDR: 'xu',
    XOF: 'sn', XPF: 'pf', YER: 'ye', ZAR: 'za', ZMW: 'zm', ZWL: 'zw'
  };

  http = inject(HttpClient);
  router = inject(Router);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private secureStorage: SecureStorageService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private currencyService: CurrencyService,
    private cdr: ChangeDetectorRef
  ) {
    this.getAllProductsList();
    this.userEmail    = this.secureStorage.getItem('email');
    this.isActive     = this.secureStorage.getItem('isActive');
    this.fullName     = this.secureStorage.getItem('fullName');
    this.businessType = this.secureStorage.getItem('businessType');
    this.companyName  = this.secureStorage.getItem('companyName');
    this.address      = this.secureStorage.getItem('address');
    this.token        = this.secureStorage.getItem('token');
    this.phoneNumber  = this.secureStorage.getItem('phoneNumber');
    this.userId       = this.secureStorage.getItem('userId');

<<<<<<< HEAD
    // console.log(this.userId, 'PRODUCT DATA>>>>>>>>>>', this.userEmail, '>>>>>>>>');
=======
    console.log(this.userId, 'PRODUCT DATA>>>>>>>>>>', this.userEmail, '>>>>>>>>');
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
  }

  // ════════════════════════════════════════════════════
  // LIFECYCLE
  // ════════════════════════════════════════════════════

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const product = params.get('item');
      this.product = product;
      if (product) {
<<<<<<< HEAD
        // console.log('Product ID from URL:', product);
=======
        console.log('Product ID from URL:', product);
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
        this.getProductDetails(product);
      } else {
        console.error('No product ID found in route params.');
      }
    });

    this.currencyService.getExchangeRates().subscribe((data: any) => {
      this.exchangeRates = data.conversion_rates;
      this.currencyList  = Object.keys(this.exchangeRates);
<<<<<<< HEAD
      // console.log('Exchange Rates Loaded', this.exchangeRates);
=======
      console.log('Exchange Rates Loaded', this.exchangeRates);
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
    });

    // Auto-scroll carousel every 4 seconds (optimized for smooth animation)
    this.scrollInterval = setInterval(() => {
      if (this.isInfiniteScrolling) {
        this.scrollRight();
      }
    }, 4000);
  }

  ngOnDestroy() {
    if (this.scrollInterval) {
      clearInterval(this.scrollInterval);
    }
    this.isInfiniteScrolling = false;
  }

  // ════════════════════════════════════════════════════
  // API CALLS (original)
  // ════════════════════════════════════════════════════

  async getAllProductsList() {
<<<<<<< HEAD
    this.http.get('https://opasbizz.in/api/opas/getImage').subscribe((res: any) => {
=======
    this.http.get('https://opasinfra.com/backend/opas/getImage').subscribe((res: any) => {
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      this.getAllList = res.data;
      // Duplicate products for infinite scroll effect
      if (this.getAllList && this.getAllList.length > 0) {
        this.getAllList = [...this.getAllList, ...this.getAllList];
      }
<<<<<<< HEAD
      // console.log('Images fetched successfully', this.getAllList);
=======
      console.log('Images fetched successfully', this.getAllList);
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      this.setupInfiniteScroll();
    });
  }

  private setupInfiniteScroll() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    setTimeout(() => {
      if (this.scrollContainer?.nativeElement) {
        const container = this.scrollContainer.nativeElement;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        
        // Watch scroll position and loop back when reaching end
        container.addEventListener('scroll', () => {
          if (this.isInfiniteScrolling) {
            const scrollPos = container.scrollLeft;
            const halfWidth = scrollWidth / 2;
            
            // When scrolled past midpoint, reset to beginning
            if (scrollPos >= halfWidth - clientWidth) {
              container.scrollLeft = 0;
            }
          }
        }, { passive: true });
      }
    }, 100);
  }

  async getProductDetails(item: any) {
<<<<<<< HEAD
    // console.log('getProductDetails>>>>>>>>>>>>>>>>>>>>>', item);
    this.http.get('https://opasbizz.in/api/opas/getOneProduct/' + item).subscribe((res: any) => {
=======
    console.log('getProductDetails>>>>>>>>>>>>>>>>>>>>>', item);
    this.http.get('https://opasinfra.com/backend/opas/getOneProduct/' + item).subscribe((res: any) => {
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      this.products       = res?.data;
      this.convertedPrice = this.products.price;
      this.quantity       = 0;
      this.calculateTotalAmount();
<<<<<<< HEAD
      // console.log('ROUTER Products Data successfully', res.data);
=======
      console.log('ROUTER Products Data successfully', res.data);
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ════════════════════════════════════════════════════
  // CURRENCY (original)
  // ════════════════════════════════════════════════════

  toggleCurrencyDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  onCurrencyChange(event: any) {
    this.selectedCurrency = event.value;
<<<<<<< HEAD
    // console.log('SELECTED CURRENCY>>>>>>>>>>>>', this.selectedCurrency);
=======
    console.log('SELECTED CURRENCY>>>>>>>>>>>>', this.selectedCurrency);
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
    this.convertPrice();
  }

  convertPrice() {
    if (this.exchangeRates[this.selectedCurrency]) {
      this.convertedPrice = this.products.price * this.exchangeRates[this.selectedCurrency];
    } else {
      this.convertedPrice = this.products.price;
    }
    this.calculateTotalAmount();
  }

  calculateTotalAmount() {
    const quantityInKg  = this.quantity * 1000;
    this.totalAmount    = Number((quantityInKg * this.convertedPrice).toFixed(2));

    if (this.exchangeRates['INR']) {
      this.totalAmountInINR = this.totalAmount * (this.exchangeRates['INR'] / this.exchangeRates[this.selectedCurrency]);
    } else {
      this.totalAmountInINR = this.totalAmount;
    }
  }

  // ════════════════════════════════════════════════════
  // CAROUSEL SCROLL (original)
  // ════════════════════════════════════════════════════

  scrollLeft() {
    if (isPlatformBrowser(this.platformId) && this.scrollContainer?.nativeElement?.scrollBy) {
      const container  = this.scrollContainer.nativeElement;
      const itemWidth  = container.children[0]?.offsetWidth || 200;
      const scrollAmount = itemWidth + 20; // Include gap

      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  }

  scrollRight() {
    if (isPlatformBrowser(this.platformId) && this.scrollContainer?.nativeElement?.scrollBy) {
      const container = this.scrollContainer.nativeElement;
      const itemWidth = container.children[0]?.offsetWidth || 200;
      const scrollAmount = itemWidth + 20; // Include gap

      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }

  // ════════════════════════════════════════════════════
  // SNACKBAR (original)
  // ════════════════════════════════════════════════════

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 2000,
      verticalPosition: 'top',
      horizontalPosition: 'center'
    });
  }

  // ════════════════════════════════════════════════════
  // INQUIRY FORM (original)
  // ════════════════════════════════════════════════════

  isFormValid(): boolean {
    return (
      this.name.trim() !== '' &&
      this.email.trim() !== '' &&
      this.email.includes('@') &&
      this.mobile.trim().length >= 8
    );
  }

  submitForm(): void {
    if (!this.isFormValid()) {
      alert('❌ Please fill out all required fields correctly.');
<<<<<<< HEAD
      // console.log('value>>>>>>>>>', this.name, this.email, this.product, this.countryCode, this.mobile, this.message);
=======
      console.log('value>>>>>>>>>', this.name, this.email, this.product, this.countryCode, this.mobile, this.message);
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      return;
    }

    const inquiryPayload = {
      fullName:    this.name,
      email:       this.email,
      productName: this.product,
      phoneCode:   this.countryCode,
      phoneNumber: this.mobile,
      message:     this.message,
      status:      'Pending',
      userId:      this.userId || null
    };

<<<<<<< HEAD
    // console.log('🔁 Submitting inquiry >>>>>', inquiryPayload);

    this.http.post('https://opasbizz.in/api/userInquiry/inquirySave', inquiryPayload).subscribe({
=======
    console.log('🔁 Submitting inquiry >>>>>', inquiryPayload);

    this.http.post('https://opasinfra.com/backend/userInquiry/inquirySave', inquiryPayload).subscribe({
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      next: (res: any) => {
        this.isSent = true;
        this.openSnackBar('✅ Inquiry sent successfully!', 'Close');
        alert("✅ Thank you for contacting us! We'll get back to you shortly.");
        this.resetForm();
      },
      error: (err) => {
        console.error('❌ Submission error:', err);
        alert('⚠️ Something went wrong. Please try again later.');
      }
    });
  }

  private resetForm(): void {
    this.name    = '';
    this.mobile  = '';
    this.product = '';
    this.email   = '';
    this.message = '';
    this.isSent  = false;
  }

  // ════════════════════════════════════════════════════
  // SCROLL TO FORM (NEW)
  // ════════════════════════════════════════════════════

  scrollToForm() {
    if (this.formContainer?.nativeElement) {
      this.formContainer.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ════════════════════════════════════════════════════
  // IMAGE ZOOM (NEW)
  // ════════════════════════════════════════════════════

  onImageMouseMove(event: MouseEvent) {
    if (!isPlatformBrowser(this.platformId)) return;

    const container = document.getElementById('zoomContainer');
    const img       = document.getElementById('productMainImg') as HTMLImageElement;
    const lens      = document.getElementById('zoomLens') as HTMLElement;
    const result    = document.getElementById('zoomResult') as HTMLElement;

    if (!lens || !result || !img || !container) return;

    const rect = container.getBoundingClientRect();

    // Zoom magnification ratio
    const zoomFactor = 3.5;
    const bgW = img.offsetWidth  * zoomFactor;
    const bgH = img.offsetHeight * zoomFactor;

    result.style.backgroundImage = `url('${img.src}')`;
    result.style.backgroundSize  = `${bgW}px ${bgH}px`;

    // Cursor position relative to container
    let x = event.clientX - rect.left - lens.offsetWidth  / 2;
    let y = event.clientY - rect.top  - lens.offsetHeight / 2;

    // Clamp within bounds
    x = Math.max(0, Math.min(x, img.offsetWidth  - lens.offsetWidth));
    y = Math.max(0, Math.min(y, img.offsetHeight - lens.offsetHeight));

    lens.style.left = `${x}px`;
    lens.style.top  = `${y}px`;

    const cx = bgW / img.offsetWidth;
    const cy = bgH / img.offsetHeight;

    result.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
  }

  onImageMouseLeave() {
    // CSS handles display via :hover — no JS needed
    // This hook is available for additional cleanup if needed
  }

  // ════════════════════════════════════════════════════
  // GET QUOTE MODAL (NEW)
  // ════════════════════════════════════════════════════

  openQuoteModal() {
    // Pre-fill quote form with inquiry form data if already filled
    if (this.name)   this.quoteName  = this.name;
    if (this.email)  this.quoteEmail = this.email;
    if (this.mobile) this.quotePhone = this.mobile;
    if (this.quantity > 0) this.quoteQty = this.quantity;

    this.showQuoteModal = true;
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  }

  closeQuoteModal() {
    this.showQuoteModal = false;
    document.body.style.overflow = '';
  }

  isQuoteValid(): boolean {
    return (
      this.quoteName.trim()  !== '' &&
      this.quoteEmail.trim() !== '' &&
      this.quoteEmail.includes('@')
    );
  }

  submitQuote(): void {
    if (!this.isQuoteValid()) {
      alert('❌ Please fill in Name and Email to submit a quote request.');
      return;
    }

    const quotePayload = {
      fullName:    this.quoteName,
      email:       this.quoteEmail,
      productName: this.products?.productName || this.product,
      phoneCode:   this.countryCode,
      phoneNumber: this.quotePhone,
      quantity:    this.quoteQty,
      message:     this.quoteMessage || `Quote request for ${this.quoteQty} Tons`,
      currency:    this.selectedCurrency,
      pricePerKg:  this.convertedPrice,
      estimatedTotal: this.quoteQty * 1000 * this.convertedPrice,
      status:      'Quote Request',
      userId:      this.userId || null
    };

<<<<<<< HEAD
    // console.log('📋 Submitting Quote >>>>>', quotePayload);

    // Using the same inquiry API endpoint for quote submission
    this.http.post('https://opasbizz.in/api/userInquiry/inquirySave', quotePayload).subscribe({
=======
    console.log('📋 Submitting Quote >>>>>', quotePayload);

    // Using the same inquiry API endpoint for quote submission
    this.http.post('https://opasinfra.com/backend/userInquiry/inquirySave', quotePayload).subscribe({
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
      next: (res: any) => {
        this.openSnackBar('✅ Quote request submitted!', 'Close');
        alert("✅ Your quote request has been submitted! We'll send you the best price shortly.");
        this.closeQuoteModal();
        this.resetQuoteForm();
      },
      error: (err) => {
        console.error('❌ Quote submission error:', err);
        alert('⚠️ Something went wrong. Please try again later.');
      }
    });
  }

  private resetQuoteForm(): void {
    this.quoteName    = '';
    this.quoteEmail   = '';
    this.quotePhone   = '';
    this.quoteQty     = 0;
    this.quoteMessage = '';
  }
<<<<<<< HEAD
}

=======
}
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
