import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-dashboard-item',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-item.component.html',
  styleUrl: './dashboard-item.component.css',
  //encapsulation:ViewEncapsulation.None,
  host:{
    class :"dashboard-item" //apply to the template inside app-dashboard-item where we use this 'app-dashboard-item' selector.But css searches for class dashboard-item inside the template where this does not exist. So we set   encapsulation:ViewEncapsulation.None so that class is applies globally and prevent from scoping to only this component or we use :host in CSS where .dashboard-item is used
  }
})
export class DashboardItemComponent {
@Input({required:true}) image!: {src:string, alt:string}
@Input({required:true}) title!: string 
}
