import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-server',
  standalone: true,
  imports: [],
  templateUrl: './server.component.html',
  styleUrl: './server.component.css',
  host:{
    id:"status"
  }
})
export class ServerComponent implements OnInit{

  // currentStatus:string = 'online' i can spcify its type like this
  currentStatus!: 'online' | 'offline' | 'unknown' ;
  // constructor()
  // {
  
  // }

  ngOnInit()
  {
      setInterval(()=>{
      const rand = Math.random() //(0-0.99)
      if (rand < 0.5){
        this.currentStatus = 'online'
      }
      else if( rand < 0.9)
      {
        this.currentStatus = 'offline'
      }
      else{
        this.currentStatus = 'unknown'
      }

    },5000)
  }

}
