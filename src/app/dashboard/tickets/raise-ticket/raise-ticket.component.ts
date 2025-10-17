import { Component, ElementRef, output, viewChild, ViewChild } from '@angular/core';
import { ButtonComponent } from "../../../shared/button/button.component";
import { ControlComponent } from "../../../shared/control/control.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-raise-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent,FormsModule],
  templateUrl: './raise-ticket.component.html',
  styleUrl: './raise-ticket.component.css'
})
export class RaiseTicketComponent {

  raiseTicketObj = output<{inputText : string , textArea:string}>() 

//@ViewChild('formVariable') private form?:ElementRef<HTMLFormElement>
private formSignal = viewChild.required<ElementRef<HTMLFormElement>>('formVariable') //anothet alterantive of using viewchild
//viewchild will not work when using ngcontent
onSubmit(titleElement:HTMLInputElement,textElement:HTMLTextAreaElement,formm:HTMLFormElement) //accessing values from form other than ngModel using templatevariable #textInput
{
  // console.log("submitted");
  // console.log("titleelement", titleElement.value);
  // console.log('textelement', textElement.value);
  // console.log(formm)
  //console.log(this.form?.nativeElement) //Alternative to above method of passing #formVariable from html template
  //console.dir(titleElement)
  //this.form?.nativeElement.reset() //to reset the form after submitting 
  // console.log(this.formSignal)
  // console.log(this.formSignal())
  // console.log(this.formSignal()?.nativeElement) 
  

  this.raiseTicketObj.emit({
    inputText:titleElement.value,
    textArea:textElement.value
  })
  this.formSignal()?.nativeElement.reset()
}

  // get onCheck()
  // {
  //   console.log(`inside getter ${this.formSignal}`)
  //   return this.formSignal;
    
  // }

  // onCheckFun()
  // {
  //   console.log(`inside function ${this.formSignal}`);
  // }



}
