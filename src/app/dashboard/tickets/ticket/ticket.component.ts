import { Component, input, output, signal } from '@angular/core';
import { TicketType } from '../tickets.model';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [JsonPipe],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css'
})
export class TicketComponent {

  data = input.required<TicketType>();
  markId = output<string>()
  toggleTicket= signal<boolean>(false);

  onClick()
  {
    //this.toggleTicket.set(!this.toggleTicket())
    this.toggleTicket.update((prevSignalValue)=>!prevSignalValue)
  }

  onMark(){
    this.markId.emit(this.data().id)
  }
}
