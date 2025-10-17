import { Component, effect, Input, OnChanges, OnDestroy, OnInit, signal, SimpleChanges } from '@angular/core';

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
export class ServerComponent implements OnInit,OnDestroy,OnChanges{

  // currentStatus:string = 'online' i can spcify its type like this
  // currentStatus!: 'online' | 'offline' | 'unknown' ; we can use signal to automatically update the value
  currentStatus = signal < 'online' | 'offline'| 'unknown'>('unknown')
  name !:string
  // private intervalId?: NodeJS.Timeout;
  private intervalId?:ReturnType<typeof setInterval>
@Input({required:true}) ip!:string 

  constructor()
  {
    // console.log("EXECUTED first")
    // console.log(this.currentStatus())
    // console.log(this.name)
    effect((onCleanup)=>{
      // console.log("\ninside effect")
      // console.log(this.currentStatus());
      // console.log(this.ip)
    })
    // onCleanup(()=>{
      
    // })
  }

  ngOnChanges(){
    console.log('changes in ngonchanges')
  }

  ngOnInit()
  {
      this.intervalId = setInterval(()=>{
      const rand = Math.random() //(0-0.99)
      if (rand < 0.5){
        this.currentStatus.set('online')
      }
      else if( rand < 0.9)
      {
        this.currentStatus.set('offline')
      }
      else{
        this.currentStatus.set('unknown')
      }

    },5000)

   // console.log("inside init hook") // RUN ONLY ONCE
  }


  
  ngOnDestroy(): void {
   // console.log("clean up hook")
    clearInterval(this.intervalId)
  }

}


