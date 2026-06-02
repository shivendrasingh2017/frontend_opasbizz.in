// ============================================================
//  Opas Bizz Pvt Ltd  |  www.opasbizz.in
//  Careers Component  —  Reactive Forms + API driven
// ============================================================

import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders, HttpEventType } from '@angular/common/http';
import { Subject } from 'rxjs';
import { takeUntil, finalize, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
// import { SecureStorageService } from '../../services/secure-storage.service';
import { SecureStorageService } from '../../services/secure-storage.service';


// ── Models ───────────────────────────────────────────────────

export interface Job {
  id: string;
  _id?: string;
  title: string;
  department: string;
  location: string;
  jobType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship';
  salaryMin: number | null;
  salaryMax: number | null;
  experience: string;
  description: string;
  requirements: string[];
  skills: string[];
  postedAt: string | Date;
  isActive: boolean;
  applicantCount?: number;
}

export interface Applicant {
  id: string;
  _id?: string;
  applicationId?: string;
  jobId: string | { _id?: string; title?: string; [key: string]: any };
  jobTitle?: string;
  name: string;
  email: string;
  phone: string;
  experience: number;
  currentCompany?: string;
  portfolioUrl?: string;
  coverLetter?: string;
  noticePeriod: string;
  currentCTC?: number;
  expectedCTC?: number;
  resume?: string;
  appliedAt: string;
  createdAt?: string;
  updatedAt?: string;
  status: 'Applied' | 'Shortlisted' | 'Interview' | 'Rejected' | 'Accepted';
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: { total: number; page: number; pageSize: number };
}

// ── Component ────────────────────────────────────────────────

@Component({
  selector: 'app-career',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatSnackBarModule],
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.css'],
})
export class CareerComponent implements OnInit, OnDestroy {

  // ── Config ──────────────────────────────────────────────
<<<<<<< HEAD
  private readonly API = 'https://opasbizz.in/api';
=======
  private readonly API = 'https://opasinfra.com/backend';
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b

  readonly perks = [
    { icon: '🌾', title: 'Grain Expertise', desc: 'Deep knowledge in wheat, rice, maize, and other grains with market insights.' },
    { icon: '🚛', title: 'Efficient Logistics', desc: 'Streamlined supply chain from farm to market with timely deliveries.' },
    { icon: '💼', title: 'Business Growth', desc: 'Opportunities for career advancement in a growing trading company.' },
    { icon: '📈', title: 'Market Leadership', desc: 'Competitive pay and bonuses based on performance and market trends.' },
    { icon: '🤝', title: 'Trusted Partnerships', desc: 'Build lasting relationships with farmers, suppliers, and clients.' },
    { icon: '🏢', title: 'Modern Facilities', desc: 'State-of-the-art warehousing and processing facilities.' },
  ];

  // ── State ───────────────────────────────────────────────
  allJobs: Job[] = [];
  filteredJobs: Job[] = [];
  loadingJobs = true;

  selectedJob: Job | null = null;   // job detail modal
  applyingFor: Job | null = null;   // apply modal
  activeFilter: 'all' | string = 'all';
  
  // Pagination
  currentPage = 1;
  pageSize = 10;
  totalJobs = 0;

  // Upload
  resumeFile: File | null = null;
  resumeError = '';
  uploadProgress = 0;
  submitState: 'idle' | 'submitting' | 'success' | 'error' = 'idle';
  submitMsg = '';

  // Admin
  isAdminMode = false;
  userStatus: any;

  // Admin Job Modal
  showJobModal = false;
  editingJob: Job | null = null;
  jobFormSubmitting = false;

  // Applicants View
  showApplicantsModal = false;
  viewingApplicantsFor: Job | null = null;
  applicants: Applicant[] = [];
  loadingApplicants = false;

  // Candidates List (Admin)
  allCandidates: Applicant[] = [];
  loadingCandidates = false;

  // ── Forms ────────────────────────────────────────────────
  filterForm!: FormGroup;
  applyForm!: FormGroup;
  jobForm!: FormGroup; // Admin job form for add/edit

