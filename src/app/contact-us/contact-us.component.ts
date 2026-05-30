import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
 
interface Office {
  type: string;
  icon: string;
  address: string;
  gst?: string;
  badge?: string;
}
 
interface ContactInfo {
  icon: string;
  label: string;
  values: { text: string; link?: string }[];
}

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css'
})
export class ContactUsComponent {
 
   encodeURIComponent = encodeURIComponent;
  offices: Office[] = [
    {
      type: 'Registered Office',
      icon: '📍',
      address: 'Office No. 114, First Floor, Royal Arcade, Commercial Plot No. C5/101/6 G.I.D.C, Vapi, Valsad, Pardi, Gujarat, India – 396195'
    },
    {
      type: 'Corporate Office',
      icon: '🏢',
      address: '2, 2A, Ashirwad Tower, G-2 Gulmohar Colony, B Site, Bala Ji Supermarket, Main Road, Bhopal, Madhya Pradesh, India – 462039',
      gst: '23AADCO2930P1ZB',
      badge: 'GST Registered'
    },
    {
      type: 'Branch Office',
      icon: '🏬',
      address: 'Office No. F09, 1st Floor, Anjuman House, 23, C Block, Sector 63, Noida, Uttar Pradesh – 201301',
      gst: '09AADCO2930P1Z1',
      badge: 'GST Registered'
    }
  ];
 
  contactDetails: ContactInfo[] = [
    {
      icon: '✉️',
      label: 'Email',
      values: [
        { text: 'info@opasbizz.com', link: 'mailto:info@opasbizz.com' },
        { text: 'info@opasbizz.in', link: 'mailto:info@opasbizz.in' }
      ]
    },
    {
      icon: '📱',
      label: 'Phone No.',
      values: [
        { text: '+91-9111001049', link: 'tel:+919111001049' }
      ]
    },
    {
      icon: '📞',
      label: 'Call Us',
      values: [
        { text: '+0120-4512832', link: 'tel:01204512832' },
        { text: '+0120-4512833', link: 'tel:01204512833' }
      ]
    },
    {
      icon: '🌐',
      label: 'Web Address',
      values: [
        { text: 'www.opasbizzpvtltd.in', link: 'https://www.opasbizzpvtltd.in' },
        { text: 'www.opasbizz.com', link: 'https://www.opasbizz.com' }
      ]
    },
    {
      icon: '🔗',
      label: 'Web Pages',
      values: [
        { text: 'Exporters India Profile', link: '#' },
        { text: 'Indian Yellow Pages', link: '#' }
      ]
    }
  ];
} 
