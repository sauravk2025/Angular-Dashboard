import { AfterContentChecked, AfterContentInit, afterNextRender, afterRender, AfterViewChecked, AfterViewInit, Component, contentChild, ContentChild, ElementRef, HostBinding, HostListener, inject, input, OnInit, ViewEncapsulation } from '@angular/core';
import { ColdObservable } from 'rxjs/internal/testing/ColdObservable';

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
export class ControlComponent //implements OnInit,AfterViewInit,AfterContentChecked,AfterViewChecked,AfterContentInit 
{
  @HostBinding('class') className = 'control'
  
  private el = inject(ElementRef)  //ElementRef is an Angular wrapper object that gives you direct access to the underlying DOM element that the component or directive is attached to.Here component appcontrol is attached to label and input/textarea html elements

  @ContentChild('inputTemplateVariable') private ngProjectedContent?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;
  private ngProjectedContentSignal = contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('inputTemplateVariable')
  //content child to get projected child

  constructor()
  {
    // afterRender(()=>console.log("after render")) ;

    // afterNextRender(()=>console.log("after next render"))
  }

  @HostListener('click') onClick(){
    // console.log('click');
    // console.log(this.el.nativeElement)
    // console.log(this.ngProjectedContent?.nativeElement)
    // console.log(this.ngProjectedContentSignal)
  }

  // onClick(){
  //         console.log('click');
  // }
  labelText = input.required<string>()


  // ngOnInit(): void {
  //   console.log("oninit");
  //   console.log(this.labelText());
  //   console.log(this.ngProjectedContent?.nativeElement)
  //   console.log(this.el)
  // }

  // ngAfterViewInit(): void {
  //   console.log("afterinit");
  //   console.log(this.labelText);
  //   console.log(this.ngProjectedContent)
  //   console.log(this.el)
  // }

  // ngAfterContentInit(): void {
  //   console.log("aftercotentinit");
  //   console.log(this.labelText);
  //   console.log(this.ngProjectedContent)
  //   console.log(this.el)
  // }

  // ngAfterContentChecked(): void {
  //   console.log("aftercotentcheck");
  //   console.log(this.labelText);
  //   console.log(this.ngProjectedContent)
  //   console.log(this.el)
  // }
  // ngAfterViewChecked(): void {
  //   console.log("afterviewcheck");
  //   console.log(this.labelText);
  //   console.log(this.ngProjectedContent)
  //   console.log(this.el)
  // }



}