  private destroy$ = new Subject<void>();
  userId: any;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private secureStorage: SecureStorageService,
    private cdr: ChangeDetectorRef,
  ) {
    this.userId = this.secureStorage.getItem('userId')?.replace(/"/g, '') || '';
    const rawStatus = this.secureStorage.getItem('userStatus');
    this.userStatus = this.parseStorageValue(rawStatus);
    this.isAdminMode = this.isAdminStatus(this.userStatus);

<<<<<<< HEAD
    // console.log("ADMIN DATA GET >>>>>>>>>>>>>>>>>>>>", this.userId, ">>>>>>>>>", this.userStatus);
=======
    console.log("ADMIN DATA GET >>>>>>>>>>>>>>>>>>>>", this.userId, ">>>>>>>>>", this.userStatus);
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b

    // if (this.userStatus && typeof this.userStatus === 'object') {
    //   // userStatus is loaded and ready for use
    // }
  }

  private normalizeJob(job: any): Job {
    return {
      ...job,
      id: job.id ?? job._id ?? '',
    };
  }

  private normalizeJobs(jobs: any[]): Job[] {
    return jobs.map(job => this.normalizeJob(job));
  }

  private normalizeApplicant(applicant: any): Applicant {
    const jobId = applicant.jobId;
    const normalizedJobId = typeof jobId === 'object' && jobId !== null ? (jobId._id ?? jobId.id ?? '') : jobId;
    const jobTitle = typeof jobId === 'object' && jobId !== null ? (jobId.title ?? '') : '';

    return {
      ...applicant,
      id: applicant.applicationId ?? applicant.id ?? applicant._id ?? '',
      applicationId: applicant.applicationId ?? applicant.id ?? applicant._id ?? '',
      jobId: normalizedJobId,
      jobTitle,
    };
  }

  private normalizeApplicants(applicants: any[]): Applicant[] {
    return applicants.map(applicant => this.normalizeApplicant(applicant));
  }

  // ── Lifecycle ─────────────────────────────────────────────

  ngOnInit(): void {
    this.buildForms();
    this.logLocalStorageData();
    this.loadJobs();
    if (this.isAdminMode) {
      this.loadAllCandidates();
    }
    this.watchFilters();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ── Form Builders ─────────────────────────────────────────

  buildForms(): void {
    // ─ Filter
    this.filterForm = this.fb.group({
      search: [''],
      department: [''],
      jobType: [''],
      location: [''],
    });

    // ─ Apply
    this.applyForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      experience: [null, [Validators.required, Validators.min(0), Validators.max(40)]],
      currentCompany: [''],
      portfolioUrl: ['', Validators.pattern(/^https?:\/\/.+/)],
      coverLetter: ['', Validators.maxLength(1500)],
      noticePeriod: ['', Validators.required],
      currentCTC: [null],
      expectedCTC: [null],
    });

    // ─ Admin Job Form
    this.jobForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      department: ['', [Validators.required]],
      location: ['', [Validators.required]],
      jobType: ['Full-Time', [Validators.required]],
      experience: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(50), Validators.maxLength(2000)]],
      salaryMin: [null, [Validators.min(0)]],
      salaryMax: [null, [Validators.min(0)]],
      requirements: [''],
      skills: [''],
      isActive: [true],
    }, {
      validators: this.salaryRangeValidator
    });
  }

  isInvalid(controlName: string, formName: 'apply' | 'job' = 'apply'): boolean {
    const form = formName === 'apply' ? this.applyForm : this.jobForm;
    const control = form.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  getJobFormErrorMessage(controlName: string): string {
    const control = this.jobForm.get(controlName);
    if (!control || !control.errors) {
      return '';
    }
    if (control.hasError('required')) {
      return `${this.getFieldLabel(controlName)} is required.`;
    }
    if (control.hasError('minlength')) {
      return `${this.getFieldLabel(controlName)} must be at least ${control.errors['minlength'].requiredLength} characters.`;
    }
    if (control.hasError('maxlength')) {
      return `${this.getFieldLabel(controlName)} cannot exceed ${control.errors['maxlength'].requiredLength} characters.`;
    }
    if (control.hasError('min')) {
      return `${this.getFieldLabel(controlName)} must be at least ${control.errors['min'].min}.`;
    }
    if (control.hasError('salaryRange')) {
      return 'Minimum salary cannot be greater than maximum salary.';
    }
    return '';
  }

  private getFieldLabel(controlName: string): string {
    const labels: { [key: string]: string } = {
      title: 'Job Title',
      department: 'Department',
      location: 'Location',
      jobType: 'Job Type',
      experience: 'Experience',
      description: 'Description',
      salaryMin: 'Minimum Salary',
      salaryMax: 'Maximum Salary',
    };
    return labels[controlName] || controlName;
  }

  private salaryRangeValidator(group: any): { [key: string]: any } | null {
    const min = group.get('salaryMin')?.value;
    const max = group.get('salaryMax')?.value;
    if (min && max && min > max) {
      return { salaryRange: true };
    }
    return null;
  }

  getErrorMessage(controlName: string): string {
    const control = this.applyForm.get(controlName);
    if (!control || !control.errors) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('minlength')) {
      return `Minimum ${control.errors['minlength'].requiredLength} characters required.`;
    }
    if (control.hasError('email')) {
      return 'Please enter a valid email address.';
    }
    if (control.hasError('pattern')) {
      if (controlName === 'phone') {
        return 'Enter a valid 10-digit Indian number starting with 6-9.';
      }
      if (controlName === 'portfolioUrl') {
        return 'Please enter a valid URL starting with https://.';
      }
      return 'Invalid format.';
    }
    if (control.hasError('min')) {
      return `Minimum value is ${control.errors['min'].min}.`;
    }
    if (control.hasError('max')) {
      return `Maximum value is ${control.errors['max'].max}.`;
    }
    return '';
  }

  private showSuccessSnack(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 4000 });
  }

  private showErrorSnack(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 4000 });
  }

  trackByJobId(index: number, job: Job): string {
    return job.id;
  }

  trackByApplicantId(index: number, applicant: Applicant): string {
    return applicant.id;
  }

  getFormattedRequirements(): string {
    if (!this.selectedJob?.requirements?.length) return '';
    return '\n' + this.selectedJob.requirements.map(req => req.trim()).join('\n');
  }

  getFormattedSkills(): string {
    if (!this.selectedJob?.skills?.length) return '';
    return '\n' + this.selectedJob.skills.map(skill => skill.trim()).join('\n');
  }

  formatPostedAt(value: string | Date | undefined | null): string {
    if (!value) {
      return '';
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      return '';
    }
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  }

  // ── Admin Mode ───────────────────────────────────────────

  /**
   * Log all localStorage data and secureStorage decrypted data for debugging
   */
  private logLocalStorageData(): void {
    
    try {
      // Get all localStorage keys
      const keys = Object.keys(localStorage);
      
      if (keys.length === 0) {
        return;
      }
      
      keys.forEach(key => {
        try {
          const rawValue = localStorage.getItem(key);
          
          // Show encrypted raw value
          
          // Try to get decrypted value using secureStorage
          try {
            const decryptedValue = this.secureStorage.getItem(key);
            if (decryptedValue !== null) {
              
              // Special handling for user data
              if (key === 'user') {
              }
              
              // Special handling for userStatus
              if (key === 'userStatus') {
              }
            } else {
            }
          } catch (decryptError) {
          }
        } catch (error) {
        }
      });
    } catch (error) {
    }
    
  }

  /**
   * Check if user is admin from secureStorage (public method for template)
   */
  /**
   * Get user data from secureStorage
   */
  private getUserFromStorage(): any {
    try {
      return this.secureStorage.getItem('user');
    } catch (error) {
      return null;
    }
  }

  private parseStorageValue(value: any): any {
    if (value == null) {
      return value;
    }
    if (typeof value !== 'string') {
      return value;
    }

    try {
      const parsed = JSON.parse(value);
      return parsed;
    } catch {
      return value;
    }
  }

  private isAdminStatus(value: any): boolean {
    if (value == null) {
      return false;
    }
    if (typeof value === 'string') {
      return value.trim().toLowerCase() === 'admin';
    }
    if (typeof value === 'object') {
      const status = value.status ?? value.userStatus ?? value.role ?? '';
      return status?.toString()?.trim()?.toLowerCase() === 'admin';
    }
    return false;
  }

  // ── Load Jobs ─────────────────────────────────────────────
  /**
   * GET /api/v1/careers/jobs
   * Supports query params: page, pageSize, search, department, jobType, location
   * Response: ApiResponse<Job[]> with pagination data
   */
  loadJobs(): void {
    if (this.isAdminMode) {
      this.loadAllJobsForAdmin();
      return;
    }

    this.loadingJobs = true;
    const params = new URLSearchParams();
    params.append('page', this.currentPage.toString());
    params.append('pageSize', this.pageSize.toString());
    
    this.http
      .get<ApiResponse<Job[]>>(`${this.API}/careers/jobs?${params.toString()}`)
      .pipe(takeUntil(this.destroy$), finalize(() => {
        this.loadingJobs = false;
      }))
      .subscribe({
        next: (res) => {
<<<<<<< HEAD
          // console.log("RESPONCE,>>>>>>>>>>>>",res)
=======
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
          // For regular users, only show active jobs from the backend
          const activeJobs = this.normalizeJobs(res.data ?? []).filter(job => job.isActive);
          this.allJobs = activeJobs;
          this.filteredJobs = [...this.allJobs];
          if (res.pagination) {
            this.totalJobs = res.pagination.total;
            this.currentPage = res.pagination.page;
            this.pageSize = res.pagination.pageSize;
          }
        },
        error: () => {
          // Backend failed; do not use sample data
          this.allJobs = [];
          this.filteredJobs = [];
        }
      });
  }

  // ── Filter / Search ───────────────────────────────────────

  watchFilters(): void {
    this.filterForm.valueChanges.pipe(
      debounceTime(200),
      distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
      takeUntil(this.destroy$),
    ).subscribe(() => this.applyFilters());
  }

  applyFilters(): void {
    const { search, department, jobType, location } = this.filterForm.value;
    this.currentPage = 1;
    this.loadJobsWithFilters(search, department, jobType, location);
  }

  private loadJobsWithFilters(search?: string, department?: string, jobType?: string, location?: string): void {
    this.loadingJobs = true;
    const params = new URLSearchParams();
    
    params.append('page', this.currentPage.toString());
    params.append('pageSize', this.pageSize.toString());
    if (search) params.append('search', search);
    if (department || this.activeFilter !== 'all') {
      params.append('department', department || this.activeFilter);
    }
    if (jobType) params.append('jobType', jobType);
    if (location) params.append('location', location);

    this.http
      .get<ApiResponse<Job[]>>(`${this.API}/careers/jobs?${params.toString()}`)
      .pipe(takeUntil(this.destroy$), finalize(() => {
        this.loadingJobs = false;
      }))
      .subscribe({
        next: (res) => {
          let jobs = this.normalizeJobs(res.data ?? []);
          // For regular users, only show active jobs
          if (!this.isAdminMode) {
            jobs = jobs.filter(job => job.isActive);
          }
          this.filteredJobs = jobs;
          if (res.pagination) {
            this.totalJobs = res.pagination.total;
            this.currentPage = res.pagination.page;
            this.pageSize = res.pagination.pageSize;
          }
        },
        error: () => {
          // Backend failed during filtered load; do not use sample data
          this.filteredJobs = this.isAdminMode ? this.allJobs : [];
        }
      });
  }

  clearFilters(): void {
    this.filterForm.reset();
    this.activeFilter = 'all';
    this.currentPage = 1;
    this.loadJobs();
  }

  // ── Job Detail Panel ───────────────────────────────────────
  openDetail(job: Job): void {
    this.selectedJob = job;
    setTimeout(() => {
      document.querySelector('.job-detail-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  closeDetailModal(): void {
    this.selectedJob = null;
  }

  closeDetail(event: Event): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.closeDetailModal();
    }
  }

  setFilter(dept: string): void {
    this.activeFilter = dept;
    this.filterForm.patchValue({ department: dept === 'all' ? '' : dept }, { emitEvent: false });
    this.currentPage = 1;
    this.loadJobsWithFilters(
      this.filterForm.get('search')?.value,
      dept === 'all' ? '' : dept,
      this.filterForm.get('jobType')?.value,
      this.filterForm.get('location')?.value
    );
  }

  scrollToJobs(): void {
    document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' });
  }

  // ── Apply Modal ───────────────────────────────────────────

  openApply(job: Job, event?: MouseEvent): void {
    event?.stopPropagation();
    this.applyingFor = job;
    this.resumeFile = null;
    this.resumeError = '';
    this.uploadProgress = 0;
    this.submitState = 'idle';
    this.submitMsg = '';
    this.applyForm.reset();
    // Small timeout to ensure *ngIf renders modal before overflow set
    setTimeout(() => {
      document.body.style.overflow = 'hidden';
    }, 10);

    Object.keys(this.applyForm.controls).forEach(key => {
      const control = this.applyForm.get(key);
      // no-op: removed debug logging for form controls
    });
  }

  closeApply(event?: Event): void {
    if (this.submitState === 'submitting') return;
    // Agar event hai aur backdrop click nahi hai, to return (sirf backdrop click se close ho)
    if (event && !(event.target as HTMLElement).classList.contains('modal-backdrop')) {
      return;
    }
    this.resetApplyModal();
  }

  closeApplyModal(): void {
    // Direct close - button click se, event check nahi chahiye
    if (this.submitState === 'submitting') return;
    this.resetApplyModal();
  }

  private resetApplyModal(): void {
    this.applyingFor = null;
    this.applyForm.reset();
    this.resumeFile = null;
    this.resumeError = '';
    this.uploadProgress = 0;
    this.submitState = 'idle';
    this.submitMsg = '';
    document.body.style.overflow = '';
  }

  onResumeSelect(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.resumeError = '';
    if (!file) {
      return;
    }
    
    const allowed = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!allowed.includes(file.type)) {
      this.resumeError = 'Only PDF, DOC or DOCX files are accepted.';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.resumeError = 'File must be under 5 MB.';
      return;
    }
    
    this.resumeFile = file;
  }

  sanitizePhoneNumber(event: Event): void {
    const input = (event.target as HTMLInputElement);
    let value = input.value;
    
    // Remove all non-digit characters
    value = value.replace(/\D/g, '');
    
    // Remove country code 91 if it's at the start
    if (value.startsWith('91') && value.length > 10) {
      value = value.substring(2);
    }
    
    // Keep only last 10 digits
    if (value.length > 10) {
      value = value.substring(value.length - 10);
    }
    
    // Update form control
    this.applyForm.get('phone')?.setValue(value, { emitEvent: false });
    
    if (value.length > 0) {
      // no-op: removed debug logging
    }
  }

  // ── Submit Application ────────────────────────────────────
  /**
   * POST /api/v1/careers/applications  (multipart/form-data)
   * Fields: jobId, name, email, phone, experience, currentCompany,
   *         portfolioUrl, coverLetter, noticePeriod, currentCTC,
   *         expectedCTC, resume (file)
   * Response: ApiResponse<{ applicationId: string }>
   */
  submitApplication(): void {
    if (this.applyForm.invalid) {
      this.applyForm.markAllAsTouched();
      this.showErrorSnack('Please fix the highlighted fields and try again.');
      
      // Log detailed validation errors
      
      // Check each form control for errors
      const formControls = this.applyForm.controls;
      let errorCount = 0;
      
      Object.keys(formControls).forEach(key => {
        const control = formControls[key];
        if (control.invalid) {
          errorCount++;
          
          // Provide specific error messages
          if (control.hasError('required')) {
          }
          if (control.hasError('minlength')) {
          }
          if (control.hasError('email')) {
          }
          if (control.hasError('pattern')) {
          }
          if (control.hasError('min')) {
          }
          if (control.hasError('max')) {
          }
        } else {
        }
      });
      
      
      return;
    }
    if (!this.resumeFile) {
      this.resumeError = 'Please upload your resume to continue.';
      return;
    }

    if (!this.applyingFor) {
      this.submitState = 'error';
      this.submitMsg = 'Please select a job before submitting your application.';
      return;
    }

    const jobId = this.applyingFor.id || this.applyingFor._id;
    if (!jobId) {
      this.submitState = 'error';
      this.submitMsg = 'Unable to determine the selected job. Please reopen the application form.';
      return;
    }

    this.submitState = 'submitting';
    this.uploadProgress = 0;

    const fd = new FormData();
    fd.append('jobId', jobId);
    
    // Log form data being sent
    
    Object.entries(this.applyForm.value).forEach(([k, v]) => {
      // Only include non-null, non-undefined, non-empty values
      if (v !== null && v !== undefined && v !== '') {
        fd.append(k, String(v));
      }
    });
    
    if (this.resumeFile) {
      fd.append('resume', this.resumeFile, this.resumeFile.name);
    }

    this.http
      .post<ApiResponse<{ applicationId: string }>>(
        `${this.API}/careers/applications`,
        fd,
        { reportProgress: true, observe: 'events' },
      )
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (event) => {
          if (event.type === HttpEventType.UploadProgress && event.total) {
            this.uploadProgress = Math.round((event.loaded / event.total) * 100);
          }
          if (event.type === HttpEventType.Response) {
            const res = event.body as ApiResponse<{ applicationId: string }>;
            if (res?.success) {
              this.submitState = 'success';
              this.submitMsg = `✅ Application submitted successfully! ID: ${res.data.applicationId}`;
              this.showSuccessSnack('Application submitted successfully!');
              
              // Reset form immediately
              this.applyForm.reset();
              this.resumeFile = null;
              this.resumeError = '';
              this.uploadProgress = 0;
              
              // Close modal after 3.5 seconds
              setTimeout(() => {
                this.closeApply();
                this.selectedJob = null; // Also close job detail panel
              }, 3500);
            } else {
              this.submitState = 'error';
              this.submitMsg = res.message || 'Submission failed. Please try again.';
              this.showErrorSnack(this.submitMsg);
            }
          }
        },
        error: (e) => {
          this.submitState = 'error';
          this.submitMsg = e?.error?.message || 'Submission failed. Please try again.';
          this.showErrorSnack(this.submitMsg);
        },
      });
  }

  // ── Admin Job Management ──────────────────────────────────

  /**
   * GET /api/v1/careers/admin/jobs - Get all jobs for admin dashboard (including inactive jobs)
   */
  loadAllJobsForAdmin(): void {
    this.loadingJobs = true;
    const params = new URLSearchParams();
    params.append('page', this.currentPage.toString());
    params.append('pageSize', this.pageSize.toString());

    // Include current filter values
    const { search, department, jobType, location } = this.filterForm.value;
    if (search) params.append('search', search);
    if (department || this.activeFilter !== 'all') {
      params.append('department', department || this.activeFilter);
    }
    if (jobType) params.append('jobType', jobType);
    if (location) params.append('location', location);

    // Get authentication token
    const token = this.secureStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    this.http
      .get<ApiResponse<Job[]>>(`${this.API}/careers/admin/jobs?${params.toString()}`, { headers })
      .pipe(takeUntil(this.destroy$), finalize(() => {
        this.loadingJobs = false;
      }))
      .subscribe({
        next: (res) => {
          if (res?.success && res.data) {
            this.allJobs = this.normalizeJobs(res.data);
            this.filteredJobs = [...this.allJobs];
            if (res.pagination) {
              this.totalJobs = res.pagination.total;
              this.currentPage = res.pagination.page;
              this.pageSize = res.pagination.pageSize;
            }
            const activeCount = this.allJobs.filter(job => job.isActive).length;
            const inactiveCount = this.allJobs.filter(job => !job.isActive).length;
          } else {
            this.showErrorSnack(res?.message || 'Failed to load jobs');
          }
        },
        error: (err) => {

          this.allJobs = [];
          this.filteredJobs = [];

          let errorMessage = 'Failed to load jobs';
          if (err.status === 0) {
            errorMessage = 'Cannot connect to server. Please check if the backend is running.';
          } else if (err.status === 404) {
            errorMessage = 'API endpoint not found. Please check the backend routes.';
          } else if (err.status === 401) {
            errorMessage = 'Authentication required. Please check admin permissions.';
          } else if (err.error?.message) {
            errorMessage = err.error.message;
          }

          this.showErrorSnack(errorMessage);
        },
      });
  }

  /**
   * Load sample jobs when API is not available (for demo purposes)
   */
  private loadSampleJobsForAdmin(): void {
    this.allJobs = this.sampleJobs();
    this.filteredJobs = [...this.allJobs];
    this.loadingJobs = false;
    this.showSuccessSnack('Loaded sample jobs (API not available)');
  }

  /**
   * Generate sample jobs for demo purposes
   */
  private sampleJobs(): Job[] {
    return [
      {
        id: 'sample-1',
        title: 'Senior Software Engineer',
        department: 'Engineering',
        location: 'Delhi, India',
        jobType: 'Full-Time',
        salaryMin: 8,
        salaryMax: 15,
        experience: '3–5 yrs',
        description: 'We are looking for a Senior Software Engineer to join our team. You will be responsible for developing and maintaining web applications using modern technologies.',
        requirements: [
          '3+ years of experience in software development',
          'Strong knowledge of JavaScript/TypeScript',
          'Experience with Angular or React',
          'Familiarity with Node.js and REST APIs'
        ],
        skills: ['JavaScript', 'TypeScript', 'Angular', 'Node.js', 'REST APIs'],
        isActive: true,
        postedAt: new Date().toISOString(),
      },
      {
        id: 'sample-2',
        title: 'Marketing Manager',
        department: 'Marketing',
        location: 'Mumbai, India',
        jobType: 'Full-Time',
        salaryMin: 6,
        salaryMax: 12,
        experience: '2–4 yrs',
        description: 'Join our marketing team to drive brand awareness and customer engagement through innovative digital marketing strategies.',
        requirements: [
          '2+ years of marketing experience',
          'Experience with digital marketing tools',
          'Strong analytical and communication skills',
          'Knowledge of SEO and social media marketing'
        ],
        skills: ['Digital Marketing', 'SEO', 'Social Media', 'Analytics', 'Content Creation'],
        isActive: true,
        postedAt: new Date().toISOString(),
      },
      {
        id: 'sample-3',
        title: 'Data Analyst',
        department: 'Analytics',
        location: 'Bangalore, India',
        jobType: 'Full-Time',
        salaryMin: 5,
        salaryMax: 10,
        experience: '1–3 yrs',
        description: 'We need a Data Analyst to help us make data-driven decisions. You will work with large datasets to extract insights and create reports.',
        requirements: [
          '1+ years of data analysis experience',
          'Proficiency in SQL and Excel',
          'Knowledge of Python or R for data analysis',
          'Experience with data visualization tools'
        ],
        skills: ['SQL', 'Excel', 'Python', 'Data Visualization', 'Statistics'],
        isActive: false,
        postedAt: new Date().toISOString(),
      },
      {
        id: 'sample-4',
        title: 'UI/UX Designer',
        department: 'Design',
        location: 'Pune, India',
        jobType: 'Contract',
        salaryMin: 4,
        salaryMax: 8,
        experience: '2–4 yrs',
        description: 'Create beautiful and intuitive user interfaces for our web and mobile applications. Work closely with product and engineering teams.',
        requirements: [
          '2+ years of UI/UX design experience',
          'Proficiency in Figma, Sketch, or Adobe XD',
          'Strong portfolio demonstrating design skills',
          'Understanding of user-centered design principles'
        ],
        skills: ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Prototyping'],
        isActive: true,
        postedAt: new Date().toISOString(),
      },
    ];
  }

  /**
   * POST /api/v1/careers/admin/jobs - Create new job
   */
  createJob(jobData: Partial<Job>): void {

    // Get authentication token
    const token = this.secureStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    this.http
      .post<ApiResponse<Job>>(`${this.API}/careers/admin/jobs`, jobData, { headers })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          if (res?.success && res.data) {
            this.allJobs.unshift(this.normalizeJob(res.data));
            this.filteredJobs = [...this.allJobs];
            this.showSuccessSnack('Job created successfully');
            this.onJobFormSuccess(); // Close modal on success
          } else {
            this.showErrorSnack(res?.message || 'Failed to create job');
            this.onJobFormError();
          }
        },
        error: (err) => {

          let errorMessage = 'Failed to create job';
          if (err.status === 0) {
            errorMessage = 'Cannot connect to server. Please check if the backend is running.';
            // Fallback: Simulate job creation for demo purposes
            this.simulateJobCreation(jobData);
          } else if (err.status === 404) {
            errorMessage = 'API endpoint not found. Please check the backend routes.';
            // Fallback: Simulate job creation for demo purposes
            this.simulateJobCreation(jobData);
          } else if (err.status === 401) {
            errorMessage = 'Authentication required. Please check admin permissions.';
          } else if (err.error?.message) {
            errorMessage = err.error.message;
          }

          this.showErrorSnack(errorMessage);
          this.onJobFormError(); // Handle modal error state
        },
      });
  }

  /**
   * Simulate job creation when API is not available (for demo purposes)
   */
  private simulateJobCreation(jobData: Partial<Job>): void {

    // Create a mock job with generated ID
    const mockJob: Job = {
      id: `job_${Date.now()}`,
      _id: `job_${Date.now()}`,
      title: jobData.title || 'Untitled Job',
      department: jobData.department || 'General',
      location: jobData.location || 'Remote',
      jobType: jobData.jobType || 'Full-Time',
      salaryMin: jobData.salaryMin || null,
      salaryMax: jobData.salaryMax || null,
      experience: jobData.experience || 'Not specified',
      description: jobData.description || 'No description provided',
      requirements: jobData.requirements || [],
      skills: jobData.skills || [],
      postedAt: new Date().toISOString(),
      isActive: jobData.isActive ?? true,
      applicantCount: 0,
    };

    // Add to jobs list
    this.allJobs.unshift(mockJob);
    this.filteredJobs = [...this.allJobs];

    this.showSuccessSnack('Job created successfully (simulated)');
    this.onJobFormSuccess(); // Close modal on success
  }

  /**
   * PATCH /api/v1/careers/admin/jobs/:jobId - Update existing job
   */
  updateJob(jobId: string, jobData: Partial<Job>): void {

    // Get authentication token
    const token = this.secureStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    this.http
      .patch<ApiResponse<Job>>(`${this.API}/careers/admin/jobs/${jobId}`, jobData, { headers })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          if (res?.success && res.data) {
            const index = this.allJobs.findIndex(job => job.id === jobId);
            if (index !== -1) {
              this.allJobs[index] = this.normalizeJob(res.data);
              this.filteredJobs = [...this.allJobs];
            }
            this.showSuccessSnack('Job updated successfully');
            this.onJobFormSuccess(); // Close modal on success
          } else {
            this.showErrorSnack(res?.message || 'Failed to update job');
          }
        },
        error: (err) => {

          let errorMessage = 'Failed to update job';
          if (err.status === 0) {
            errorMessage = 'Cannot connect to server. Please check if the backend is running.';
            // Fallback: Simulate job update for demo purposes
            this.simulateJobUpdate(jobId, jobData);
          } else if (err.status === 404) {
            errorMessage = 'API endpoint not found or job not found.';
          } else if (err.status === 401) {
            errorMessage = 'Authentication required. Please check admin permissions.';
          } else if (err.error?.message) {
            errorMessage = err.error.message;
          }

          this.showErrorSnack(errorMessage);
          this.onJobFormError(); // Handle modal error state
        },
      });
  }

  /**
   * Simulate job update when API is not available (for demo purposes)
   */
  private simulateJobUpdate(jobId: string, jobData: Partial<Job>): void {

    const index = this.allJobs.findIndex(job => job.id === jobId);
    if (index !== -1) {
      // Update the job with new data
      this.allJobs[index] = {
        ...this.allJobs[index],
        ...jobData
      };
      this.filteredJobs = [...this.allJobs];

      this.showSuccessSnack('Job updated successfully (simulated)');
      this.onJobFormSuccess(); // Close modal on success
    } else {
      this.showErrorSnack('Job not found');
      this.onJobFormError(); // Handle modal error state
    }
  }

  deactivateJob(jobId: string): void {
    const job = this.allJobs.find(j => j.id === jobId);
    if (!job) {
      this.showErrorSnack('Job not found');
      return;
    }

    if (!confirm(`Are you sure you want to deactivate "${job.title}"? The job will be hidden from regular users but can be reactivated later.`)) {
      return;
    }


    // Use the existing toggleJobStatus method but force deactivate
    this.updateJob(jobId, { isActive: false });
  }

  /**
   * Simulate job deletion when API is not available (for demo purposes)
   */
  private simulateJobDeletion(jobId: string): void {

    const index = this.allJobs.findIndex(job => job.id === jobId);
    if (index !== -1) {
      const deletedJob = this.allJobs[index];
      this.allJobs.splice(index, 1);
      this.filteredJobs = [...this.allJobs];

      this.showSuccessSnack('Job deleted successfully (simulated)');
    } else {
      this.showErrorSnack('Job not found');
    }
  }

  // ── Admin Job Modal ──────────────────────────────────────

  openJobModal(job?: Job): void {
    this.editingJob = job || null;
    this.showJobModal = true;
    this.jobFormSubmitting = false;
    this.cdr.detectChanges(); // Force Angular to detect showJobModal change

    if (job) {
      // Edit mode - populate form
      this.jobForm.patchValue({
        title: job.title,
        department: job.department,
        location: job.location,
        jobType: job.jobType,
        experience: job.experience,
        description: job.description,
        salaryMin: job.salaryMin,
        salaryMax: job.salaryMax,
        requirements: (job.requirements || []).join('\n'),
        skills: (job.skills || []).join('\n'),
        isActive: job.isActive,
      });
    } else {
      // Add mode - reset form
      this.jobForm.reset({
        title: '',
        department: '',
        location: '',
        jobType: 'Full-Time',
        experience: '',
        description: '',
        salaryMin: null,
        salaryMax: null,
        requirements: '',
        skills: '',
        isActive: true,
      });
    }

    this.cdr.detectChanges();
    setTimeout(() => {
      const formPanel = document.querySelector('.admin-job-form-panel');
      formPanel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  closeJobModal(): void {
    if (this.jobFormSubmitting) return;
    this.showJobModal = false;
    this.editingJob = null;
    this.jobForm.reset();
    this.cdr.detectChanges();

    setTimeout(() => {
      const openPositions = document.getElementById('jobs');
      openPositions?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  closeJobModalOnBackdrop(event: Event): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.closeJobModal();
    }
  }

  submitJobForm(): void {
    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      this.showErrorSnack('Please fix the highlighted fields and try again.');
      return;
    }

    this.jobFormSubmitting = true;
    const formData = this.jobForm.value;

    // Process requirements and skills from string to array
    if (typeof formData.requirements === 'string') {
      formData.requirements = formData.requirements.split('\n').map((r: string) => r.trim()).filter((r: string) => r);
    }
    if (typeof formData.skills === 'string') {
      formData.skills = formData.skills.split('\n').map((s: string) => s.trim()).filter((s: string) => s);
    }


    if (this.editingJob) {
      // Update existing job
      this.updateJob(this.editingJob.id, formData);
    } else {
      // Create new job
      this.createJob(formData);
    }
  }

  // Handle successful job creation/update
  private onJobFormSuccess(): void {
    this.jobFormSubmitting = false;
    this.closeJobModal();
  }

  // Handle job form error
  private onJobFormError(): void {
    this.jobFormSubmitting = false;
  }

  editJob(job: Job): void {
    this.openJobModal(job);
  }

  duplicateJob(job: Job): void {
    const duplicatedJob = {
      ...job,
      title: `${job.title} (Copy)`,
      postedAt: new Date().toISOString(),
      applicantCount: 0,
    } as Partial<Job>;
    // Remove id fields to let backend generate new ones
    delete (duplicatedJob as any).id;
    delete (duplicatedJob as any)._id;
    this.createJob(duplicatedJob);
  }

  /**
   * Create a custom job with validation
   * This method can be called with user input data
   */
  createCustomJob(jobData: any): void {

    // Validate required fields
    const requiredFields = ['title', 'department', 'location', 'jobType', 'experience', 'description'];
    const missingFields = requiredFields.filter(field => !jobData[field as keyof typeof jobData]);

    if (missingFields.length > 0) {
      this.showErrorSnack(`Missing required fields: ${missingFields.join(', ')}`);
      return;
    }

    // Validate jobType
    const validJobTypes = ['Full-Time', 'Part-Time', 'Contract', 'Internship'];
    if (!validJobTypes.includes(jobData.jobType)) {
      this.showErrorSnack(`Invalid job type. Must be one of: ${validJobTypes.join(', ')}`);
      return;
    }

    // Validate salary range
    if (jobData.salaryMin && jobData.salaryMax && jobData.salaryMin > jobData.salaryMax) {
      this.showErrorSnack('Minimum salary cannot be greater than maximum salary');
      return;
    }

    // Prepare job data
    const newJob: Partial<Job> = {
      title: jobData.title.trim(),
      department: jobData.department.trim(),
      location: jobData.location.trim(),
      jobType: jobData.jobType,
      experience: jobData.experience.trim(),
      description: jobData.description.trim(),
      salaryMin: jobData.salaryMin || null,
      salaryMax: jobData.salaryMax || null,
      requirements: jobData.requirements || [],
      skills: jobData.skills || [],
      isActive: jobData.isActive ?? true,
    };

    this.createJob(newJob);
  }

  // ── Admin Helper Methods ───────────────────────────────────

  toggleJobStatus(job: Job): void {
    const newStatus = !job.isActive;
    const action = newStatus ? 'activate' : 'deactivate';


    this.updateJob(job.id, { isActive: newStatus });
  }

  // ── Applicants Management ──────────────────────────────────

  /**
   * View applicants for a specific job
   */
  viewApplicants(job: Job): void {
    this.viewingApplicantsFor = job;
    this.showApplicantsModal = true;
    this.applicants = [];
    this.loadingApplicants = true;

    this.fetchApplicantsForJob(job.id);
  }

  /**
   * GET /api/v1/careers/admin/applications?jobId=xxx - Get applicants for a job
   */
  fetchApplicantsForJob(jobId: string): void {

    // Get authentication token
    const token = this.secureStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    this.http
      .get<ApiResponse<Applicant[]>>(`${this.API}/careers/admin/applications?jobId=${jobId}`, { headers })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          if (res?.success && res.data) {
            this.applicants = this.normalizeApplicants(res.data);
          } else {
            this.showErrorSnack(res?.message || 'Failed to load applicants');
          }
          this.loadingApplicants = false;
        },
        error: (err) => {
          this.loadingApplicants = false;

          let errorMessage = 'Failed to load applicants';
          if (err.status === 0) {
            errorMessage = 'Cannot connect to server. Please check if the backend is running.';
          } else if (err.status === 404) {
            errorMessage = 'API endpoint not found. Please check the backend routes.';
          } else if (err.status === 401) {
            errorMessage = 'Authentication required. Please check admin permissions.';
          } else if (err.error?.message) {
            errorMessage = err.error.message;
          }

          this.showErrorSnack(errorMessage);
        },
      });
  }

  /**
   * Close applicants modal
   */
  closeApplicantsModal(): void {
    this.showApplicantsModal = false;
    this.viewingApplicantsFor = null;
    this.applicants = [];
    this.loadingApplicants = false;
  }

  /**
   * Format applied date for display
   */
  formatAppliedAt(value?: string | Date): string {
    if (!value) return '';
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  }

  /**
   * Get job title for a candidate
   */
  getJobTitleForCandidate(jobId: string | { _id?: string; title?: string; [key: string]: any }): string {
    if (!jobId) {
      return 'Unknown Job';
    }
    if (typeof jobId === 'object') {
      return jobId.title || this.allJobs.find(j => j.id === jobId._id)?.title || 'Unknown Job';
    }
    return this.allJobs.find(j => j.id === jobId)?.title || 'Unknown Job';
  }

  getCandidateJobIdDisplay(jobId: string | { _id?: string; title?: string; [key: string]: any }): string {
    if (!jobId) {
      return 'Unknown';
    }
    if (typeof jobId === 'object') {
      return jobId._id || jobId['id'] || 'Unknown';
    }
    return jobId;
  }

  /**
   * Get status badge class
   */
  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Applied': return 'status-applied';
      case 'Shortlisted': return 'status-shortlisted';
      case 'Interview': return 'status-interview';
      case 'Accepted': return 'status-accepted';
      case 'Rejected': return 'status-rejected';
      default: return 'status-applied';
    }
  }

  /**
   * Update applicant status
   */
  updateApplicantStatus(applicantId: string, newStatus: Applicant['status']): void {

    // Get authentication token
    const token = this.secureStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    this.http
      .patch<ApiResponse<Applicant>>(`${this.API}/careers/applications/${applicantId}/status`, { status: newStatus }, { headers })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          if (res?.success && res.data) {
            // Update the applicant in the list
            const index = this.applicants.findIndex(a => a.id === applicantId);
            if (index !== -1) {
              this.applicants[index] = res.data;
            }
            // Also update in allCandidates if it exists
            const candidateIndex = this.allCandidates.findIndex(a => a.id === applicantId);
            if (candidateIndex !== -1) {
              this.allCandidates[candidateIndex] = res.data;
            }
            this.showSuccessSnack(`Applicant status updated to ${newStatus}`);
          } else {
            this.showErrorSnack(res?.message || 'Failed to update status');
          }
        },
        error: (err) => {
          this.showErrorSnack('Failed to update applicant status');
        },
      });
  }

  // ── Candidates List (Admin) ───────────────────────────────

  /**
   * Load all candidates for admin view
   */
  loadAllCandidates(): void {
    if (!this.isAdminMode) return;

    this.loadingCandidates = true;

    this.http
      .get<ApiResponse<Applicant[]>>(`${this.API}/careers/applications-list?page=1&pageSize=100`)
      .pipe(takeUntil(this.destroy$), finalize(() => {
        this.loadingCandidates = false;
      }))
      .subscribe({
        next: (res) => {
          if (res?.success && res.data) {
            this.allCandidates = this.normalizeApplicants(res.data);
            // console.log("Loaded candidates:>>>>>>>>>>>>>>>>>>>>>>>", this.allCandidates);
          } else {
            this.showErrorSnack(res?.message || 'Failed to load candidates');
          }
        },
        error: (err) => {
          let errorMessage = 'Failed to load candidates';
          if (err.status === 0) {
            errorMessage = 'Cannot connect to server. Please check if the backend is running.';
          } else if (err.status === 404) {
            errorMessage = 'API endpoint not found. Please check the backend routes.';
          } else if (err.status === 401) {
            errorMessage = 'Authentication required. Please check admin permissions.';
          } else if (err.error?.message) {
            errorMessage = err.error.message;
          }
          this.showErrorSnack(errorMessage);
        },
      });
  }

  /**
   * Download resume for a candidate
   */
  downloadResume(applicant: Applicant): void {
    if (!applicant.resume) {
      this.showErrorSnack('Resume not available for download');
      return;
    }


    // Construct full resume URL
<<<<<<< HEAD
    const resumeUrl = `https://opasbizz.in/api/uploads/${applicant.resume}`;
=======
    const resumeUrl = `https://opasinfra.com/backend/uploads/${applicant.resume}`;
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b

    // Open resume in new tab for viewing/downloading
    window.open(resumeUrl, '_blank');

    this.showSuccessSnack('Resume opened in new tab');
  }

}
<<<<<<< HEAD


=======
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
