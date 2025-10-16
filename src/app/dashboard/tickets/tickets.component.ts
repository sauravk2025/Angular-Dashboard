import { Component } from '@angular/core';
import { RaiseTicketComponent } from "./raise-ticket/raise-ticket.component";

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [RaiseTicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css',
  host:{
    id:"tickets"
  }
})
export class TicketsComponent {

}
