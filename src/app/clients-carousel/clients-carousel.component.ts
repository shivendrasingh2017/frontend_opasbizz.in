import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';


export interface Client {
  name: string;
  image?: string;
  logo?: string;
  color: string;
}
 
export interface Awarder {
  organization: string;
  image: string;       // organization logo path
  award: string;       // award title
  year: string;
  color: string;       // accent color for card
}
 

@Component({
  selector: 'app-clients-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clients-carousel.component.html',
  styleUrls: ['./clients-carousel.component.scss']
})
export class ClientsCarouselComponent implements OnInit, OnDestroy {

  clients = [
    { name: 'Sentini Bio ',    image: '/homeImages/clients/Sentini_bio.jpg',  color: '#3b4fc4' },
    { name: 'Easy Pay Pvt Ltd',    image: '/homeImages/clients/easy_pay.jpg',  color: '#6366f1' },
    { name: 'FCI',    image: '/homeImages/clients/fci.jpg',  color: '#0ea5e9' },
    { name: 'India Glycols Limited',    image: '/homeImages/clients/IgL.jpg',  color: '#22c55e' },
    { name: 'Indian Railways',    image: '/homeImages/clients/Indian_railway.jpg',  color: '#ef4444' },
    { name: 'Lords Distilary',    image: '/homeImages/clients/lords_distilary.jpeg',  color: '#f97316' },
    { name: 'Mafatlal Industries Ltd',    image: '/homeImages/clients/mafatlal.jpg',  color: '#f97316' },
    { name: 'Sahana System Limited',    image: '/homeImages/clients/sahano.jpg',  color: '#10e0e0' },
    { name: 'SLB Ethanol Pvt Ltd.',    image: '/homeImages/clients/SBL_ethanol.jpg',  color: '#283c96' },
    { name: 'State Horticultural Society Ltd',    image: '/homeImages/clients/state_horticultural.jpeg',  color: '#283c96' },
   
  ];

  // Duplicate array for seamless infinite loop
  get doubledClients() {
    return [...this.clients, ...this.clients];
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {}

  
  // ── Award Giving Organizations ────────────────────────
  awarders: Awarder[] = [
    {
      organization: 'Food Corporation of India',
      image: '/homeImages/clients/fci.jpg',   // ✏️ Apna actual FCI logo path yahan dalo
      award: 'Excellence in Food Supply Chain',
      year: '2026',
      color: '#22c55e',
    },
    {
      organization: 'Indian Railway',
      image: '/homeImages/clients/Indian_railway.jpg',   // ✏️ Apna actual Indian Railway logo path yahan dalo
      award: 'Outstanding Service Award',
      year: '2025',
      color: '#ee0d0d',
    },
    {
      organization: 'India Glycols Limited',
      image: '/homeImages/clients/IgL.jpg',   // ✅ IGL logo — yahi path hai
      award: 'Best Industrial Partner',
      year: '2024',
      color: '#1dc5f8',
    },
    {
      organization: 'State Horticultural Society Limited',
      image: '/homeImages/clients/state_horticultural.jpeg',   // ✏️ Apna actual SHSL logo path yahan dalo
      award: 'Agricultural Innovation Award',
      year: '2022',
      color: '#10b981',
    },
  ];

}