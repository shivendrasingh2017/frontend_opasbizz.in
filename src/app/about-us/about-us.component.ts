import { Component, OnInit, AfterViewInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})


export class AboutUsComponent implements AfterViewInit {
 
  mapUrl: SafeResourceUrl;
 
  stats = [
    { value: '6+',      label: 'Years Experience',   icon: '📅' },
    { value: '500+',    label: 'Trusted Clients',    icon: '🤝' },
    { value: '15+',     label: 'Countries Served',   icon: '🌍' },
    { value: '₹100Cr+', label: 'Annual Volume',      icon: '📈' }
  ];
 
  grains = [
    { name: 'Wheat',    icon: '🌾', desc: 'Premium Quality' },
    { name: 'Rice',     icon: '🍚', desc: 'All Varieties'   },
    { name: 'Maize',    icon: '🌽', desc: 'Bulk Supply'     },
    { name: 'Soybean',  icon: '🟤', desc: 'Export Grade'    },
    { name: 'Barley',   icon: '🌿', desc: 'Food & Feed'     },
    { name: 'Pulses',   icon: '🥜', desc: 'Certified Stock' },
    { name: 'Millets',  icon: '🌱', desc: 'Organic Range'   },
    { name: 'Oilseeds', icon: '🌻', desc: 'Cold Pressed'    }
  ];
 
  values = [
    { icon: '🤝', title: 'Trust & Integrity',  desc: 'We build lasting relationships through complete transparency and honest dealings with every stakeholder.' },
    { icon: '✅', title: 'Quality Assurance',   desc: 'Every grain batch is rigorously tested and certified to meet national and international food safety standards.' },
    { icon: '⚡', title: 'Timely Delivery',     desc: 'Our robust logistics network ensures your bulk orders are fulfilled on time, every time, across India.' },
    { icon: '🌍', title: 'Sustainable Trading', desc: 'We champion sustainable farming practices and responsible sourcing to protect the future of agriculture.' }
  ];
 
  constructor(private sanitizer: DomSanitizer) {

  this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps?q=28.61652315056587,77.38152140834312&z=17&output=embed'
  );
}
 
  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.aos').forEach(el => observer.observe(el));
  }
}