import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Ticket {
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  region: string;
  departement: string;
  commune: string;
  sujet: string;
  date: string;
}

@Component({
  selector: 'app-liste-demandes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './liste-demandes.component.html',
  styleUrls: ['./liste-demandes.component.scss']
})
export class ListeDemandesComponent implements OnInit {
  tickets: Ticket[] = [];

  ngOnInit() {
    this.loadTickets();
  }

  loadTickets() {
    this.tickets = JSON.parse(localStorage.getItem('tickets') || '[]');
  }
}
