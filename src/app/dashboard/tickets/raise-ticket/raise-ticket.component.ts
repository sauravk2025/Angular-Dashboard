import { Component } from '@angular/core';
import { ButtonComponent } from "../../../shared/button/button.component";
import { ControlComponent } from "../../../shared/control/control.component";

@Component({
  selector: 'app-raise-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent],
  templateUrl: './raise-ticket.component.html',
  styleUrl: './raise-ticket.component.css'
})
export class RaiseTicketComponent {

}
