import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductlistComponent } from "./productlist-component/productlist-component";

@Component({
  selector: 'app-home-component',
  imports: [ProductlistComponent],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css'
})
export class HomeComponent {
  constructor(private router: Router){

  }

  onClick(page : number){
    switch(page){
      case 1:
        this.router.navigate(['/products']);
        break;
    }
  }
}
