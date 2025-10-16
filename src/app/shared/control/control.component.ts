import { Component, ElementRef, HostBinding, HostListener, inject, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation:ViewEncapsulation.None, //making the style global . Similar to style.css
  // host:{
  //   class:'control',
  //  '(click)':'onClick()'
  // } //whererver I use app-control component it will have a class control.Alternative is using host binding
})
export class ControlComponent {
  @HostBinding('class') className = 'control'
  
  @HostListener('click') onClick(){
    console.log('click');
    console.log(this.el)

  }

  private el = inject(ElementRef) 

  // onClick(){
          //console.log('click');
  // }
  labelText = input.required<string>()
}
