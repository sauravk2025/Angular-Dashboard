import { Component, Input } from '@angular/core';

@Component({
  selector: 'button[appButton]',// whenever i use a button with attribute appButton this template relaces the inside contents of button
  standalone: true,
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {

}
