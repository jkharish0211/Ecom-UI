import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-productlist-component',
  imports: [CommonModule],
  templateUrl: './productlist-component.html',
  styleUrl: './productlist-component.css'
})
export class ProductlistComponent implements OnInit {
  
  public productList: any[] = [];

  ngOnInit(): void {
    this.productList = [
      {
        productName: "Electronics",
        productId: 1,
        productImagePath: "assets/images/istockphoto-540571042-612x612.jpg"
      },
      {
        productName: "Books",
        productId: 2,
        productImagePath: "assets/images/book.jpg"
      }
    ]
  }

  buttonClicked() {
    console.log("Button clicked");
  }

}
