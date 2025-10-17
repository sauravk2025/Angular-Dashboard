import { Component } from '@angular/core';
import { RaiseTicketComponent } from "./raise-ticket/raise-ticket.component";
import { TicketType } from './tickets.model';
import { TicketComponent } from "./ticket/ticket.component";
import { JsonPipe } from '@angular/common';
import { tick } from '@angular/core/testing';


@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [RaiseTicketComponent, TicketComponent,JsonPipe],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css',
  host:{
    id:"tickets"
  }
})
export class TicketsComponent {
  
  ticketArr : TicketType[] =[]
  
  onAdd(inputObj:{inputText: string;
    textArea: string;})
  {
    this.ticketArr.push({
      id:Math.random().toString(),
      title:inputObj.inputText,
      request:inputObj.textArea ,
      status:'open'
      
    })

    console.log(this.ticketArr)
  }

  onComplete(markId:string)
  {
    this.ticketArr = this.ticketArr.map((item)=>{
      if (item.id == markId)
      {
        return {...item, status:'closed'}
      }
      return item
    })
  }

   



}
